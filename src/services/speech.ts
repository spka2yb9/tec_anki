// 音声合成の抽象層。UIとコンテンツからTTS実装を分離する。
// 既定は mesm-tts Heart(public/mesm-tts/)。ワーカーで端末上で合成し、Web Audio で再生する。
// Heart を使えない環境や、辞書にない語(人名など)を含む文は Web Speech API で読み上げる。

export type SpeechOptions = {
  locale?: string
  rate?: number
}

export interface SpeechService {
  isSupported(): boolean
  /** 再生開始。既存の再生は停止する。終了(またはキャンセル)時に resolve。 */
  speak(text: string, options?: SpeechOptions): Promise<void>
  stop(): void
}

export const DEFAULT_LOCALE = 'en-US'
export const NORMAL_RATE = 1.0
export const SLOW_RATE = 0.5

const HEART_URL = `${import.meta.env.BASE_URL}mesm-tts/`
const HEART_SAMPLE_RATE = 24000
// 無音が続くと、ブラウザや出力機器が音声出力を止める。止まった後の最初の再生は出だしが欠けるため、
// しばらく再生していなければ、聞こえない小さな音を先頭に足して出力を起こしてから読み上げる。
// まだ欠ける場合は WAKE_SECONDS を増やすか、WAKE_AFTER_IDLE_MS を減らす。
const WAKE_AFTER_IDLE_MS = 10_000
const WAKE_SECONDS = 0.2
// 完全な無音(0)では出力が再開しないため、聞こえない程度(約 -80dB)の値を入れる。
const WAKE_LEVEL = 1e-4

class WebSpeechService implements SpeechService {
  private current: { utterance: SpeechSynthesisUtterance; finish: () => void } | null = null

  isSupported(): boolean {
    return (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined'
    )
  }

  private pickVoice(locale: string): SpeechSynthesisVoice | null {
    const voices = window.speechSynthesis.getVoices()
    return (
      voices.find((v) => v.lang === locale && v.localService) ??
      voices.find((v) => v.lang === locale) ??
      voices.find((v) => v.lang.replace('_', '-').startsWith(locale.split('-')[0])) ??
      null
    )
  }

  speak(text: string, options: SpeechOptions = {}): Promise<void> {
    if (!this.isSupported()) return Promise.resolve()
    const { locale = DEFAULT_LOCALE, rate = NORMAL_RATE } = options
    // ページ間で残った一時停止状態を毎回リセットする。
    this.stop()
    return new Promise((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = locale
      utterance.rate = rate
      const voice = this.pickVoice(locale)
      if (voice) utterance.voice = voice

      let settled = false
      const finish = () => {
        if (settled) return
        settled = true
        if (this.current?.utterance === utterance) this.current = null
        resolve()
      }
      utterance.onend = finish
      utterance.onerror = finish
      this.current = { utterance, finish }
      window.speechSynthesis.resume()
      window.speechSynthesis.speak(utterance)
    })
  }

  stop(): void {
    const current = this.current
    this.current = null
    if (this.isSupported()) window.speechSynthesis.cancel()
    // ブラウザによって cancel() 後に end/error が発火しないため、
    // 待機中の UI を必ず idle に戻す。
    current?.finish()
  }
}

type WorkerMessage =
  | { op: 'loaded' }
  | { op: 'sentence'; id: number }
  | { op: 'chunk'; id: number; samples: Float32Array<ArrayBuffer> }
  | { op: 'done'; id: number }
  | { op: 'error'; id?: number; message: string }

class HeartSpeechService implements SpeechService {
  private readonly fallback = new WebSpeechService()
  private worker: Worker | null = null
  private ready: Promise<void> | null = null
  private ctx: AudioContext | null = null
  private lastId = 0
  /** 合成中の発話。ワーカーから届く音声チャンクを集める。 */
  private job: { id: number; chunks: Float32Array<ArrayBuffer>[]; done: (error?: string) => void } | null = null
  private current: { finish: () => void; source?: AudioBufferSourceNode } | null = null
  /** 最後に再生が終わった時刻(performance.now())。 */
  private lastPlayedAt = -Infinity

  private heartSupported(): boolean {
    return (
      typeof Worker !== 'undefined' &&
      typeof AudioContext !== 'undefined' &&
      typeof WebAssembly !== 'undefined'
    )
  }

  isSupported(): boolean {
    return this.heartSupported() || this.fallback.isSupported()
  }

