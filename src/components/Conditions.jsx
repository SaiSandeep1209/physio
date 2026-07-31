import { motion } from 'framer-motion'
import Section from './ui/Section.jsx'
import Card from './ui/Card.jsx'
import { conditions } from '../data/conditions.js'
import { staggerChildren, rise, EASE } from '../lib/motion.js'

const icons = {
  sports: (
    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 3v7l5 3" strokeLinecap="round" strokeLinejoin="round" />
  ),
  'back-neck': (
    <path d="M12 3v6M12 15v6M6 9c0 3 4 3 6 3s6 0 6 3" strokeLinecap="round" strokeLinejoin="round" />
  ),
  'post-surgical': (
    <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" strokeLinejoin="round" />
  ),
  neuro: (
    <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" strokeLinecap="round" />
  ),
  geriatric: (
    <path d="M8 20l3-8-2-2 1-5 4 1 1 4-3 1 4 4-2 5" strokeLinecap="round" strokeLinejoin="round" />
  ),
  pediatric: (
    <path d="M12 7a2 2 0 100-4 2 2 0 000 4zm0 1c-3 0-5 2-5 5v2h10v-2c0-3-2-5-5-5z" strokeLinecap="round" strokeLinejoin="round" />
  ),
}

export default function Conditions() {
  return (
    <Section id="services" className="bg-bg">
      <div className="container-x">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow">What we treat</p>
          <h2 className="mt-3 text-4xl text-ink sm:text-5xl">
            Conditions we treat
          </h2>
        </div>

        <motion.div
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {conditions.map((c) => (
            <ConditionCard key={c.key} condition={c} />
          ))}
        </motion.div>
      </div>
    </Section>
  )
}

function ConditionCard({ condition }) {
  return (
    <motion.div variants={rise} whileHover="hover" initial="rest" animate="rest" className="group">
      <motion.div
        variants={{ rest: { y: 0 }, hover: { y: -4 } }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <Card className="relative overflow-hidden">
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="h-9 w-9 text-primary"
            variants={{ rest: { rotate: 0 }, hover: { rotate: 6 } }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            {icons[condition.key]}
          </motion.svg>
          <h3 className="mt-5 text-xl text-ink">{condition.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{condition.description}</p>

          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent"
            variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
            transition={{ duration: 0.4, ease: EASE }}
          />
        </Card>
      </motion.div>
    </motion.div>
  )
}
