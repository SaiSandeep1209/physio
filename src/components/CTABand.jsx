import { motion } from 'framer-motion'
import { rise } from '../lib/motion.js'

export default function CTABand() {
  return (
    <motion.section
      className="bg-primary py-16"
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      <div className="container-x flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <h2 className="font-display text-3xl text-bg sm:text-4xl">
          Ready to move without pain?
        </h2>
        <a
          href="#booking"
          className="inline-flex items-center justify-center rounded-full bg-bg px-8 py-3.5 font-body text-[15px] font-medium text-primary transition-transform duration-300 ease-physio hover:-translate-y-0.5"
        >
          Book an assessment
        </a>
      </div>
    </motion.section>
  )
}
