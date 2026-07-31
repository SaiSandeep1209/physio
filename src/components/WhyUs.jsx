import { motion } from 'framer-motion'
import Section from './ui/Section.jsx'
import { staggerChildren, rise } from '../lib/motion.js'

const points = [
  { title: 'Plans built around you', text: 'No generic protocols — every session is dosed to where your body is today.' },
  { title: 'Evidence-based care', text: 'Techniques backed by current research, not whatever’s trending.' },
  { title: 'Same-week appointments', text: 'Pain doesn’t wait for a six-week waitlist, and neither do we.' },
  { title: 'Insurance friendly', text: 'We handle the paperwork and file directly with most major providers.' },
]

export default function WhyUs() {
  return (
    <Section id="why-us" className="bg-bg">
      <div className="container-x">
        <p className="eyebrow">Why us</p>
        <h2 className="mt-3 max-w-xl text-4xl text-ink sm:text-5xl">
          Care that actually fits your life
        </h2>

        <motion.div
          className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2"
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {points.map((p, i) => (
            <motion.div key={p.title} variants={rise} className="flex gap-4">
              <span className="font-display text-3xl text-primary">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-lg text-ink">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}
