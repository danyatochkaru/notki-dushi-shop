'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import type { Product } from './catalog-data'

type PlayableProduct = Pick<Product, 'id' | 'melody'>

export function useMelodyPlayer(): {
  playingId: string | null
  toggle: (product: PlayableProduct) => void
  stop: () => void
} {
  const [playingId, setPlayingId] = useState<string | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorsRef = useRef<OscillatorNode[]>([])
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const playingIdRef = useRef<string | null>(null)

  const releasePlayback = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    oscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop()
      } catch {
        // already stopped
      }
    })
    oscillatorsRef.current = []
    playingIdRef.current = null
  }, [])

  const stop = useCallback(() => {
    releasePlayback()
    setPlayingId(null)
  }, [releasePlayback])

  useEffect(() => {
    return () => {
      releasePlayback()
      if (audioContextRef.current) {
        void audioContextRef.current.close().catch(() => {
          // ignore close errors
        })
        audioContextRef.current = null
      }
    }
  }, [releasePlayback])

  const toggle = useCallback(
    (product: PlayableProduct) => {
      if (playingIdRef.current === product.id) {
        stop()
        return
      }

      releasePlayback()

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext()
      }

      const ctx = audioContextRef.current
      const now = ctx.currentTime
      const noteDuration = 0.4

      product.melody.forEach((freq, i) => {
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

      setPlayingId(product.id)
      playingIdRef.current = product.id

      const totalDuration = product.melody.length * noteDuration * 1000
      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null
        oscillatorsRef.current = []
        setPlayingId(null)
        playingIdRef.current = null
      }, totalDuration)
    },
    [releasePlayback, stop]
  )

  return { playingId, toggle, stop }
}
