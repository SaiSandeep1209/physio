// Single source of truth for motion feel across the site. Nothing bounces,
// nothing snaps — recovery is patient, controlled, deliberate.
export const EASE = [0.22, 1, 0.36, 1]
export const STAGGER = 0.06

export const rise = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
}

export const staggerChildren = {
  hidden: {},
  show: {
    transition: { staggerChildren: STAGGER },
  },
}
