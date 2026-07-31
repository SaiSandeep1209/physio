import Section from './ui/Section.jsx'
import Card from './ui/Card.jsx'
import { staggerChildren, rise } from '../lib/motion.js'
import { motion } from 'framer-motion'
import { testimonials } from '../data/testimonials.js'

export default function Testimonials() {
  return (
    <Section id="testimonials" className="bg-surface">
      <div className="container-x">
        <p className="eyebrow">Patient journeys</p>
        <h2 className="mt-3 max-w-xl text-4xl text-ink sm:text-5xl">
          In their own words
        </h2>

        <motion.div
          className="mt-12 grid gap-5 lg:grid-cols-3"
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {testimonials.map((t) => (
            <motion.div key={t.name} variants={rise}>
              <Card className="flex h-full flex-col bg-bg">
                <span className="eyebrow w-fit rounded-full bg-primary/10 px-3 py-1 text-primary">
                  {t.week}
                </span>
                <p className="mt-5 flex-1 font-display text-xl leading-snug text-ink">
                  “{t.quote}”
                </p>
                <div className="mt-6 border-t border-ink/10 pt-4">
                  <p className="text-sm font-medium text-ink">{t.name}</p>
                  <p className="text-sm text-muted">{t.condition}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}
