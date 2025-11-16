'use client';

import { useState } from 'react'
import Link from 'next/link'

interface NavigationProps {
  language: 'en' | 'th'
  setLanguage: (lang: 'en' | 'th') => void
  onBooking?: () => void
}

const Navigation = ({ language, setLanguage, onBooking }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false)

  const content = {
    en: {
      home: 'Home',
      menu: 'Menu',
      about: 'About',
      cuisine: 'Cuisine',
      gallery: 'Gallery',
      events: 'Events',
      contact: 'Contact',
      reserve: 'Reserve Table',
    },
    th: {
      home: 'หน้าแรก',
      menu: 'เมนู',
      about: 'เกี่ยวกับ',
      cuisine: 'ประเภทอาหาร',
      gallery: 'แกลเลอรี่',
      events: 'กิจกรรม',
      contact: 'ติดต่อ',
      reserve: 'จองโต๊ะ',
    }
  }

  const t = content[language]

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-md border-b border-border z-40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="#" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">S</span>
            </div>
            <span className="font-bold text-xl hidden sm:inline text-foreground">Siam Fusion</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#menu" className="text-foreground hover:text-primary transition-colors">{t.menu}</a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors">{t.about}</a>
            <a href="#cuisine" className="text-foreground hover:text-primary transition-colors">{t.cuisine}</a>
            <a href="#gallery" className="text-foreground hover:text-primary transition-colors">{t.gallery}</a>
            <a href="#events" className="text-foreground hover:text-primary transition-colors">{t.events}</a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">{t.contact}</a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'th' : 'en')}
              className="px-3 py-2 rounded-lg border border-border hover:bg-muted text-foreground transition-colors text-sm"
            >
              {language === 'en' ? 'ไทย' : 'EN'}
            </button>

            {/* Reserve Button */}
            <button
              onClick={onBooking}
              className="hidden sm:inline px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
            >
              {t.reserve}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-border pt-4">
            <a href="#menu" className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg">{t.menu}</a>
            <a href="#about" className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg">{t.about}</a>
            <a href="#cuisine" className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg">{t.cuisine}</a>
            <a href="#gallery" className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg">{t.gallery}</a>
            <a href="#events" className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg">{t.events}</a>
            <a href="#contact" className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg">{t.contact}</a>
            <button
              onClick={onBooking}
              className="w-full mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
            >
              {t.reserve}
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation
