import { motion } from 'framer-motion'
import { rise } from '../../lib/motion.js'

// Shared section padding (96px desktop / 56px mobile) + the one entry
// animation used everywhere. Consistency of motion is what makes the site
// feel designed rather than decorated.
export default function Section({ id, className = '', children, animate = true }) {
  if (!animate) {
    return (
      <section id={id} className={`py-14 lg:py-24 ${className}`}>
        {children}
      </section>
    )
  }
  return (
    <motion.section
      id={id}
      className={`py-14 lg:py-24 ${className}`}
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </motion.section>
  )
}
