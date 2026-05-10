'use client'
import Navbar from '@/components/Navbar'
import Hero from '@/components/sections/Hero'
import Ticker from '@/components/sections/Ticker'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import SolarShowcase from '@/components/sections/SolarShowcase'
import StatsBand from '@/components/sections/StatsBand'
import SecuritySection from '@/components/sections/SecuritySection'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Ticker />
      <About />
      <div className="glow-line" />
      <Services />
      <div className="glow-line" />
      <SolarShowcase />
      <StatsBand />
      <SecuritySection />
      <div className="glow-line" />
      <WhyChooseUs />
      <div className="glow-line" />
      <Contact />
      <Footer />
    </main>
  )
}
