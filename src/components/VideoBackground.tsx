// src/components/VideoBackground.tsx
import { useEffect, useRef } from 'react'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4'

const FADE_DURATION = 0.5 // seconds

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const rafRef = useRef<number | null>(null)
  const isRestartingRef = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const setOpacity = (val: number) => {
      video.style.opacity = String(Math.min(1, Math.max(0, val)))
    }

    // rAF loop: fade in at start, fade out before end
    const tick = () => {
      if (!isRestartingRef.current && video.duration > 0) {
        const t = video.currentTime
        const d = video.duration
        const timeLeft = d - t

        if (t < FADE_DURATION) {
          setOpacity(t / FADE_DURATION)
        } else if (timeLeft < FADE_DURATION) {
          setOpacity(timeLeft / FADE_DURATION)
        } else {
          setOpacity(1)
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    // On ended: fade to 0, reset, replay
    const handleEnded = () => {
      if (isRestartingRef.current) return
      isRestartingRef.current = true
      setOpacity(0)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)

      setTimeout(() => {
        video.currentTime = 0
        video.play().then(() => {
          isRestartingRef.current = false
          rafRef.current = requestAnimationFrame(tick)
        }).catch(() => {
          isRestartingRef.current = false
        })
      }, 100)
    }

    const handleCanPlay = () => {
      setOpacity(0)
      video.play().then(() => {
        rafRef.current = requestAnimationFrame(tick)
      }).catch(() => {})
    }

    video.addEventListener('ended', handleEnded)
    video.addEventListener('canplay', handleCanPlay)

    return () => {
      video.removeEventListener('ended', handleEnded)
      video.removeEventListener('canplay', handleCanPlay)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    // Video layer: top: 300px, inset: auto 0 0 0
    <div
      className="absolute z-0 w-full overflow-hidden"
      style={{ top: '300px', inset: 'auto 0 0 0' }}
    >
      {/* The video */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover block"
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        style={{ opacity: 0 }}
      />

      {/* Gradient overlays: top & bottom fade to white */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, #FFFFFF 0%, transparent 30%, transparent 70%, #FFFFFF 100%)',
        }}
      />
    </div>
  )
}
