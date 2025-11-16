'use client';

import { useState } from 'react'

interface ContactSectionProps {
  language: 'en' | 'th'
}

const ContactSection = ({ language }: ContactSectionProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const content = {
    en: {
      title: 'Get In Touch',
      description: 'Have a question? We\'d love to hear from you. Send us a message.',
      form: {
        name: 'Your Name',
        email: 'Your Email',
        phone: 'Your Phone',
        message: 'Message',
        submit: 'Send Message',
      },
      contact: {
        address: 'Address',
        addressValue: '123 Sukhumvit Road, Bangkok 10110, Thailand',
        phone: 'Phone',
        phoneValue: '+66 (0)2 123 4567',
        email: 'Email',
        emailValue: 'hello@siamfusion.com',
        hours: 'Hours',
        hoursValue: 'Mon-Thu: 11:00 - 22:00\nFri-Sat: 11:00 - 23:00\nSun: 11:00 - 21:00',
      }
    },
    th: {
      title: 'ติดต่อเรา',
      description: 'มีคำถามหรือไม่? เราต้องการได้ยินจากคุณ ส่งข้อความถึงเรา',
      form: {
        name: 'ชื่อของคุณ',
        email: 'อีเมลของคุณ',
        phone: 'เบอร์โทรศัพท์ของคุณ',
        message: 'ข้อความ',
        submit: 'ส่งข้อความ',
      },
      contact: {
        address: 'ที่อยู่',
        addressValue: '123 ถนนสุขุมวิท กรุงเทพ 10110 ประเทศไทย',
        phone: 'โทรศัพท์',
        phoneValue: '+66 (0)2 123 4567',
        email: 'อีเมล',
        emailValue: 'hello@siamfusion.com',
        hours: 'เวลาทำการ',
        hoursValue: 'จันทร์-พฤหัสบดี: 11:00 - 22:00\nศุกร์-เสาร์: 11:00 - 23:00\nอาทิตย์: 11:00 - 21:00',
      }
    }
  }

  const t = content[language]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">{t.title}</h2>
          <p className="text-lg text-muted-foreground">{t.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder={t.form.name}
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="email"
                name="email"
                placeholder={t.form.email}
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="tel"
                name="phone"
                placeholder={t.form.phone}
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <textarea
                name="message"
                placeholder={t.form.message}
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              ></textarea>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-semibold"
              >
                {t.form.submit}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="font-bold text-primary text-lg mb-2">{t.contact.address}</h3>
              <p className="text-foreground">{t.contact.addressValue}</p>
            </div>
            <div>
              <h3 className="font-bold text-primary text-lg mb-2">{t.contact.phone}</h3>
              <p className="text-foreground">{t.contact.phoneValue}</p>
            </div>
            <div>
              <h3 className="font-bold text-primary text-lg mb-2">{t.contact.email}</h3>
              <p className="text-foreground">{t.contact.emailValue}</p>
            </div>
            <div>
              <h3 className="font-bold text-primary text-lg mb-2">{t.contact.hours}</h3>
              <p className="text-foreground whitespace-pre-line">{t.contact.hoursValue}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
