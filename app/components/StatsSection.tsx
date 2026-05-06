'use client'

import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import Container from './Container'
import Section from './Section'

const AnimatedCounter = ({ value, suffix = '', delay = 0 }: { value: number; suffix?: string; delay?: number }) => {
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return

    let start = 0
    const end = value
    const duration = 2000
    const increment = end / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setDisplayValue(end)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
    >
      <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
        {displayValue.toLocaleString('vi-VN')}
        <span className="text-accent-400">{suffix}</span>
      </div>
    </motion.div>
  )
}

export default function StatsSection() {
  const stats = [
    { value: 1, suffix: '', label: 'Công ty Cổ phần' },
    { value: 100, suffix: '+', label: 'Sản phẩm đa dạng' },
    { value: 34, suffix: '', label: 'Tỉnh thành phố' },
    { value: 24, suffix: '/7', label: 'Hỗ trợ khách hàng' },
  ]

  return (
    <Section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 via-secondary-500/10 to-accent-500/10" />
      
      <Container className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="heading-lg mb-4 gradient-text">Thống Kê Doanh Nghiệp</h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Số liệu phản ánh sự phát triển vững chắc của Tuệ Tín Group
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: '0px 0px -100px 0px' }}
              className="glass p-8 rounded-2xl text-center hover:bg-white/10 transition-all duration-300
                         hover:scale-105 hover:shadow-glow relative overflow-hidden group"
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              <div className="relative z-10">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} delay={index * 0.1} />
                <p className="text-muted text-lg font-semibold">{stat.label}</p>
              </div>

              {/* Corner accent */}
              <motion.div
                className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-accent-500/20 to-transparent
                           rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent my-20"
        />

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="glass p-10 rounded-2xl text-center"
        >
          <h3 className="heading-md text-2xl mb-4">Mã Số Thuế</h3>
          <p className="text-3xl font-bold gradient-text mb-2">5702167626</p>
          <p className="text-muted">Doanh nghiệp ngoài Nhà nước | Đang hoạt động</p>
        </motion.div>
      </Container>
    </Section>
  )
}
