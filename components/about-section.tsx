'use client';

interface AboutSectionProps {
  language: 'en' | 'th'
}

const AboutSection = ({ language }: AboutSectionProps) => {
  const content = {
    en: {
      title: 'About Siam Fusion',
      description: 'Established in 2018, Siam Fusion represents the pinnacle of modern Thai dining. Our executive chef, trained in Bangkok and Paris, brings together the best of both worlds—traditional Thai flavors elevated with contemporary techniques.',
      mission: 'Our Mission',
      missionText: 'To celebrate the rich culinary heritage of Thailand while embracing innovative cooking methods, creating memorable experiences for every guest.',
      values: [
        {
          title: 'Authenticity',
          description: 'We source traditional ingredients directly from Thailand to ensure genuine flavor.',
        },
        {
          title: 'Excellence',
          description: 'Every dish is crafted with meticulous attention to detail and quality.',
        },
        {
          title: 'Hospitality',
          description: 'We believe in creating warm, welcoming experiences for all our guests.',
        },
      ],
    },
    th: {
      title: 'เกี่ยวกับสยามฟิวชั่น',
      description: 'สถาปนาตั้งแต่ปี 2561 สยามฟิวชั่นแสดงถึงจุดสูงสุดของการรับประทานอาหารไทยสมัยใหม่ เชฟบัญชาการของเราซึ่งผ่านการฝึกอบรมในกรุงเทพและปารีส นำเสนอสิ่งที่ดีที่สุดของทั้งสองโลก',
      mission: 'พันธกิจของเรา',
      missionText: 'เพื่อเฉลิมฉลองมรดกด้านการปรุงอาหารที่อุดมสมบูรณ์ของประเทศไทยพร้อมกับการยอมรับวิธีการปรุงอาหารที่เป็นนวัตกรรม',
      values: [
        {
          title: 'ความเป็นของแท้',
          description: 'เราจัดหาส่วนประกอบแบบดั้งเดิมโดยตรงจากไทยเพื่อให้แน่ใจว่ารสชาติที่แท้จริง',
        },
        {
          title: 'ความเป็นเลิศ',
          description: 'จานอาหารทุกจานได้รับการจัดเตรียมด้วยความใส่ใจต่ออุปรณ์และคุณภาพ',
        },
        {
          title: 'การต้อนรับ',
          description: 'เราเชื่อในการสร้างประสบการณ์ที่อบอุ่นและอรุณสวรรค์สำหรับผู้เยี่ยมชมทั้งหมด',
        },
      ],
    }
  }

  const t = content[language]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Column - Image */}
          <div className="rounded-2xl overflow-hidden h-96">
            <img
              src="/luxury-thai-restaurant-interior-elegant.jpg"
              alt="Restaurant interior"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Column - Text */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">{t.title}</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              {t.description}
            </p>
            <div className="bg-primary/10 border-l-4 border-primary p-6 rounded">
              <h3 className="font-bold text-primary mb-2 text-lg">{t.mission}</h3>
              <p className="text-foreground">{t.missionText}</p>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {t.values.map((value, index) => (
            <div key={index} className="bg-background rounded-lg p-8 border border-border hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
