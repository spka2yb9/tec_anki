import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { getListeningMode, saveListeningMode, subscribeListeningMode } from '../services/settings'
import { NORMAL_RATE, speechService } from '../services/speech'

export function ListeningModeToggle({ prepareAudio = false }: { prepareAudio?: boolean }) {
  const enabled = useSyncExternalStore(subscribeListeningMode, getListeningMode)
  return (
    <button type="button" className="btn-secondary" aria-pressed={enabled} aria-label="リスニングモード" onClick={() => {
      const next = !getListeningMode()
      if (next && prepareAudio) speechService.prepare?.()
      saveListeningMode(next)
    }}>
      リスニング {enabled ? 'ON' : 'OFF'}
    </button>
  )
}

type Playback = 'preparing' | 'playing' | 'idle' | 'error'

const playbackNotes: Record<Playback, string> = {
  preparing: '音声を準備中…',
  playing: '音声を再生中…',
  idle: '聞こえた英語と、その意味を思い出してください。',
  error: '音声を再生できませんでした。再試行するか、通常モードに切り替えてください。',
}

export function ListeningPrompt({ text }: { text: string }) {
  const [playback, setPlayback] = useState<Playback>('preparing')
  const request = useRef(0)
  const play = useCallback(async () => {
    const id = ++request.current
    try {
      await speechService.speak(text, {
        rate: NORMAL_RATE,
        onPlaybackStart: () => {
          if (request.current === id) setPlayback('playing')
        },
      })
      if (request.current === id) setPlayback('idle')
    } catch {
      if (request.current === id) setPlayback('error')
    }
  }, [text])

  useEffect(() => {
    const pending = request.current
    queueMicrotask(() => {
      if (request.current === pending) void play()
    })
    return () => {
      request.current += 1
      speechService.stop()
    }
  }, [play])

  return (
    <>
      <button type="button" className="btn-secondary" disabled={playback === 'preparing' || playback === 'playing'} onClick={() => {
        setPlayback('preparing')
        void play()
      }}>
        {playback === 'error' ? '音声を再試行' : '音声を聞く'}
      </button>
      <p className="study-front-hint" role="status">{playbackNotes[playback]}</p>
    </>
  )
}
