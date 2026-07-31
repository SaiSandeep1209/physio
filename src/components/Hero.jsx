import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../lib/motion.js'

// Full-bleed cross-fade slider, retuned from the reference kit's
// e--animation-fade: pauses on hover and when the tab is backgrounded, and
// the first slide holds still under reduced motion instead of auto-advancing.
const slides = [
  { gradient: 'from-primary/90 to-ink', label: 'Treatment in progress' },
  { gradient: 'from-ink to-primary/80', label: 'One-to-one movement work' },
]

const INTERVAL = 5500

export default function Hero() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const pausedRef = useRef(false)

  useEffect(() => {
    if (reduce || slides.length < 2) return
    const timer = setInterval(() => {
      if (pausedRef.current || document.hidden) return
      setActive((i) => (i + 1) % slides.length)
    }, INTERVAL)
    return () => clearInterval(timer)
  }, [reduce])

  return (
    <section
      className="relative isolate flex min-h-[92vh] items-center overflow-hidden"
      onMouseEnter={() => { pausedRef.current = true }}
      onMouseLeave={() => { pausedRef.current = false }}
    >
      {/* Slides */}
      <div className="absolute inset-0 -z-10">
        {slides.map((s, i) => (
          <div
            key={s.label}
            className={`absolute inset-0 bg-gradient-to-br ${s.gradient} transition-opacity duration-[1000ms] ease-in-out`}
            style={{
              opacity: i === active ? 1 : 0,
              animation: !reduce && i === active ? 'hero-drift 14s ease-out forwards' : 'none',
            }}
          />
        ))}
        <div className="absolute inset-0 bg-ink/35" />
      </div>

      <div className="container-x">
        <div className="max-w-2xl">
          <motion.p
            className="eyebrow text-bg/80"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            Physiotherapy, done patiently
          </motion.p>
          <motion.h1
            className="mt-5 text-5xl leading-[1.08] text-bg sm:text-6xl lg:text-[4.2rem]"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          >
            Movement is<br />the medicine.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-md text-lg text-bg/85"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            Recovery isn't an event, it's a change over time. We meet you wherever
            your range of motion starts, and open it back up.
          </motion.p>

          <motion.div
            className="mt-6 flex items-center gap-3 text-bg/90"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: EASE }}
            aria-label="Rated 4.9 out of 5 by over 300 patients"
          >
            <span className="text-accent" aria-hidden="true">★★★★★</span>
            <span className="text-sm">4.9/5 from 300+ patients</span>
          </motion.div>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease: EASE }}
          >
            <a href="#booking" className="btn-primary">Book an assessment</a>
            <a href="#process" className="rounded-full border border-bg/40 px-7 py-3.5 text-[15px] font-medium text-bg transition-colors duration-300 ease-physio hover:bg-bg/10">
              See our process
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes hero-drift {
          from { transform: scale(1); }
          to { transform: scale(1.07); }
        }
      `}</style>
    </section>
  )
}
