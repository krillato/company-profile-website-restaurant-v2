'use client';

interface FooterProps {
  language: 'en' | 'th'
}

const Footer = ({ language }: FooterProps) => {
  const content = {
    en: {
      company: 'Company',
      about: 'About Us',
      careers: 'Careers',
      press: 'Press',
      legal: 'Legal',
      privacy: 'Privacy',
      terms: 'Terms',
      follow: 'Follow Us',
      rights: '© 2025 Siam Fusion. All rights reserved.',
    },
    th: {
      company: 'บริษัท',
      about: 'เกี่ยวกับเรา',
      careers: 'ที่ทำงาน',
      press: 'สื่อมวลชน',
      legal: 'กฎหมาย',
      privacy: 'ความเป็นส่วนตัว',
      terms: 'เงื่อนไข',
      follow: 'ติดตามเรา',
      rights: '© 2025 สยามฟิวชั่น สงวนลิขสิทธิ์',
    }
  }

  const t = content[language]

  return (
    <footer className="bg-background border-t border-border py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mb-4">
              <span className="text-primary-foreground font-bold">S</span>
            </div>
            <p className="text-muted-foreground">{language === 'en' ? 'Experience authentic Thai fusion cuisine.' : 'ประสบการณ์อาหารไทยฟิวชั่นแท้'}</p>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-foreground mb-4">{t.company}</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">{t.about}</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">{t.careers}</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">{t.press}</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-foreground mb-4">{t.legal}</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">{t.privacy}</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">{t.terms}</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold text-foreground mb-4">{t.follow}</h3>
            <div className="flex space-x-4">
              {['f', 'in', 'ig', 'x'].map((icon) => (
                <a key={icon} href="#" className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                  {icon === 'f' && '📘'}
                  {icon === 'in' && '💼'}
                  {icon === 'ig' && '📷'}
                  {icon === 'x' && '𝕏'}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 text-center text-muted-foreground">
          <p>{t.rights}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
