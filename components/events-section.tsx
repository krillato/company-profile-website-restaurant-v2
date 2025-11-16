'use client';

interface EventsSectionProps {
  language: 'en' | 'th'
}

const EventsSection = ({ language }: EventsSectionProps) => {
  const events = [
    {
      id: 1,
      titleEn: 'Weekly Chef\'s Table',
      titleTh: 'โต๊ะเชฟรายสัปดาห์',
      descriptionEn: 'An exclusive culinary experience with our head chef',
      descriptionTh: 'ประสบการณ์ด้านการปรุงอาหารที่พิเศษกับเชฟหลัก',
      dateEn: 'Every Friday',
      dateTh: 'ทุกวันศุกร์',
      time: '19:00 - 23:00',
      price: '2,500 THB',
      image: 'exclusive-chefs-table-dinner-intimate'
    },
    {
      id: 2,
      titleEn: 'Thai Cooking Class',
      titleTh: 'ชั้นเรียนปรุงอาหารไทย',
      descriptionEn: 'Learn to cook authentic Thai dishes from our chefs',
      descriptionTh: 'เรียนรู้การปรุงอาหารไทยแท้จากเชฟของเรา',
      dateEn: 'Saturdays',
      dateTh: 'วันเสาร์',
      time: '14:00 - 17:00',
      price: '1,800 THB',
      image: 'thai-cooking-class-kitchen-learning'
    },
    {
      id: 3,
      titleEn: 'Wine Pairing Evening',
      titleTh: 'ตอนเย็นจับคู่ไวน์',
      descriptionEn: 'Curated wine selections paired with our signature dishes',
      descriptionTh: 'ไวน์ที่เลือกสรรจับคู่กับจานอาหารลายเซ็นต์ของเรา',
      dateEn: 'Last Wednesday',
      dateTh: 'วันพุธสุดท้าย',
      time: '18:30 - 21:30',
      price: '2,200 THB',
      image: 'wine-pairing-event-elegant-dinner'
    },
  ]

  const content = {
    en: {
      title: 'Special Events',
      description: 'Join us for exclusive culinary experiences and celebrations',
      bookNow: 'Book Now',
    },
    th: {
      title: 'กิจกรรมพิเศษ',
      description: 'เข้าร่วมกับเราสำหรับประสบการณ์ด้านการปรุงอาหารที่พิเศษและการเฉลิมฉลอง',
      bookNow: 'จองเดี๋ยวนี้',
    }
  }

  const t = content[language]

  return (
    <section id="events" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">{t.title}</h2>
          <p className="text-lg text-muted-foreground">{t.description}</p>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event.id} className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-primary/10 overflow-hidden">
                <img
                  src="/luxury-thai-restaurant-interior-elegant.jpg"
                  alt={language === 'en' ? event.titleEn : event.titleTh}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {language === 'en' ? event.titleEn : event.titleTh}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {language === 'en' ? event.descriptionEn : event.descriptionTh}
                </p>
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{language === 'en' ? event.dateEn : event.dateTh}</span>
                    <span className="font-semibold text-foreground">{event.time}</span>
                  </div>
                  <div className="text-primary font-bold">{event.price}</div>
                </div>
                <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium">
                  {t.bookNow}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EventsSection
