import { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'
import { BOY_NAME, START_DATE, START_DATE_DISPLAY } from '../config'

const START = new Date(START_DATE)

export default function TimeCounter() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const diff = Math.max(0, now.getTime() - START.getTime())
  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / (24 * 60 * 60))
  const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60))
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60)
  const seconds = totalSeconds % 60

  const items = [
    { label: 'يوم', value: days },
    { label: 'ساعة', value: hours },
    { label: 'دقيقة', value: minutes },
    { label: 'ثانية', value: seconds },
  ]

  return (
    <section className="py-12 px-4 relative" style={{ background: 'linear-gradient(135deg, #4A2C3F 0%, #2D1B2E 100%)' }}>
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-center gap-1.5 md:gap-2 mb-2 text-center">
          <Clock className="w-4 h-4 md:w-5 md:h-5 text-gold-accent shrink-0" />
          <p className="font-amiri text-sm md:text-lg text-warm-cream/80">
            منذ {START_DATE_DISPLAY}، أول يوم جمعنا يا {BOY_NAME}
          </p>
          <Clock className="w-4 h-4 md:w-5 md:h-5 text-gold-accent shrink-0" />
        </div>
        <div className="grid grid-cols-4 gap-2 md:gap-3 mt-6" dir="ltr">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center p-2 md:p-3 rounded-xl"
              style={{
                background: 'rgba(255, 248, 245, 0.08)',
                border: '1px solid rgba(212, 168, 83, 0.2)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span
                className="font-amiri text-xl md:text-3xl font-bold text-gold-accent tabular-nums"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="font-cairo text-[10px] md:text-xs text-warm-cream/60 mt-1">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
