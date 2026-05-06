'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Container from './Container'

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
      
      {/* Animated gradient orbs */}
      <motion.div
        initial={{ opacity: 0.3 }}
        animate={{ opacity: 0.5, scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 -left-1/3 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
      />
      <motion.div
        initial={{ opacity: 0.3 }}
        animate={{ opacity: 0.5, scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        className="absolute -bottom-1/3 -right-1/3 w-96 h-96 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
      />
      <motion.div
        initial={{ opacity: 0.3 }}
        animate={{ opacity: 0.5, scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, delay: 4 }}
        className="absolute top-1/2 right-1/4 w-72 h-72 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
      />

      {/* Content */}
      <Container className="relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div variants={itemVariants} className="mb-8 flex flex-col items-center justify-center">
            <div className="w-80 h-80 rounded-full overflow-hidden bg-white/10 border border-white/10 shadow-glow-primary mb-4 flex items-center justify-center">
              <img src="/images/logo1.png" alt="TTG Logo" className="max-w-[80%] max-h-[80%] object-contain object-center" width="320" height="320" />
            </div>
            <motion.p variants={itemVariants} className="text-sm uppercase tracking-[0.4em] text-primary-400 font-semibold">
              Thương mại toàn diện
            </motion.p>
          </motion.div>

          <motion.h1 variants={itemVariants} className="heading-xl mb-6 gradient-text">
            Kiến tạo giá trị bằng sự tận tâm, phát triển bền vững bằng uy tín
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-muted mb-8 max-w-2xl mx-auto leading-relaxed"
          >
           Phân phối sản phẩm đa ngành hàng thông qua hoạt động bán buôn, bán lẻ và giao hàng toàn diện
          </motion.p>

          {/* Company info */}
          <motion.div
            variants={itemVariants}
            className="mb-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm"
          >
            <div className="glass px-6 py-3 rounded-lg">
              <span className="text-accent-400 font-semibold">Tuệ Tín Group JSC</span>
            </div>
            <div className="glass px-6 py-3 rounded-lg">
              <span className="text-primary-400 font-semibold">Mã số thuế: 5702167626</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <button className="btn-primary group">
              <span className="flex items-center gap-2">
                Tìm hiểu thêm
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="btn-outline">
              Liên hệ ngay
            </button>
          </motion.div>

        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-muted text-sm">Cuộn để tiếp tục</span>
          <div className="w-6 h-10 border-2 border-primary-500/50 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-2 bg-primary-500 rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
