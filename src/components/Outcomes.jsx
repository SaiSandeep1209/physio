import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useInView } from 'framer-motion'
import Section from './ui/Section.jsx'
import { EASE } from '../lib/motion.js'

// The reference kit's COUNTERS section: 4 across, animate once on view.
// Their Elementor counters ran 2000ms linear; retuned to 1600ms ease-out
// cubic so the number settles instead of stopping dead.
const COUNTER_DURATION = 1600

const stats = [
  { value: 10, suffix: 'K+', label: 'Patients treated' },
  { value: 20, suffix: '+', label: 'Years in practice' },
  { value: 62, suffix: '%', label: 'Avg. pain reduction in 6 weeks' },
  { value: 4.9, suffix: '/5', label: 'Average patient rating', decimals: 1 },
]

export default function Outcomes() {
  return (
    <Section id="counters" className="bg-surface">
      <div className="container-x">
        <div className="grid gap-10 grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <Stat key={s.label} stat={s} />
          ))}
        </div>
      </div>
    </Section>
  )
}

function Stat({ stat }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(reduce ? stat.value : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const start = performance.now()
    let raf
    const tick = (now) => {
      const t = Math.min(1, (now - start) / COUNTER_DURATION)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(stat.value * eased)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, stat.value])

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: EASE }}
      className="text-center lg:text-left"
    >
      <p className="font-display text-5xl text-primary tabular-nums sm:text-6xl">
        {display.toFixed(stat.decimals ?? 0)}
        <span className="text-2xl sm:text-3xl">{stat.suffix}</span>
      </p>
      <p className="mt-2 text-[15px] text-muted">{stat.label}</p>
    </motion.div>
  )
}
