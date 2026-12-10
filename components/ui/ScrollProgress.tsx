'use client'

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.2,
  })
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-neon-blue via-cyan-300 to-neon-purple shadow-[0_0_12px_rgba(0,212,255,0.45)] pointer-events-none"
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
    />
  )
}
