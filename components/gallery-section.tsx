'use client';

interface GallerySectionProps {
  language: 'en' | 'th'
}

const GallerySection = ({ language }: GallerySectionProps) => {
  const galleryImages = [
    { id: 1, query: 'elegant-thai-dish-plated', alt: 'Dish presentation' },
    { id: 2, query: 'luxury-restaurant-ambiance-warm-lighting', alt: 'Restaurant ambiance' },
    { id: 3, query: 'chef-preparing-thai-curry-kitchen', alt: 'Chef preparing food' },
    { id: 4, query: 'mango-sticky-rice-dessert-authentic', alt: 'Mango sticky rice' },
    { id: 5, query: 'signature-cocktail-thai-inspired-drink', alt: 'Signature cocktail' },
    { id: 6, query: 'private-dining-area-elegant-setup', alt: 'Private dining' },
  ]

  const content = {
    en: {
      title: 'Gallery',
      description: 'Explore moments of culinary excellence and our dining atmosphere',
    },
    th: {
      title: 'แกลเลอรี่',
      description: 'สำรวจช่วงเวลาของความเป็นเลิศด้านการปรุงอาหารและบรรยากาศการรับประทาน',
    }
  }

  const t = content[language]

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">{t.title}</h2>
          <p className="text-lg text-muted-foreground">{t.description}</p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="relative overflow-hidden rounded-lg h-72 group cursor-pointer"
            >
              <img
                src="/luxury-thai-restaurant-interior-elegant.jpg"
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GallerySection