  /** 初回の再生時にワーカーを起動し、エンジン・重み・辞書を読み込む(読み込み失敗も記憶する)。 */
  private load(): Promise<void> {
    this.ready ??= new Promise((resolve, reject) => {
      const worker = new Worker(`${HEART_URL}paradee-worker.mjs`, { type: 'module' })
      // ワーカーが使えなくなったら、以降の発話はすべて fallback に回す。
      const fail = (message: string) => {
        worker.terminate()
        this.worker = null
        reject(new Error(message))
        this.job?.done(message)
      }
      worker.onerror = () => fail('mesm-tts worker error')
      worker.onmessage = ({ data }: MessageEvent<WorkerMessage>) => {
        if (data.op === 'loaded') return resolve()
        if (data.op === 'error' && data.id === undefined) return fail(data.message)
        const job = this.job
        if (!job || data.id !== job.id) return
        if (data.op === 'chunk') job.chunks.push(data.samples)
        else if (data.op === 'done') job.done()
        else if (data.op === 'error') job.done(data.message)
      }
      // 全辞書を最初に読む。PWA でプリキャッシュ済みなら追加の通信は発生しない。
      worker.postMessage({ op: 'load', model: 'v2f_lite', lexicon: 'full' })
      this.worker = worker
    })
    return this.ready
  }

  private synth(text: string, speed: number): Promise<Float32Array<ArrayBuffer>[]> {
    return new Promise((resolve, reject) => {
      if (!this.worker) return reject(new Error('mesm-tts is unavailable'))
      const id = ++this.lastId
      const chunks: Float32Array<ArrayBuffer>[] = []
      this.job = {
        id,
        chunks,
        done: (error) => {
          this.job = null
          if (error) reject(new Error(error))
          else resolve(chunks)
        },
      }
      this.worker.postMessage({ op: 'speak', id, text, speed })
    })
  }

  speak(original: string, options: SpeechOptions = {}): Promise<void> {
    // 出だしが途切れることがあるため、先頭に半角スペースを入れて読み上げる。
    const text = ` ${original}`
    this.stop()
    if (!this.heartSupported()) return this.fallback.speak(text, options)
    // 自動再生の制限を避けるため、ユーザー操作の同期区間で AudioContext を用意する。
    // iOS で Web Audio がマナーモードに従って無音になるのを防ぐ(Safari 17+)。
    const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession
    if (session) session.type = 'playback'
    const ctx = (this.ctx ??= new AudioContext())
    void ctx.resume()

    return new Promise((resolve) => {
      const playback: { finish: () => void; source?: AudioBufferSourceNode } = { finish: resolve }
      this.current = playback
      const active = () => this.current === playback

      void (async () => {
        let chunks: Float32Array<ArrayBuffer>[]
        try {
          await this.load()
          if (!active()) return
          chunks = await this.synth(text, options.rate ?? NORMAL_RATE)
        } catch {
          if (!active()) return
          // 読み込み失敗や辞書外の語を含む文は端末の音声で読み上げる。stop() は fallback も止める。
          this.current = null
          await this.fallback.speak(text, options)
          return resolve()
        }
        if (!active()) return

        const idle = performance.now() - this.lastPlayedAt > WAKE_AFTER_IDLE_MS
        const lead = idle ? Math.round(WAKE_SECONDS * HEART_SAMPLE_RATE) : 0
        const length = lead + chunks.reduce((sum, chunk) => sum + chunk.length, 0)
        const buffer = ctx.createBuffer(1, Math.max(1, length), HEART_SAMPLE_RATE)
        if (lead) buffer.getChannelData(0).fill(WAKE_LEVEL, 0, lead)
        let offset = lead
        for (const chunk of chunks) {
          buffer.copyToChannel(chunk, 0, offset)
          offset += chunk.length
        }
        const source = ctx.createBufferSource()
        source.buffer = buffer
        source.connect(ctx.destination)
        source.onended = () => {
          this.lastPlayedAt = performance.now()
          if (active()) this.current = null
          resolve()
        }
        playback.source = source
        source.start()
      })()
    })
  }

  stop(): void {
    const current = this.current
    this.current = null
    if (this.job) {
      this.worker?.postMessage({ op: 'stop' })
      this.job = null
    }
    current?.source?.stop()
    current?.finish()
    this.fallback.stop()
  }
}

export const speechService: SpeechService = new HeartSpeechService()
