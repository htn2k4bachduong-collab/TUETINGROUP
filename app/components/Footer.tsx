'use client'

import { motion } from 'framer-motion'
import Container from './Container'
import { ArrowUp } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const footerLinks = [
    { title: 'Giới Thiệu', href: '#about' },
    { title: 'Lĩnh Vực', href: '#services' },
    { title: 'Tầm Nhìn', href: '#vision' },
    { title: 'Phát Triển', href: '#timeline' },
    { title: 'Liên Hệ', href: '#contact' },
  ]

  return (
    <footer className="relative bg-gradient-to-b from-slate-900 to-slate-950 border-t border-white/5">
      <Container>
        <div className="py-20">
          {/* Main footer content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Company info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="flex items-center gap-3 mb-4">
                <img src="/images/logo.png" alt="TTG Logo" className="w-10 h-10 rounded-lg shadow-glow-primary object-cover" />
                <div>
                  <h3 className="font-bold text-white text-lg">Tuệ Tín Group</h3>
                  <p className="text-xs text-muted">JSC</p>
                </div>
              </div>
              <p className="text-muted text-sm leading-relaxed">
                Doanh nghiệp thương mại và phân phối đa kênh toàn quốc
              </p>
            </motion.div>

            {/* Quick links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold text-white mb-6">Điều Hướng</h4>
              <ul className="space-y-3">
                {footerLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-muted hover:text-primary-400 text-sm transition-colors
                               hover:translate-x-1 inline-block"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold text-white mb-6">Thông Tin</h4>
              <ul className="space-y-3">
                <li>
                  <p className="text-muted text-sm">
                    <span className="font-semibold text-slate-300">Mã số thuế:</span> 5702167626
                  </p>
                </li>
                <li>
                  <p className="text-muted text-sm">
                    <span className="font-semibold text-slate-300">Loại hình:</span> Công ty cổ phần
                  </p>
                </li>
                <li>
                  <p className="text-muted text-sm">
                    <span className="font-semibold text-slate-300">Tình trạng:</span> Đang hoạt động
                  </p>
                </li>
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold text-white mb-6">Liên Hệ</h4>
              <p className="text-muted text-sm mb-4">
                Số 6, ngõ 1, phố Độc Lập, Phường Móng Cái 2, Tỉnh Quảng Ninh
              </p>
              <div className="space-y-2">
                <p className="text-muted text-sm hover:text-primary-400 transition-colors cursor-pointer">
                  tuetingroup@gmail.com
                </p>
                <p className="text-muted text-sm hover:text-primary-400 transition-colors cursor-pointer">
                  +84 32 5930 766
                </p>
              </div>
            </motion.div>
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8"
          />

          {/* Bottom footer */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Copyright */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-muted text-sm text-center md:text-left"
            >
              © {currentYear} Tuệ Tín Group JSC. Tất cả các quyền được bảo lưu.
            </motion.p>

            {/* Back to top button */}
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              onClick={scrollToTop}
              className="mx-auto md:mx-0 p-3 rounded-lg bg-gradient-to-r from-primary-500 to-primary-600
                       hover:shadow-glow-primary transition-all duration-300 hover:scale-110
                       active:scale-95 group"
            >
              <ArrowUp className="w-5 h-5 text-white group-hover:-translate-y-1 transition-transform" />
            </motion.button>
          </div>
        </div>
      </Container>

      {/* Bottom accent line */}
      <div className="h-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500" />
    </footer>
  )
}
