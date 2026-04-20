import React, { useState } from 'react'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Stats from './components/Stats'
import HowItWorks from './components/HowItWorks'
import Sponsors from './components/Sponsors'
import Footer from './components/Footer'
import DemoModal from './components/DemoModal'

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false)
  const [demoTab, setDemoTab] = useState('remittance')

  const openDemo = (key = 'remittance') => {
    setDemoTab(key)
    setDemoOpen(true)
  }

  return (
    <div className="relative min-h-screen bg-blomr-bg text-white grain overflow-hidden">
      <Background />
      <div className="relative z-10">
        <Navbar onOpenDemo={openDemo} />
        <main>
          <Hero onOpenDemo={openDemo} />
          <Stats />
          <Features onOpenDemo={openDemo} />
          <HowItWorks />
          <Sponsors />
        </main>
        <Footer />
      </div>
      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} initialTab={demoTab} />
    </div>
  )
}
