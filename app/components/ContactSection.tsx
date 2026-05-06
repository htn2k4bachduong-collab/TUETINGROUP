'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Container from './Container'
import Section from './Section'
import FadeIn from './FadeIn'
import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react'

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // For now, just alert the data
    alert(`Tin nhắn đã được gửi!\nHọ tên: ${formData.name}\nEmail: ${formData.email}\nChủ đề: ${formData.subject}\nNội dung: ${formData.message}`)
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const contactMethods = [
    {
      icon: MapPin,
      title: 'Địa chỉ',
      content: 'Số 6, ngõ 1, phố Độc Lập, Phường Móng Cái 2, Tỉnh Quảng Ninh',
      color: 'from-primary-500 to-primary-600',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'tuetingroup@gmail.com',
      color: 'from-secondary-500 to-secondary-600',
    },
    {
      icon: Phone,
      title: 'Hotline',
      content: '+84 32 593 0766',
      color: 'from-accent-500 to-accent-600',
    },
  ]

  return (
    <Section id="contact" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-accent-500/5 via-primary-500/5 to-transparent" />

      {/* Animated background elements */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary-500 rounded-full
                 mix-blend-multiply filter blur-3xl opacity-20"
      />
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        className="absolute top-1/3 right-1/4 w-64 h-64 bg-accent-500 rounded-full
                 mix-blend-multiply filter blur-3xl opacity-20"
      />

      <Container className="relative z-10">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-4 gradient-text">Liên Hệ Với Chúng Tôi</h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Hãy kết nối với Tuệ Tín Group để tìm hiểu thêm về các giải pháp kinh doanh
            </p>
          </div>
        </FadeIn>

        {/* Contact methods grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="glass p-8 rounded-xl text-center hover:bg-white/10
                             transition-all duration-300 hover:scale-105 hover:shadow-glow group">
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${method.color}
                               flex items-center justify-center mx-auto mb-4
                               group-hover:shadow-glow transition-all`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="heading-md text-xl mb-2">{method.title}</h3>
                  <p className="text-muted text-sm">{method.content}</p>
                </div>
              </FadeIn>
            )
          })}
        </div>

        {/* CTA Form */}
        <FadeIn delay={0.3}>
          <div className="glass p-10 md:p-16 rounded-2xl max-w-2xl mx-auto border-2 border-primary-500/20
                        hover:border-primary-500/50 transition-all duration-300">
            <h3 className="heading-md text-2xl text-center mb-8">Gửi Tin Nhắn Cho Chúng Tôi</h3>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    Họ và Tên
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nhập họ và tên"
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10
                             text-white placeholder-slate-500 focus:outline-none focus:border-primary-500
                             focus:bg-white/10 transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10
                             text-white placeholder-slate-500 focus:outline-none focus:border-primary-500
                             focus:bg-white/10 transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Chủ Đề
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Chủ đề liên hệ"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10
                           text-white placeholder-slate-500 focus:outline-none focus:border-primary-500
                           focus:bg-white/10 transition-all duration-300"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Nội Dung
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Nội dung tin nhắn của bạn..."
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10
                           text-white placeholder-slate-500 focus:outline-none focus:border-primary-500
                           focus:bg-white/10 transition-all duration-300 resize-none"
                  required
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="btn-primary w-full group text-lg"
              >
                <span className="flex items-center justify-center gap-2">
                  Gửi Tin Nhắn
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>
            </form>
          </div>
        </FadeIn>
      </Container>
    </Section>
  )
}
