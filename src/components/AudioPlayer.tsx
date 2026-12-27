import { useState, useEffect, useRef } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

export default function AudioPlayer() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const playingRef = useRef(false)
  const mutedRef = useRef(false)
  const videoActiveRef = useRef(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.85

    const start = () => {
      // الأغنية بتكمل من نفس اللحظة اللي وقفت فيها (من غير رجوع لأولها)
      if (mutedRef.current || videoActiveRef.current || playingRef.current) return
      const result = audio.play()
      if (result) {
        result.then(() => {
          playingRef.current = true
          setPlaying(true)
        }).catch(() => {})
      }
    }

    const onGesture = (event: Event) => {
      const target = event.target as Element | null
      if (target?.closest('[data-audio-toggle], [data-video-player]')) return
      start()
    }

    const onVideoState = (event: Event) => {
      const isVideoPlaying = !!(event as CustomEvent<{ playing: boolean }>).detail?.playing
      videoActiveRef.current = isVideoPlaying
      if (isVideoPlaying) {
        audio.pause()
        playingRef.current = false
        setPlaying(false)
      } else {
        start()
      }
    }

    const gestureEvents = ['pointerdown', 'touchstart', 'click', 'keydown'] as const
    gestureEvents.forEach((ev) => document.addEventListener(ev, onGesture, true))
    window.addEventListener('ahmed:video-state', onVideoState)

    return () => {
      gestureEvents.forEach((ev) => document.removeEventListener(ev, onGesture, true))
      window.removeEventListener('ahmed:video-state', onVideoState)
    }
  }, [])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playingRef.current) {
      mutedRef.current = true
      audio.pause()
      playingRef.current = false
      setPlaying(false)
    } else {
      mutedRef.current = false
      if (videoActiveRef.current) {
        window.dispatchEvent(new CustomEvent('ahmed:stop-video'))
        setTimeout(() => {
          const result = audio.play()
          if (result) {
            result.then(() => {
              playingRef.current = true
              setPlaying(true)
            }).catch(() => {})
          }
        }, 80)
        return
      }
      const result = audio.play()
      if (result) {
        result.then(() => {
          playingRef.current = true
          setPlaying(true)
        }).catch(() => {})
      }
    }
  }

  return (
    <>
      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}song.mp3`} loop preload="auto" />
      {!playing && (
        <span className="fixed bottom-7 right-16 md:right-[76px] z-50 pointer-events-none max-w-[calc(100vw-5.5rem)] px-3 py-1.5 rounded-full bg-dark-plum/70 backdrop-blur-md text-warm-cream/90 font-cairo text-[11px] md:text-xs border border-gold-accent/30 shadow-lg animate-pulse">
          اضغط في أي مكان لتشغيل الأغنية ♪
        </span>
      )}
      <button
        data-audio-toggle
        onClick={toggle}
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-dark-plum/60 backdrop-blur-md flex items-center justify-center hover:bg-dark-plum/80 transition-all border border-gold-accent/30 shadow-lg ${playing ? '' : 'animate-heartbeat'}`}
        aria-label={playing ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
        title={playing ? 'إيقاف الموسيقى' : 'اضغط لتشغيل الموسيقى'}
      >
        {playing ? (
          <Volume2 className="w-5 h-5 text-gold-accent" />
        ) : (
          <VolumeX className="w-5 h-5 text-gold-accent" />
        )}
      </button>
    </>
  )
}
