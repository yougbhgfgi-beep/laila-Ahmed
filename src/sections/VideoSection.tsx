import { useState, useEffect, useRef } from 'react'
import { Heart, Play, X } from 'lucide-react'

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const notify = (playing: boolean) => {
    window.dispatchEvent(new CustomEvent('ahmed:video-state', { detail: { playing } }))
  }

  useEffect(() => {
    const stopVideo = () => videoRef.current?.pause()
    window.addEventListener('ahmed:stop-video', stopVideo)
    return () => {
      window.removeEventListener('ahmed:stop-video', stopVideo)
      notify(false)
    }
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }

  const stopVideo = () => videoRef.current?.pause()

  return (
    <section
      id="video"
      ref={sectionRef}
      className="py-16 md:py-20 px-4 md:px-8 relative bg-warm-cream"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-accent to-transparent" />

      <div className={`max-w-4xl mx-auto transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-center mb-8 md:mb-10">
          <h2 className="font-amiri text-3xl md:text-4xl font-bold text-dark-plum mb-4">
            لحظاتنا معاك
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-16 h-px bg-gold-accent" />
            <Heart className="w-5 h-5 text-deep-rose" fill="currentColor" />
            <div className="w-16 h-px bg-gold-accent" />
          </div>
        </div>

        <div
          className="relative rounded-2xl overflow-hidden mx-auto"
          style={{
            maxWidth: '1000px',
            border: '3px solid #D4A853',
            boxShadow: '0 8px 32px rgba(212, 168, 83, 0.3)'
          }}
        >
          <div data-video-player className="relative flex items-center justify-center bg-dark-plum/5">
            <video
              ref={videoRef}
              src={`${import.meta.env.BASE_URL}video.mp4`}
              className="w-full h-auto max-h-[70vh] object-contain cursor-pointer"
              playsInline
              preload="metadata"
              onPlay={() => {
                setIsPlaying(true)
                notify(true)
              }}
              onPause={() => {
                setIsPlaying(false)
                notify(false)
              }}
              onEnded={() => {
                setIsPlaying(false)
                notify(false)
              }}
              onClick={togglePlay}
            />

            {!isPlaying ? (
              <button
                onClick={togglePlay}
                aria-label="تشغيل الفيديو"
                className="absolute z-10 w-16 h-16 md:w-20 md:h-20 rounded-full bg-dark-plum/60 backdrop-blur-sm flex items-center justify-center hover:bg-dark-plum/80 transition-all hover:scale-110"
                style={{ border: '2px solid rgba(212, 168, 83, 0.5)' }}
              >
                <Play className="w-7 h-7 md:w-8 md:h-8 text-warm-cream mr-1" fill="currentColor" />
              </button>
            ) : (
              <button
                onClick={stopVideo}
                aria-label="إيقاف الفيديو"
                className="absolute top-3 left-3 z-10 w-10 h-10 rounded-full bg-dark-plum/70 backdrop-blur-sm flex items-center justify-center hover:bg-dark-plum/90 transition-all"
                style={{ border: '1px solid rgba(212, 168, 83, 0.6)' }}
              >
                <X className="w-5 h-5 text-warm-cream" />
              </button>
            )}
          </div>
        </div>

        <p className="font-cairo text-xs text-dusty-mauve text-center mt-4">
          اضغط على الفيديو لإيقافه، وهترجع الأغنية تشتغل تاني ✨
        </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-accent to-transparent" />
    </section>
  )
}
