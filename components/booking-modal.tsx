'use client';

import { useState } from 'react'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  language: 'en' | 'th'
}

const BookingModal = ({ isOpen, onClose, language }: BookingModalProps) => {
  const content = {
    en: {
      title: 'Book a Table',
      description: 'Contact us to reserve your table',
      phone: 'Phone',
      phoneNumber: '+66 (0)2 123 4567',
      email: 'Email',
      emailAddress: 'hello@siamfusion.com',
      address: 'Address',
      addressValue: '123 Sukhumvit Road, Bangkok 10110, Thailand',
      hours: 'Hours of Operation',
      hoursValue: 'Mon-Thu: 11:00 AM - 10:00 PM\nFri-Sat: 11:00 AM - 11:00 PM\nSun: 11:00 AM - 9:00 PM',
      callNow: 'Call Now',
      emailNow: 'Email Now',
      close: 'Close',
    },
    th: {
      title: 'จองโต๊ะ',
      description: 'ติดต่อเราเพื่อจองโต๊ะของคุณ',
      phone: 'เบอร์โทรศัพท์',
      phoneNumber: '+66 (0)2 123 4567',
      email: 'อีเมล',
      emailAddress: 'hello@siamfusion.com',
      address: 'ที่อยู่',
      addressValue: '123 ถนนสุขุมวิท กรุงเทพ 10110 ประเทศไทย',
      hours: 'เวลาทำการ',
      hoursValue: 'จันทร์-พฤหัสบดี: 11:00 - 22:00\nศุกร์-เสาร์: 11:00 - 23:00\nอาทิตย์: 11:00 - 21:00',
      callNow: 'โทรตอนนี้',
      emailNow: 'ส่งอีเมลตอนนี้',
      close: 'ปิด',
    }
  }

  const t = content[language]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-2xl max-w-md w-full animate-in zoom-in">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-border">
          <h2 className="text-2xl font-bold text-foreground">{t.title}</h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <p className="text-muted-foreground">{t.description}</p>

          {/* Phone */}
          <div>
            <h3 className="font-bold text-primary mb-2">{t.phone}</h3>
            <p className="text-foreground mb-3">{t.phoneNumber}</p>
            <a
              href={`tel:+66212344567`}
              className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-semibold text-center block"
            >
              {t.callNow}
            </a>
          </div>

          {/* Email */}
          <div>
            <h3 className="font-bold text-primary mb-2">{t.email}</h3>
            <p className="text-foreground mb-3">{t.emailAddress}</p>
            <a
              href="mailto:hello@siamfusion.com"
              className="w-full px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity font-semibold text-center block"
            >
              {t.emailNow}
            </a>
          </div>

          {/* Address */}
          <div>
            <h3 className="font-bold text-primary mb-1">{t.address}</h3>
            <p className="text-muted-foreground text-sm">{t.addressValue}</p>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bold text-primary mb-2">{t.hours}</h3>
            <p className="text-muted-foreground text-sm whitespace-pre-line">{t.hoursValue}</p>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors font-semibold"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookingModal
