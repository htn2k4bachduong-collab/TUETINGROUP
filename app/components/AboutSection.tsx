'use client'

import { motion } from 'framer-motion'
import Container from './Container'
import Section from './Section'
import FadeIn from './FadeIn'
import { Building2, MapPin, User, CheckCircle } from 'lucide-react'

export default function AboutSection() {
  const features = [
    {
      icon: Building2,
      title: 'Công ty Cổ phần',
      description: 'Doanh nghiệp ngoài Nhà nước hoạt động từ ngày 25/09/2024',
    },
    {
      icon: MapPin,
      title: 'Địa chỉ',
      description: 'Số 6, ngõ 1, phố Độc Lập, Phường Móng Cái 2, Quảng Ninh',
    },
    {
      icon: User,
      title: 'Đại diện',
      description: 'Hoàng Thị Nhung - Người đại diện pháp luật',
    },
    {
      icon: CheckCircle,
      title: 'Hoạt động',
      description: 'Hiện đang hoạt động bình thường',
    },
  ]

  return (
    <Section id="about" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/5 to-transparent" />
      
      <Container className="relative z-10">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-4 gradient-text">Giới Thiệu Công Ty</h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Tuệ Tín Group - Doanh nghiệp thương mại và phân phối đa ngành hàng
            </p>
          </div>
        </FadeIn>

        {/* Main content grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left side - Image/Illustration */}
          <FadeIn direction="left">
            <div className="relative">
              <div className="glass rounded-2xl p-8 overflow-hidden h-96">
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="w-full h-full bg-gradient-to-br from-primary-500/20 to-secondary-500/20
                             flex items-center justify-center rounded-lg"
                >
                  <div className="text-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      className="inline-block mb-4"
                    >
                      <div className="w-40 h-40 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500
                                    flex items-center justify-center shadow-glow-primary overflow-hidden">
                        <img src="/images/logo2.png" alt="TTG Logo" className="w-40 h-40 object-contain" width="160" height="160" />
                      </div>
                    </motion.div>
                    <p className="text-muted">Thương mại - Phân phối - Logistics</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </FadeIn>

          {/* Right side - Text content */}
          <FadeIn direction="right">
            <div className="space-y-6">
              <p className="text-lg text-slate-300 leading-relaxed">
                Công ty Cổ phần Tuệ Tín Group (TTG) là doanh nghiệp hoạt động trong lĩnh vực bán buôn 
                và bán lẻ đa ngành hàng, tập trung mạnh vào mô hình kinh doanh online, thương mại 
                điện tử và phân phối đa kênh trên toàn quốc.
              </p>
              
              <p className="text-lg text-slate-300 leading-relaxed">
                Với định hướng phát triển hiện đại, linh hoạt và bắt kịp xu hướng thị trường, TTG 
                không ngừng mở rộng hệ sinh thái sản phẩm nhằm đáp ứng nhu cầu đa dạng của khách hàng 
                cá nhân, đại lý, cửa hàng và đối tác kinh doanh.
              </p>

              <p className="text-lg text-slate-300 leading-relaxed">
                Công ty hướng tới xây dựng thương hiệu uy tín trong lĩnh vực thương mại, phân phối 
                và xuất nhập khẩu, lấy chất lượng sản phẩm, trải nghiệm khách hàng và hiệu quả 
                hợp tác làm nền tảng phát triển bền vững.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Company info cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="glass p-6 rounded-xl hover:bg-white/10 transition-all duration-300
                               hover:shadow-glow hover:scale-105">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500
                                flex items-center justify-center mb-4 shadow-glow-primary">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="heading-md text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
