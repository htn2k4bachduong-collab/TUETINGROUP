'use client'

import { motion } from 'framer-motion'
import Container from './Container'
import Section from './Section'
import FadeIn from './FadeIn'
import { 
  ShoppingCart, Zap, Globe, Truck, Package, TrendingUp,
  Home, Sparkles, Briefcase
} from 'lucide-react'

export default function ServicesSection() {
  const mainServices = [
    {
      icon: ShoppingCart,
      title: 'Bán Buôn & Bán Lẻ',
      description: 'Đa ngành hàng từ gia dụng, điện tử đến thời trang',
    },
    {
      icon: Globe,
      title: 'Thương Mại Điện Tử',
      description: 'Kinh doanh online toàn diện trên các sàn TMĐT lớn',
    },
    {
      icon: Truck,
      title: 'Phân Phối Đa Kênh',
      description: 'Mạng lưới phân phối trên toàn quốc',
    },
    {
      icon: Zap,
      title: 'Logistics & Vận Chuyển',
      description: 'Dịch vụ vận chuyển hàng hóa hiệu quả',
    },
    {
      icon: Package,
      title: 'Xuất Nhập Khẩu',
      description: 'Nhập khẩu và phân phối hàng hóa quốc tế',
    },
    {
      icon: TrendingUp,
      title: 'Tư Vấn Kinh Doanh',
      description: 'Hỗ trợ chiến lược phát triển bền vững',
    },
  ]

  const productCategories = [
    { icon: Home, title: 'Gia Dụng & Decor' },
    { icon: Sparkles, title: 'Mỹ Phẩm & Phụ Kiện' },
    { icon: Zap, title: 'Điện Tử & Thiết Bị' },
    { icon: Package, title: 'Quà Tặng & Mùa Vụ' },
    { icon: Briefcase, title: 'Máy Móc & Phụ Tùng' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <Section id="services" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary-500/5 to-transparent" />
      
      <Container className="relative z-10">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-4 gradient-text">Lĩnh Vực Hoạt Động</h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Giải pháp thương mại toàn diện cho mọi nhu cầu
            </p>
          </div>
        </FadeIn>

        {/* Main services grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          {mainServices.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="glass p-8 rounded-xl h-full transition-all duration-300
                               hover:bg-white/10 hover:scale-105 hover:shadow-glow">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-accent-500 to-primary-500
                                flex items-center justify-center mb-4 group-hover:shadow-glow-primary
                                transition-all duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="heading-md text-xl mb-3 group-hover:text-accent-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Product categories */}
        <FadeIn>
          <div className="mb-16">
            <h3 className="heading-md text-center mb-12 text-slate-200">Nhóm Ngành Hàng Kinh Doanh</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {productCategories.map((category, index) => {
                const Icon = category.icon
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="glass p-6 rounded-lg text-center hover:bg-white/10 
                              transition-all duration-300 cursor-pointer group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-secondary-500 to-accent-500
                                  flex items-center justify-center mx-auto mb-3 group-hover:shadow-glow-secondary
                                  transition-all duration-300">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-sm font-semibold text-slate-200 group-hover:text-secondary-400
                               transition-colors leading-tight">
                      {category.title}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </FadeIn>

        {/* Extended services */}
        <FadeIn>
          <div className="glass p-10 rounded-2xl">
            <h3 className="heading-md text-2xl mb-8">Dịch Vụ & Hoạt Động Mở Rộng</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Logistics & Vận Chuyển', desc: 'Hệ thống vận chuyển toàn quốc hiệu quả' },
                { title: 'Hỗ Trợ Kinh Doanh', desc: 'Tư vấn chiến lược và hỗ trợ phát triển' },
                { title: 'Thiết Kế Chuyên Dụng', desc: 'Dịch vụ thiết kế sản phẩm đa dạng' },
                { title: 'Du Lịch & Lưu Trú', desc: 'Dịch vụ du lịch và cung cấp lưu trú' },
                { title: 'Kinh Doanh BĐS', desc: 'Tư vấn và kinh doanh bất động sản' },
                { title: 'Môi Giới Hàng Hóa', desc: 'Hoạt động đại lý thương mại và môi giới' },
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="border-l-2 border-primary-500 pl-4 py-2 hover:border-accent-500 transition-colors"
                >
                  <h4 className="font-semibold text-slate-100 mb-1">{service.title}</h4>
                  <p className="text-muted text-sm">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>
      </Container>
    </Section>
  )
}
