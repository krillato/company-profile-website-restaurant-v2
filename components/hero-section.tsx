'use client';

import { useEffect, useState } from 'react'

interface HeroSectionProps {
  language: 'en' | 'th'
  onBooking?: () => void
}

const HeroSection = ({ language, onBooking }: HeroSectionProps) => {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const content = {
    en: {
      title: 'Experience Thai Fusion',
      subtitle: 'Where tradition meets contemporary elegance',
      cta: 'Explore Menu',
    },
    th: {
      title: 'ประสบการณ์ไทยฟิวชั่น',
      subtitle: 'ที่ที่ประเพณีพบปะกับความหรูหรา',
      cta: 'สำรวจเมนู',
    }
  }

  const t = content[language]

  return (
    <section className="relative h-screen w-full overflow-hidden pt-16 flex items-center justify-center bg-gradient-to-b from-primary/10 to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground text-balance leading-tight">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-muted-foreground mb-8 text-balance">
            {t.subtitle}
          </p>
          <button
            onClick={onBooking}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-all transform hover:scale-105 font-semibold text-lg"
          >
            {t.cta}
          </button>
        </div>

        {/* Decorative Hero Image */}
        <div className={`mt-16 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="w-full h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl overflow-hidden relative">
            <img
              src="/thai-fusion-elegant-restaurant-dishes.jpg"
              alt="Thai fusion cuisine"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
