import type { Variants } from 'motion/react'

export const workVideoCardVariants: Variants = {
  hidden: { opacity: 0, y: 48, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
  },
}
