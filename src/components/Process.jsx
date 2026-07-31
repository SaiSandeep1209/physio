import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import Section from './ui/Section.jsx'

const steps = [
  { title: 'Assess', text: 'A full movement and pain assessment — no guessing, no generic protocol.' },
  { title: 'Diagnose', text: 'A clear, plain-language diagnosis and a realistic recovery timeline.' },
  { title: 'Treat', text: 'Hands-on therapy and exercise, dosed to exactly where you are today.' },
  { title: 'Strengthen', text: 'Progressive loading that builds resilience, not just relief.' },
]

export default function Process() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.75', 'end 0.4'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <Section id="process" className="bg-bg">
      <div className="container-x">
        <p className="eyebrow">Our process</p>
        <h2 className="mt-3 max-w-xl text-4xl text-ink sm:text-5xl">
          A real sequence, not a menu
        </h2>

        <div ref={ref} className="relative mt-14 max-w-2xl">
          <div className="absolute left-[15px] top-2 bottom-2 w-[2px] bg-ink/10" />
          <motion.div
            className="absolute left-[15px] top-2 w-[2px] origin-top bg-primary"
            style={{ scaleY: reduce ? 1 : lineScale, height: 'calc(100% - 16px)' }}
          />

          <ol className="space-y-12">
            {steps.map((step, i) => (
              <Step key={step.title} step={step} index={i} progress={scrollYProgress} reduce={reduce} total={steps.length} />
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}

function Step({ step, index, progress, reduce, total }) {
  const threshold = index / (total - 1)
  const fill = useTransform(progress, [Math.max(0, threshold - 0.06), threshold], [0, 1])
  const bg = useTransform(fill, [0, 1], ['#F7F9F8', '#1F7A5C'])
  const border = useTransform(fill, [0, 1], ['rgba(20,38,31,0.15)', '#1F7A5C'])
  const color = useTransform(fill, [0, 1], ['#6B7F76', '#F7F9F8'])

  return (
    <li className="relative pl-12">
      <motion.div
        className="absolute left-0 top-0.5 flex h-8 w-8 items-center justify-center rounded-full border-2 font-body text-sm font-semibold"
        style={{
          backgroundColor: reduce ? '#1F7A5C' : bg,
          borderColor: reduce ? '#1F7A5C' : border,
          color: reduce ? '#F7F9F8' : color,
        }}
      >
        {index + 1}
      </motion.div>
      <h3 className="text-2xl text-ink">{step.title}</h3>
      <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-muted">{step.text}</p>
    </li>
  )
}
