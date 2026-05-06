'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface FadeInProps {
  children: ReactNode
  delay?: number
  duration?: number
  direction?: 'up' | 'down' | 'left' | 'right'
}

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.6,
  direction = 'up',
}: FadeInProps) {
  const directionVariants = {
    up: { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } },
    down: { initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 } },
    left: { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 } },
    right: { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 } },
  }

  const variants = directionVariants[direction]

  return (
    <motion.div
      initial={variants.initial}
      whileInView={variants.animate}
      transition={{ duration, delay }}
      viewport={{ once: true, margin: '0px 0px -100px 0px' }}
    >
      {children}
    </motion.div>
  )
}
