import { useState } from 'react'
import { CtaBanner } from './components/CtaBanner'
import { Faq } from './components/Faq'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowToOrder } from './components/HowToOrder'
import { Packages } from './components/Packages'
import { Services } from './components/Services'
import { Testimonials } from './components/Testimonials'
import { WhyUs } from './components/WhyUs'
import type { PackageFilters, PackageType } from './data/content'

const initialFilters: PackageFilters = {
  type: 'all',
  destination: 'all',
  duration: 'all',
}

function App() {
  const [filters, setFilters] = useState<PackageFilters>(initialFilters)
  const [activeType, setActiveType] = useState<PackageType | 'all'>('all')

  const applyFilters = (nextFilters: PackageFilters) => {
    setFilters(nextFilters)
    setActiveType(nextFilters.type)
  }

  return (
    <>
      <Header />
      <main>
        <Hero onSearch={applyFilters} />
        <Services />
        <Packages
          filters={filters}
          activeType={activeType}
          onTypeChange={setActiveType}
        />
        <WhyUs />
        <HowToOrder />
        <Testimonials />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

export default App
