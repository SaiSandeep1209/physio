import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'

// The piece that carries the whole concept: scroll progress drives a knee
// angle from 20° to 140°, with three captions cross-fading at thresholds.
// The visitor is literally scrolling someone through recovery.
export default function RangeOfMotion() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })
  const angle = useTransform(p, [0, 1], [20, 140])
  const degrees = useTransform(angle, (v) => `${Math.round(v)}°`)

  const stages = [
    { label: 'Week 1', text: 'Restricted, painful, guarded movement.' },
    { label: 'Week 4', text: 'Controlled loading. Strength returning.' },
    { label: 'Week 8', text: 'Full function. Back to your life.' },
  ]

  if (reduce) {
    return (
      <section className="bg-bg py-14 lg:py-24">
        <div className="container-x flex flex-col items-center gap-16 lg:flex-row lg:justify-center">
          <svg viewBox="0 0 200 240" className="h-[380px] w-auto">
            <line x1="40" y1="30" x2="40" y2="120" stroke="#14261F" strokeWidth="8" strokeLinecap="round" />
            <circle cx="40" cy="120" r="9" fill="#1F7A5C" />
            <line
              x1="40" y1="120" x2="40" y2="215"
              stroke="#1F7A5C" strokeWidth="8" strokeLinecap="round"
              style={{ transform: 'rotate(80deg)', transformOrigin: '40px 120px' }}
            />
          </svg>
          <div className="max-w-sm">
            <p className="font-display text-7xl text-primary tabular-nums">80°</p>
            <p className="mt-1 eyebrow">Knee flexion</p>
            <div className="mt-10 space-y-6">
              {stages.map((s) => (
                <div key={s.label}>
                  <p className="font-medium text-accent">{s.label}</p>
                  <p className="mt-1 font-display text-xl leading-snug text-ink">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={ref} className="relative h-[300vh] bg-bg">
      <div className="sticky top-0 flex h-screen items-center justify-center gap-16 px-8">
        <svg viewBox="0 0 200 240" className="h-[380px] w-auto">
          <line x1="40" y1="30" x2="40" y2="120" stroke="#14261F" strokeWidth="8" strokeLinecap="round" />
          <circle cx="40" cy="120" r="9" fill="#1F7A5C" />
          <motion.line
            x1="40" y1="120" x2="40" y2="215"
            stroke="#1F7A5C" strokeWidth="8" strokeLinecap="round"
            style={{ rotate: angle, originX: '40px', originY: '120px' }}
          />
        </svg>

        <div className="max-w-sm">
          <motion.p className="font-display text-7xl text-primary tabular-nums">
            {degrees}
          </motion.p>
          <p className="mt-1 eyebrow">Knee flexion</p>

          <div className="relative mt-10 h-32">
            {stages.map((s, i) => (
              <Stage key={s.label} stage={s} index={i} progress={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Stage({ stage, index, progress }) {
  const start = index / 3
  const opacity = useTransform(
    progress,
    [start - 0.08, start + 0.04, start + 0.29, start + 0.36],
    [0, 1, 1, 0]
  )

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <p className="font-medium text-accent">{stage.label}</p>
      <p className="mt-2 font-display text-2xl leading-snug text-ink">
        {stage.text}
      </p>
    </motion.div>
  )
}
