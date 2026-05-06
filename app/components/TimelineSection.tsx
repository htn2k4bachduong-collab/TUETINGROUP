'use client'

import { motion } from 'framer-motion'
import Container from './Container'
import Section from './Section'
import FadeIn from './FadeIn'
import { CheckCircle } from 'lucide-react'

export default function TimelineSection() {
  const timelineEvents = [
    {
      date: '25/09/2024',
      title: 'Thành Lập Công Ty',
      description: 'Ngày bắt đầu hoạt động chính thức của Tuệ Tín Group Joint Stock Company',
      status: 'completed',
    },
    {
      date: '2024 - Q4',
      title: 'Phát Triển Nền Tảng Online',
      description: 'Xây dựng hệ thống bán hàng trực tuyến, chuẩn bị bước vào các sàn thương mại điện tử lớn',
      status: 'in-progress',
    },
    {
      date: '2025',
      title: 'Mở Rộng Mạng Lưới Phân Phối',
      description: 'Phát triển hệ thống phân phối toàn quốc, kết nối với các đối tác chiến lược',
      status: 'upcoming',
    },
    {
      date: '2025 - 2026',
      title: 'Xây Dựng Hệ Sinh Thái Sản Phẩm',
      description: 'Mở rộng danh mục sản phẩm, phát triển các dịch vụ hỗ trợ kinh doanh',
      status: 'upcoming',
    },
    {
      date: '2026+',
      title: 'Phát Triển Quốc Tế',
      description: 'Mở rộng hoạt động xuất nhập khẩu, tiếp cận thị trường quốc tế',
      status: 'upcoming',
    },
  ]

  return (
    <Section id="timeline" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/5 to-transparent" />
      
      <Container className="relative z-10">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-4 gradient-text">Quá Trình Phát Triển</h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Hành trình xây dựng hệ sinh thái thương mại đa lĩnh vực
            </p>
          </div>
        </FadeIn>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {timelineEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="mb-12 relative"
            >
              {/* Timeline line */}
              {index !== timelineEvents.length - 1 && (
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: '80px' }}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                  className="absolute left-1/2 top-20 w-1 bg-gradient-to-b from-primary-500 to-accent-500
                           transform -translate-x-1/2"
                />
              )}

              <div className="flex items-start gap-8">
                {/* Timeline dot */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`w-12 h-12 rounded-full flex items-center justify-center relative z-10
                              ${event.status === 'completed' 
                                ? 'bg-gradient-to-r from-green-500 to-secondary-500' 
                                : event.status === 'in-progress'
                                ? 'bg-gradient-to-r from-accent-500 to-primary-500'
                                : 'bg-slate-700'
                              } shadow-lg`}
                  >
                    {event.status === 'completed' ? (
                      <CheckCircle className="w-6 h-6 text-white" />
                    ) : event.status === 'in-progress' ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      >
                        <div className="w-6 h-6 rounded-full border-2 border-white border-t-transparent" />
                      </motion.div>
                    ) : (
                      <div className="w-3 h-3 rounded-full bg-slate-400" />
                    )}
                  </motion.div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-1">
                  <div className="glass p-8 rounded-xl hover:bg-white/10 transition-all duration-300
                               hover:scale-105 hover:shadow-glow">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <h3 className="heading-md text-xl font-bold">{event.title}</h3>
                      <span className={`text-sm font-semibold whitespace-nowrap
                                    ${event.status === 'completed' 
                                      ? 'text-green-400' 
                                      : event.status === 'in-progress'
                                      ? 'text-accent-400'
                                      : 'text-muted'
                                    }`}>
                        {event.date}
                      </span>
                    </div>
                    <p className="text-muted leading-relaxed">{event.description}</p>
                    
                    {/* Status badge */}
                    {event.status !== 'upcoming' && (
                      <div className="mt-4 flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full
                                      ${event.status === 'completed' 
                                        ? 'bg-green-500' 
                                        : 'bg-accent-500'
                                      }`} />
                        <span className={`text-xs font-semibold
                                      ${event.status === 'completed' 
                                        ? 'text-green-400' 
                                        : 'text-accent-400'
                                      }`}>
                          {event.status === 'completed' ? 'Hoàn thành' : 'Đang thực hiện'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Future direction */}
        <FadeIn delay={0.5}>
          <div className="mt-20 glass p-10 rounded-2xl border-2 border-accent-500/20 text-center">
            <h3 className="heading-md text-2xl mb-4">Định Hướng Phát Triển</h3>
            <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto">
              Tuệ Tín Group tập trung phát triển mạnh hệ thống bán hàng online, thương mại điện tử 
              và phân phối đa nền tảng. Trong tương lai, công ty hướng tới xây dựng hệ sinh thái 
              thương mại đa lĩnh vực, kết hợp giữa bán lẻ hiện đại, logistics, xuất nhập khẩu 
              và các dịch vụ hỗ trợ kinh doanh nhằm nâng cao năng lực cạnh tranh và vị thế thương hiệu.
            </p>
          </div>
        </FadeIn>
      </Container>
    </Section>
  )
}
