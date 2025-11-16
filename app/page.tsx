'use client';

import { useState } from 'react'
import Navigation from '@/components/navigation'
import HeroSection from '@/components/hero-section'
import MenuSection from '@/components/menu-section'
import AboutSection from '@/components/about-section'
import CuisineSection from '@/components/cuisine-section'
import GallerySection from '@/components/gallery-section'
import EventsSection from '@/components/events-section'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'
import BookingModal from '@/components/booking-modal'

export default function Page() {
  const [language, setLanguage] = useState<'en' | 'th'>('en')
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  return (
    <main className="overflow-hidden">
      <Navigation language={language} setLanguage={setLanguage} onBooking={() => setIsBookingOpen(true)} />
      <HeroSection language={language} onBooking={() => setIsBookingOpen(true)} />
      <MenuSection language={language} />
      <AboutSection language={language} />
      <CuisineSection language={language} />
      <GallerySection language={language} />
      <EventsSection language={language} />
      <ContactSection language={language} />
      <Footer language={language} />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} language={language} />
    </main>
  )
}
