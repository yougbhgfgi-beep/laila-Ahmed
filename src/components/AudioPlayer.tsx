import { useState, useEffect, useRef } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

export default function AudioPlayer() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const playingRef = useRef(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.85

    const gestureEvents = ['pointerdown', 'touchstart', 'click', 'keydown'] as const

    const tryPlay = () => {
      if (playingRef.current) return
      const result = audio.play()
      if (result) {
        result.then(() => {
          playingRef.current = true
          setPlaying(true)
          gestureEvents.forEach((ev) => document.removeEventListener(ev, tryPlay, true))
        }).catch(() => {})
      }
    }

    // أول لمسة أو ضغطة في أي مكان بالصفحة (حتى شاشة كلمة السر) تشغّل الأغنية
    gestureEvents.forEach((ev) => document.addEventListener(ev, tryPlay, true))

    return () => {
      gestureEvents.forEach((ev) => document.removeEventListener(ev, tryPlay, true))
    }
  }, [])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playingRef.current) {
      audio.pause()
      playingRef.current = false
      setPlaying(false)
    } else {
      audio.play().then(() => {
        playingRef.current = true
        setPlaying(true)
      }).catch(() => {})
    }
  }

  return (
    <>
      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}song.mp3`} loop preload="auto" />
      {!playing && (
        <span className="fixed bottom-7 right-[76px] z-50 pointer-events-none px-3 py-1.5 rounded-full bg-dark-plum/70 backdrop-blur-md text-warm-cream/90 font-cairo text-xs border border-gold-accent/30 shadow-lg animate-pulse">
          اضغط في أي مكان لتشغيل الأغنية ♪
        </span>
      )}
      <button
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
