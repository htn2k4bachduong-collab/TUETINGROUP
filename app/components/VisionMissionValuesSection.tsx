'use client'

import { motion } from 'framer-motion'
import Container from './Container'
import Section from './Section'
import FadeIn from './FadeIn'
import { 
  Target, Heart, Zap, Users, TrendingUp, Shield
} from 'lucide-react'

export default function VisionMissionValuesSection() {
  const missions = [
    {
      icon: Heart,
      title: 'Mang đến những sản phẩm chất lượng',
      description: 'Với giá trị sử dụng thực tế cao và đáp ứng nhu cầu đa dạng',
    },
    {
      icon: Users,
      title: 'Kết nối sản phẩm phù hợp',
      description: 'Với nhu cầu thị trường hiện đại qua các kênh phân phối đa dạng',
    },
    {
      icon: TrendingUp,
      title: 'Đồng hành cùng đối tác',
      description: 'Trong quá trình phát triển kinh doanh bền vững và lâu dài',
    },
    {
      icon: Zap,
      title: 'Xây dựng môi trường kinh doanh',
      description: 'Chuyên nghiệp, linh hoạt và đổi mới liên tục',
    },
  ]

  const values = [
    {
      icon: Shield,
      title: 'Uy Tín',
      description: 'Cam kết minh bạch và giữ vững chữ tín trong mọi hoạt động kinh doanh',
      color: 'from-primary-500 to-primary-600',
    },
    {
      icon: Zap,
      title: 'Chất Lượng',
      description: 'Đặt chất lượng sản phẩm và trải nghiệm khách hàng lên hàng đầu',
      color: 'from-secondary-500 to-secondary-600',
    },
    {
      icon: TrendingUp,
      title: 'Đổi Mới',
      description: 'Không ngừng cập nhật xu hướng và cải tiến mô hình vận hành',
      color: 'from-accent-500 to-accent-600',
    },
    {
      icon: Users,
      title: 'Đồng Hành',
      description: 'Phát triển bền vững cùng khách hàng, đối tác và cộng đồng',
      color: 'from-primary-400 to-secondary-400',
    },
    {
      icon: Target,
      title: 'Hiệu Quả',
      description: 'Tối ưu vận hành nhằm mang lại giá trị lâu dài và thực tiễn',
      color: 'from-secondary-400 to-accent-400',
    },
  ]

  return (
    <Section id="vision" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-500/5 to-transparent" />
      
      <Container className="relative z-10">
        {/* Vision */}
        <div className="mb-24">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="heading-lg mb-4 gradient-text">Tầm Nhìn & Sứ Mệnh</h2>
              <p className="text-xl text-muted max-w-2xl mx-auto">
                Định hướng và mục tiêu phát triển bền vững
              </p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="glass p-10 rounded-2xl border-2 border-primary-500/20 hover:border-primary-500/50
                           transition-all duration-300 hover:bg-primary-500/5">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-20 w-20 rounded-lg
                               bg-gradient-to-br from-primary-500 to-primary-600 shadow-glow-primary">
                    <Target className="h-10 w-10 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="heading-md text-2xl mb-4 text-primary-400">Tầm Nhìn</h3>
                  <p className="text-lg text-slate-300 leading-relaxed">
                    Trở thành doanh nghiệp thương mại và phân phối đa ngành hàng uy tín tại Việt Nam, 
                    tiên phong trong mô hình kinh doanh online hiện đại và phát triển hệ sinh thái 
                    sản phẩm phục vụ đời sống tiêu dùng.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Missions */}
        <div className="mb-24">
          <FadeIn>
            <h3 className="heading-md text-2xl mb-12 text-center">Sứ Mệnh</h3>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">
            {missions.map((mission, index) => {
              const Icon = mission.icon
              return (
                <FadeIn key={index} delay={index * 0.1}>
                  <div className="glass p-8 rounded-xl hover:bg-white/10 transition-all duration-300
                                hover:scale-105 hover:shadow-glow group">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-14 w-14 rounded-lg
                                     bg-gradient-to-br from-accent-500 to-primary-500
                                     group-hover:shadow-glow-primary transition-all">
                          <Icon className="h-7 w-7 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-100 mb-2 group-hover:text-accent-400
                                     transition-colors">
                          {mission.title}
                        </h4>
                        <p className="text-muted text-sm leading-relaxed">{mission.description}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>

        {/* Core Values */}
        <div>
          <FadeIn>
            <h3 className="heading-md text-2xl mb-12 text-center">Giá Trị Cốt Lõi</h3>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  <div className="glass p-6 rounded-xl h-full flex flex-col
                               hover:bg-white/10 transition-all duration-300 hover:scale-105
                               hover:shadow-glow cursor-pointer">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${value.color}
                                  flex items-center justify-center mb-4 shadow-glow-primary
                                  group-hover:shadow-glow transition-all`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Title */}
                    <h4 className="heading-md text-xl mb-3 group-hover:text-accent-400 transition-colors">
                      {value.title}
                    </h4>

                    {/* Description */}
                    <p className="text-muted text-sm leading-relaxed flex-1">
                      {value.description}
                    </p>
                  </div>

                  {/* Accent corner */}
                  <motion.div
                    className="absolute -top-1 -right-1 w-16 h-16 bg-gradient-to-br from-accent-500/20 to-transparent
                              rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-xl"
                  />
                </motion.div>
              )
            })}
          </div>
        </div>
      </Container>
    </Section>
  )
}
