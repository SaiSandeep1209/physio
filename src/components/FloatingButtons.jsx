import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../lib/motion.js'

// Bottom-right, always visible. For a local service business, a real share
// of enquiries come by phone or WhatsApp rather than the form — this is
// functional, not decorative. Enters after a short delay so it doesn't
// compete with the hero animation.
export default function FloatingButtons() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(reduce)

  useEffect(() => {
    if (reduce) return
    const t = setTimeout(() => setShow(true), 900)
    return () => clearTimeout(t)
  }, [reduce])

  const buttons = [
    { href: 'https://wa.me/919052893060', label: 'Chat on WhatsApp', bg: '#25D366', path: 'M17.5 14.4c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.5.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.4c.1-.1.2-.3.3-.4.1-.2 0-.4 0-.5C11.6 9.3 11.2 8.3 11 8c-.2-.4-.4-.3-.6-.3h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 18.2c-1.6 0-3.1-.4-4.5-1.2l-.3-.2-3 .8.8-2.9-.2-.3a8.2 8.2 0 1114.6-4.4A8.2 8.2 0 0112 20.2z' },
    { href: 'tel:+919052893060', label: 'Call the clinic', bg: '#1F7A5C', path: 'M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z' },
  ]

  return (
    <div className="fixed bottom-5 right-5 z-40 grid gap-3">
      {buttons.map((b, i) => (
        <motion.a
          key={b.label}
          href={b.href}
          aria-label={b.label}
          className="flex items-center justify-center rounded-full text-bg shadow-[0_8px_22px_rgba(20,38,31,0.24)] transition-transform duration-300 ease-physio hover:scale-[1.09] hover:shadow-[0_12px_30px_rgba(20,38,31,0.3)]"
          style={{ backgroundColor: b.bg, width: 52, height: 52 }}
          initial={reduce ? false : { opacity: 0, scale: 0.6 }}
          animate={show ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.08, ease: EASE }}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
            <path d={b.path} />
          </svg>
        </motion.a>
      ))}
    </div>
  )
}
