'use client';

import { useState } from 'react'

interface MenuSectionProps {
  language: 'en' | 'th'
}

interface MenuItem {
  id: string
  nameEn: string
  nameTh: string
  descriptionEn: string
  descriptionTh: string
  price: number
  category: string
  spicy: number
}

const MenuSection = ({ language }: MenuSectionProps) => {
  const [selectedCategory, setSelectedCategory] = useState('appetizers')

  const menuItems: MenuItem[] = [
    // Appetizers
    {
      id: '1',
      nameEn: 'Crispy Spring Rolls',
      nameTh: 'ปอเปี๊ยะทอด',
      descriptionEn: 'Golden fried rolls with shrimp and vegetables',
      descriptionTh: 'ปอเปี๊ยะอบรมทองคำพร้อมกุ้งและผัก',
      price: 140,
      category: 'appetizers',
      spicy: 1
    },
    {
      id: '2',
      nameEn: 'Satay Skewers',
      nameTh: 'สะเต๊ะ',
      descriptionEn: 'Marinated chicken with peanut sauce',
      descriptionTh: 'ไก่เนื้ออ่อนทาน้ำจิ้มถั่ว',
      price: 180,
      category: 'appetizers',
      spicy: 2
    },
    {
      id: '3',
      nameEn: 'Fresh Summer Rolls',
      nameTh: 'แหนมสด',
      descriptionEn: 'Rice paper rolls with herbs and shrimp',
      descriptionTh: 'แหนมกระดาษข้าวพร้อมสมุนไพรและกุ้ง',
      price: 120,
      category: 'appetizers',
      spicy: 0
    },
    {
      id: '4',
      nameEn: 'Mango Crab Cake',
      nameTh: 'แกงกระหรี่ปูมะม่วง',
      descriptionEn: 'Pan-seared crab cakes with mango salsa',
      descriptionTh: 'เค้กปูทอดกึ่งสุกพร้อมซัลซ่ามะม่วง',
      price: 220,
      category: 'appetizers',
      spicy: 1
    },

    // Main Courses
    {
      id: '5',
      nameEn: 'Green Curry Chicken',
      nameTh: 'แกงเขียวหวานไก่',
      descriptionEn: 'Tender chicken in aromatic green curry with Thai basil',
      descriptionTh: 'ไก่เนื้ออ่อนในแกงเขียวหวานกับใบโหระพา',
      price: 280,
      category: 'mains',
      spicy: 3
    },
    {
      id: '6',
      nameEn: 'Massaman Beef',
      nameTh: 'แกงมัสมั่นเนื้อ',
      descriptionEn: 'Rich Muslim-influenced curry with tender beef',
      descriptionTh: 'แกงมัสมั่นที่อุดมไปด้วยเนื้อนุ่ม',
      price: 320,
      category: 'mains',
      spicy: 2
    },
    {
      id: '7',
      nameEn: 'Panang Salmon',
      nameTh: 'แกงพะแนงปลาแซลมอน',
      descriptionEn: 'Premium salmon in creamy Panang curry',
      descriptionTh: 'ปลาแซลมอนพรีเมี่ยมในแกงพะแนง',
      price: 380,
      category: 'mains',
      spicy: 2
    },
    {
      id: '8',
      nameEn: 'Tom Yum Seafood',
      nameTh: 'ต้มยำอุททัยทะเล',
      descriptionEn: 'Spicy and sour soup with shrimp, squid, and fish',
      descriptionTh: 'น้ำซุปเปรี้ยวมีเกี่ยวกับกุ้ง ปลาหมึก และปลา',
      price: 350,
      category: 'mains',
      spicy: 3
    },
    {
      id: '9',
      nameEn: 'Pad Thai Beef',
      nameTh: 'ผัดไทยเนื้อ',
      descriptionEn: 'Stir-fried noodles with tender beef and lime',
      descriptionTh: 'เส้นโครงการผัดพร้อมเนื้อวัวอ่อนและมะนาว',
      price: 260,
      category: 'mains',
      spicy: 1
    },

    // Desserts
    {
      id: '10',
      nameEn: 'Mango Sticky Rice',
      nameTh: 'ข้าวเหนียวมะม่วง',
      descriptionEn: 'Sweet sticky rice with fresh mango and coconut cream',
      descriptionTh: 'ข้าวเหนียวหวานพร้อมมะม่วงสดและครีมมะพร้าว',
      price: 150,
      category: 'desserts',
      spicy: 0
    },
    {
      id: '11',
      nameEn: 'Coconut Panna Cotta',
      nameTh: 'ขนมครีมมะพร้าว',
      descriptionEn: 'Silky Thai coconut custard with tuile cookie',
      descriptionTh: 'ขนมครีมมะพร้าวเรียบนุ่มพร้อมคุกกี้ทูล',
      price: 140,
      category: 'desserts',
      spicy: 0
    },
    {
      id: '12',
      nameEn: 'Thai Tea Cheesecake',
      nameTh: 'เค้กชีสชาไทย',
      descriptionEn: 'Creamy cheesecake with Thai tea flavor',
      descriptionTh: 'เค้กชีสเนื้อเรียบพร้อมรสชาไทย',
      price: 160,
      category: 'desserts',
      spicy: 0
    },
  ]

  const categories = [
    { id: 'appetizers', label: language === 'en' ? 'Appetizers' : 'อาหารเริ่มต้น' },
    { id: 'mains', label: language === 'en' ? 'Main Courses' : 'อาหารหลัก' },
    { id: 'desserts', label: language === 'en' ? 'Desserts' : 'ของหวาน' },
  ]

  const filteredItems = menuItems.filter(item => item.category === selectedCategory)

  const content = {
    en: {
      title: 'Our Menu',
      description: 'Carefully curated dishes showcasing the finest Thai fusion cuisine',
      spicyLabel: 'Spicy Level',
      price: 'THB',
    },
    th: {
      title: 'เมนูของเรา',
      description: 'อาหารที่เลือกสรรอย่างประณีตแสดงให้เห็นอาหารไทยฟิวชั่นที่ดีที่สุด',
      spicyLabel: 'ระดับเผ็ด',
      price: 'บาท',
    }
  }

  const t = content[language]

  return (
    <section id="menu" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">{t.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.description}</p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-all animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <img
                  src={`/thai-.jpg?height=200&width=300&query=thai-${item.category}-${item.nameEn.replace(/\s+/g, '-').toLowerCase()}`}
                  alt={language === 'en' ? item.nameEn : item.nameTh}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-foreground mb-2">
                  {language === 'en' ? item.nameEn : item.nameTh}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {language === 'en' ? item.descriptionEn : item.descriptionTh}
                </p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-primary text-lg">
                    {item.price} {t.price}
                  </span>
                  {item.spicy > 0 && (
                    <span className="text-sm">
                      {Array.from({ length: item.spicy }).map((_, i) => (
                        <span key={i} className="text-orange-500">🌶️</span>
                      ))}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MenuSection
