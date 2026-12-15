import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

type Message = Record<string, unknown>

class FakeWorker {
  static last: FakeWorker
  onmessage: ((event: { data: Message }) => void) | null = null
  onerror: (() => void) | null = null
  posted: Message[] = []
  constructor() {
    FakeWorker.last = this
  }
  postMessage(message: Message) {
    this.posted.push(message)
  }
  terminate() {}
  reply(data: Message) {
    this.onmessage?.({ data })
  }
}

type FakeBuffer = { length: number; data: Float32Array }
const sources: { buffer: FakeBuffer | null; start: () => void; stop: () => void; onended: (() => void) | null }[] = []

class FakeAudioContext {
  destination = {}
  resume = () => Promise.resolve()
  createBuffer = (_channels: number, length: number) => {
    const data = new Float32Array(length)
    return { length, data, getChannelData: () => data, copyToChannel: (src: Float32Array, _ch: number, at: number) => data.set(src, at) }
  }
  createBufferSource = () => {
    const source = { buffer: null, onended: null, connect: vi.fn(), start: vi.fn(), stop: vi.fn() }
    sources.push(source)
    return source
  }
}

const utterances: {
  text: string
  onstart: (() => void) | null
  onend: (() => void) | null
  onerror: ((event: { error: string }) => void) | null
}[] = []

const flush = () => new Promise((resolve) => setTimeout(resolve, 0))

async function loadedService() {
  const { speechService } = await import('./speech')
  return speechService
}

beforeEach(() => {
  vi.resetModules()
  sources.length = 0
  utterances.length = 0
  vi.stubGlobal('Worker', FakeWorker)
  vi.stubGlobal('AudioContext', FakeAudioContext)
  vi.stubGlobal('speechSynthesis', { getVoices: () => [], speak: vi.fn(), cancel: vi.fn(), resume: vi.fn() })
  vi.stubGlobal(
    'SpeechSynthesisUtterance',
    class {
      onstart: (() => void) | null = null
      onend: (() => void) | null = null
      onerror: ((event: { error: string }) => void) | null = null
      text: string
      constructor(text: string) {
        this.text = text
        utterances.push(this)
      }
    },
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('speechService (mesm-tts Heart)', () => {
  it('ワーカーで合成した音声を再生し、再生終了で resolve する', async () => {
    const service = await loadedService()
    let finished = false
    const onPlaybackStart = vi.fn()
    const playing = service.speak('Hello.', { rate: 0.5, onPlaybackStart }).then(() => (finished = true))
    await flush()
    expect(FakeWorker.last.posted[0]).toMatchObject({ op: 'load', model: 'v2f_lite' })
    expect(onPlaybackStart).not.toHaveBeenCalled()

    FakeWorker.last.reply({ op: 'loaded' })
    await flush()
    const speak = FakeWorker.last.posted[1]
    expect(speak).toMatchObject({ op: 'speak', text: ' Hello.', speed: 0.5 })

    FakeWorker.last.reply({ op: 'sentence', id: speak.id })
    FakeWorker.last.reply({ op: 'chunk', id: speak.id, samples: new Float32Array(10) })
    FakeWorker.last.reply({ op: 'done', id: speak.id })
    await flush()
    expect(sources).toHaveLength(1)
    expect(sources[0].start).toHaveBeenCalled()
    expect(onPlaybackStart).toHaveBeenCalledTimes(1)
    expect(finished).toBe(false)

    sources[0].onended?.()
    await playing
    expect(utterances).toHaveLength(0)
  })

  it('しばらく再生していなければ、聞こえない小さな音で出力を起こしてから読み上げる', async () => {
    const service = await loadedService()
    const play = async () => {
      const playing = service.speak('Hi.')
      await flush()
      FakeWorker.last.reply({ op: 'loaded' })
      await flush()
      const id = FakeWorker.last.posted.at(-1)!.id
      FakeWorker.last.reply({ op: 'chunk', id, samples: new Float32Array(10).fill(0.5) })
      FakeWorker.last.reply({ op: 'done', id })
      await flush()
      const source = sources.at(-1)!
      source.onended?.()
      await playing
      return source.buffer!
    }

    const first = await play()
    expect(first.length).toBe(4800 + 10)
    expect(first.data[0]).toBeGreaterThan(0)
    expect(first.data[0]).toBeLessThan(0.001)
    expect(first.data[4800]).toBe(0.5)

    // 直後の再生は出力が動いているので、待たせない。
    const second = await play()
    expect(second.length).toBe(10)
  })

  it('合成できない文は Web Speech API で読み上げる', async () => {
    const service = await loadedService()
    const playing = service.speak('Mia smiled.')
    await flush()
    FakeWorker.last.reply({ op: 'loaded' })
    await flush()
    FakeWorker.last.reply({ op: 'error', id: FakeWorker.last.posted[1].id, message: 'eSpeak NG is not bundled' })
    await flush()

    expect(utterances.map((u) => u.text)).toEqual([' Mia smiled.'])
    utterances[0].onend?.()
    await playing
  })

  it('合成中に stop() すると待機中の再生が resolve される', async () => {
    const service = await loadedService()
    const playing = service.speak('Hello.')
    await flush()
    FakeWorker.last.reply({ op: 'loaded' })
    await flush()

    service.stop()
    await playing
    expect(FakeWorker.last.posted.at(-1)).toEqual({ op: 'stop' })
    expect(sources).toHaveLength(0)
  })

  it('モデルの初期化と代替音声が失敗したら通知し、次回はモデルを読み込み直す', async () => {
    const service = await loadedService()
    const first = service.speak('Hello.')
    const failed = expect(first).rejects.toThrow('Audio playback failed')
    await flush()
    const worker = FakeWorker.last
    worker.reply({ op: 'error', message: 'unavailable model' })
    await flush()
    utterances[0].onerror?.({ error: 'synthesis-failed' })
    await failed

    const second = service.speak('Hello.')
    await flush()
    expect(FakeWorker.last).not.toBe(worker)
    expect(FakeWorker.last.posted[0]).toMatchObject({ op: 'load' })
    service.stop()
    await second
  })

  it('自動再生が許可されない場合は音声生成を待たずに失敗を返す', async () => {
    vi.stubGlobal('AudioContext', class extends FakeAudioContext {
      override resume = () => Promise.reject(new Error('gesture required'))
    })
    const service = await loadedService()
    const started = vi.fn()
    await expect(service.speak('Hello.', { onPlaybackStart: started })).rejects.toThrow('Audio playback failed')
    expect(started).not.toHaveBeenCalled()
    expect(sources).toHaveLength(0)
  })

  it('次の再生が始まると合成中の発話を中止し、以前の音声を鳴らさない', async () => {
    const service = await loadedService()
    const previous = service.speak('First.')
    await flush()
    FakeWorker.last.reply({ op: 'loaded' })
    await flush()
    const previousId = FakeWorker.last.posted.at(-1)!.id
    const next = service.speak('Next.')
    await previous
    await flush()
    const nextId = FakeWorker.last.posted.at(-1)!.id

    FakeWorker.last.reply({ op: 'chunk', id: previousId, samples: new Float32Array(10) })
    FakeWorker.last.reply({ op: 'done', id: previousId })
    FakeWorker.last.reply({ op: 'chunk', id: nextId, samples: new Float32Array(5) })
    FakeWorker.last.reply({ op: 'done', id: nextId })
    await flush()
    expect(sources).toHaveLength(1)
    sources[0].onended?.()
    await next
  })
})
