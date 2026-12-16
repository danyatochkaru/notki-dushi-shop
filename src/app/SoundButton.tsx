'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type Props = {
  melody: number[]
  productName: string
}

export function SoundButton({ melody, productName }: Props) {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorsRef = useRef<OscillatorNode[]>([])
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([])

  const stop = useCallback(() => {
    oscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop()
      } catch {
        // already stopped
      }
    })
    oscillatorsRef.current = []
    timeoutsRef.current.forEach(clearTimeout)
    timeoutsRef.current = []
    setIsPlaying(false)
  }, [])

  useEffect(() => {
    return () => {
      stop()
      if (audioContextRef.current) {
        audioContextRef.current.close()
        audioContextRef.current = null
      }
    }
  }, [stop])

  const handleClick = () => {
    if (isPlaying) {
      stop()
      return
    }

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext()
    }

    const ctx = audioContextRef.current
    const now = ctx.currentTime
    const noteDuration = 0.4

    melody.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + i * noteDuration)

      gain.gain.setValueAtTime(0.3, now + i * noteDuration)
      gain.gain.exponentialRampToValueAtTime(0.01, now + (i + 1) * noteDuration)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now + i * noteDuration)
      osc.stop(now + (i + 1) * noteDuration)

      oscillatorsRef.current.push(osc)
    })

    setIsPlaying(true)

    const totalDuration = melody.length * noteDuration * 1000
    const timeout = setTimeout(() => {
      setIsPlaying(false)
    }, totalDuration)
    timeoutsRef.current.push(timeout)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-500"
      aria-label={isPlaying ? `Остановить звук: ${productName}` : `Прослушать: ${productName}`}
      aria-pressed={isPlaying}
    >
      {isPlaying ? (
        <>
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M5 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1H6a1 1 0 01-1-1V4zm6 0a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"
              clipRule="evenodd"
            />
          </svg>
          <span>Остановить</span>
        </>
      ) : (
        <>
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
              clipRule="evenodd"
            />
          </svg>
          <span>Прослушать</span>
        </>
      )}
    </button>
  )
}
