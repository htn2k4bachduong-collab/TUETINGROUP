'use client'

import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import StatsSection from './components/StatsSection'
import VisionMissionValuesSection from './components/VisionMissionValuesSection'
import TimelineSection from './components/TimelineSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import ScrollToTop from './components/ScrollToTop'

export default function Home() {
  return (
    <main className="overflow-hidden bg-slate-950">
      <LoadingScreen />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <StatsSection />
      <VisionMissionValuesSection />
      <TimelineSection />
      <ContactSection />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
