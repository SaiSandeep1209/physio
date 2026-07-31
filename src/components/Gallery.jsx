import { motion } from 'framer-motion'
import Section from './ui/Section.jsx'
import { staggerChildren, rise, EASE } from '../lib/motion.js'

// Placeholder tiles — swap for real premises photos before launch. The
// reference doc is explicit that this section "does more work than you'd
// expect": photos of the actual space reduce the "is this real" hesitation.
const shots = [
  { label: 'Treatment room', tone: 'from-primary/60 to-ink/70' },
  { label: 'Private assessment room', tone: 'from-primary/50 to-accent/50' },
]

export default function Gallery() {
  return (
    <Section id="gallery" className="bg-surface">
      <div className="container-x">
        <p className="eyebrow">Inside the clinic</p>
        <h2 className="mt-3 max-w-xl text-4xl text-ink sm:text-5xl">
          A space built for recovery
        </h2>

        <motion.div
          className="mt-12 grid gap-5 sm:grid-cols-2"
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {shots.map((s) => (
            <motion.div key={s.label} variants={rise} className="group overflow-hidden rounded-card">
              <motion.div
                className={`flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${s.tone}`}
                whileHover={{ scale: 1.07 }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <span className="px-4 text-center text-sm font-medium text-bg/90">{s.label}</span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}
