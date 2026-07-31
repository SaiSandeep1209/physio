import Section from './ui/Section.jsx'
import { staggerChildren, rise } from '../lib/motion.js'
import { motion } from 'framer-motion'
import { therapists } from '../data/therapists.js'

export default function Therapists() {
  return (
    <Section id="therapists" className="bg-bg">
      <div className="container-x">
        <p className="eyebrow">Meet the team</p>
        <h2 className="mt-3 max-w-xl text-4xl text-ink sm:text-5xl">
          The people behind the plan
        </h2>

        <motion.div
          className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {therapists.map((t) => (
            <motion.div key={t.name} variants={rise} className="group">
              <div
                className="aspect-[4/5] w-full rounded-card bg-gradient-to-br from-primary/70 to-ink/60 grayscale transition-[filter] duration-300 ease-physio group-hover:grayscale-0"
                role="img"
                aria-label={`Photo of ${t.name}, ${t.credentials}`}
              >
                <div className="flex h-full items-center justify-center font-display text-4xl text-surface/90">
                  {t.name.split(' ').map((n) => n[0]).slice(-2).join('')}
                </div>
              </div>
              <h3 className="mt-4 text-lg text-ink">{t.name}</h3>
              <p className="text-sm text-muted">{t.credentials}</p>
              <p className="mt-1 text-sm text-primary">{t.specialism}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}
