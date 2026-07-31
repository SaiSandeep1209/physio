import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../lib/motion.js'

// Ordered to match the actual top-to-bottom section order on the page.
const links = [
  { href: '#authority', label: 'Meet the doctor' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#process', label: 'Process' },
  { href: '#testimonials', label: 'Stories' },
]

// Sticky header that hides on scroll-down past 200px and reappears on
// scroll-up, with a shadow once the page has scrolled at all — retuned from
// the reference kit's mk-hdr--auto pattern, done as React state instead of
// the vanilla-JS version since this project already has Framer Motion.
export default function Header() {
  const reduce = useReducedMotion()
  const [stuck, setStuck] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)
  const ticking = useRef(false)

  useEffect(() => {
    lastY.current = window.scrollY
    function update() {
      const y = window.scrollY
      setStuck(y > 12)
      setHidden(y > lastY.current && y > 200)
      lastY.current = y
      ticking.current = false
    }
    function onScroll() {
      if (ticking.current) return
      ticking.current = true
      requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className="sticky top-0 z-20 bg-bg/90 backdrop-blur transition-shadow duration-300 ease-physio"
      style={{
        boxShadow: stuck ? '0 6px 26px rgba(20,38,31,0.08)' : 'none',
        transform: !reduce && hidden ? 'translateY(-100%)' : 'none',
        transition: 'transform 0.5s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s ease',
      }}
      initial={reduce ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="container-x flex items-center justify-between py-5">
        <a href="#" className="font-display text-xl text-ink">
          Dr. Sruthi
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] font-medium text-ink/80 hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <a href="tel:+919052893060" className="hidden text-[15px] font-medium text-ink sm:block">
            +91 90528 93060
          </a>
          <a href="#booking" className="btn-primary !px-5 !py-2.5 text-sm">
            Book
          </a>
        </div>
      </div>
    </motion.header>
  )
}
