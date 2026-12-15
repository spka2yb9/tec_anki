import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { getListeningMode, saveListeningMode, subscribeListeningMode } from '../services/settings'
import { NORMAL_RATE, speechService } from '../services/speech'

export function ListeningModeToggle({ prepareAudio = false }: { prepareAudio?: boolean }) {
  const enabled = useSyncExternalStore(subscribeListeningMode, getListeningMode)
  return (
    <button type="button" className="listening-toggle" aria-pressed={enabled} aria-label="リスニングモード"
      title={`リスニングモード ${enabled ? 'ON' : 'OFF'}`} onClick={() => {
        const next = !getListeningMode()
        if (next && prepareAudio) speechService.prepare?.()
        saveListeningMode(next)
      }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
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
