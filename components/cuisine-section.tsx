'use client';

interface CuisineSectionProps {
  language: 'en' | 'th'
}

const CuisineSection = ({ language }: CuisineSectionProps) => {
  const content = {
    en: {
      title: 'Thai Culinary Heritage',
      description: 'Thai cuisine is renowned for its perfect balance of four fundamental tastes',
      tastes: [
        {
          name: 'Spicy',
          description: 'Heat from fresh chilies and spices that awakens the palate',
          emoji: '🌶️'
        },
        {
          name: 'Sour',
          description: 'Brightness from lime juice and tamarind',
          emoji: '🍋'
        },
        {
          name: 'Sweet',
          description: 'Subtle sweetness from palm sugar and coconut',
          emoji: '🥥'
        },
        {
          name: 'Salty',
          description: 'Umami depth from fish sauce and fermented pastes',
          emoji: '✨'
        },
      ]
    },
    th: {
      title: 'มรดกด้านการปรุงอาหารไทย',
      description: 'อาหารไทยเป็นที่รู้จักในการสมดุลที่สมบูรณ์แบบของรสชาติพื้นฐาน 4 ประการ',
      tastes: [
        {
          name: 'เผ็ด',
          description: 'ความร้อนจากพริกสดและเครื่องเทศที่ทำให้ลิ้นตื่นตัว',
          emoji: '🌶️'
        },
        {
          name: 'เปรี้ยว',
          description: 'ความสดใสจากน้ำมะนาวและมะขาม',
          emoji: '🍋'
        },
        {
          name: 'หวาน',
          description: 'ความหวานเล็กน้อยจากน้ำตาลปาล์มและมะพร้าว',
          emoji: '🥥'
        },
        {
          name: 'เค็ม',
          description: 'ความลึกของอูมามิจากน้ำปลาและเพสต์หมักล้ำ',
          emoji: '✨'
        },
      ]
    }
  }

  const t = content[language]

  return (
    <section id="cuisine" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">{t.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.description}</p>
        </div>

        {/* Four Tastes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {t.tastes.map((taste, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-8 text-center hover:shadow-lg transition-all transform hover:scale-105"
            >
              <div className="text-5xl mb-4">{taste.emoji}</div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{taste.name}</h3>
              <p className="text-muted-foreground">{taste.description}</p>
            </div>
          ))}
        </div>

        {/* Horizontal Divider */}
        <div className="h-px bg-border my-12"></div>

        {/* Cooking Techniques */}
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
            {language === 'en' ? 'Traditional Cooking Techniques' : 'เทคนิคการปรุงอาหารแบบดั้งเดิม'}
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-bold text-primary mb-2">
                {language === 'en' ? 'Stir-Frying' : 'ผัด'}
              </h4>
              <p className="text-muted-foreground text-sm">
                {language === 'en'
                  ? 'High-heat wok cooking for maximum flavor and texture retention'
                  : 'การปรุงอาหารด้วยมือในเตาท้องที่ได้อุณหภูมิสูงเพื่อให้รสชาติและเนื้อสัมผัสสูงสุด'}
              </p>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-2">
                {language === 'en' ? 'Curry-Based' : 'แกง'}
              </h4>
              <p className="text-muted-foreground text-sm">
                {language === 'en'
                  ? 'Slow-simmered aromatic pastes creating rich, complex flavors'
                  : 'การนั่มน้อยโดยใช้เพสต์หอมหลากหลายสร้างรสชาติที่อุดมและซับซ้อน'}
              </p>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-2">
                {language === 'en' ? 'Steaming' : 'นึ่ง'}
              </h4>
              <p className="text-muted-foreground text-sm">
                {language === 'en'
                  ? 'Gentle cooking method preserving delicate flavors and textures'
                  : 'วิธีปรุงอาหารที่อ่อนนุ่มซึ่งรักษารสชาติและเนื้อสัมผัสที่ละเอียด'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CuisineSection
