import { Link } from 'react-router'
import { Star, Quote } from 'lucide-react'
import NumberedImage from '../gallery/NumberedImage'
import { useLanguage } from '../../i18n/LanguageContext'

const galleryColumns = [
  { top: 'pt-0', images: [{ index: 1, height: 'h-[190px] md:h-[230px]' }, { index: 2, height: 'h-[150px] md:h-[175px]' }] },
  { top: 'pt-2', images: [{ index: 3, height: 'h-[170px] md:h-[195px]' }, { index: 4, height: 'h-[140px] md:h-[160px]' }] },
  { top: 'pt-4', images: [{ index: 5, height: 'h-[230px] md:h-[260px]' }] },
  { top: 'pt-7', images: [{ index: 6, height: 'h-[165px] md:h-[185px]' }] },
  { top: 'pt-7', images: [{ index: 7, height: 'h-[165px] md:h-[185px]' }] },
  { top: 'pt-4', images: [{ index: 8, height: 'h-[230px] md:h-[260px]' }] },
  { top: 'pt-2', images: [{ index: 9, height: 'h-[170px] md:h-[195px]' }, { index: 10, height: 'h-[140px] md:h-[160px]' }] },
  { top: 'pt-0', images: [{ index: 11, height: 'h-[190px] md:h-[230px]' }, { index: 12, height: 'h-[150px] md:h-[175px]' }] },
]

const translations = {
  en: {
    badge: 'Testimonials',
    headingLine: 'Trusted by businesses',
    headingHighlight: 'built to stand out.',
    subheading:
      'Every project tells a story. Discover what our clients say about their experience with 123SIGNART.',
    exploreGallery: 'Explore image gallery',
    imageAria: (i: number) => `Explore image ${i} in the full gallery`,
    imageAlt: (i: number) => `123SIGNART gallery preview ${i}`,
    testimonials: [
      {
        name: 'Rajesh Kumar',
        role: 'Business Owner',
        initials: 'RK',
        review:
          'The quality of signage and finishing was excellent. The team understood our requirements and delivered exactly what we wanted.',
      },
      {
        name: 'Amit Sharma',
        role: 'Managing Director',
        initials: 'AS',
        review:
          'Professional work, creative designs and timely delivery. Our new business signage has completely transformed our storefront.',
      },
      {
        name: 'Priya Singh',
        role: 'Brand Manager',
        initials: 'PS',
        review:
          'Really impressed with the attention to detail. From design to installation, the entire experience was smooth and professional.',
      },
    ],
  },
  hi: {
    badge: 'प्रशंसापत्र',
    headingLine: 'उन बिजनेस का भरोसा जो',
    headingHighlight: 'अलग दिखने के लिए बने हैं।',
    subheading:
      'हर प्रोजेक्ट एक कहानी कहता है। जानें कि हमारे ग्राहक 123SIGNART के साथ अपने अनुभव के बारे में क्या कहते हैं।',
    exploreGallery: 'इमेज गैलरी देखें',
    imageAria: (i: number) => `पूरी गैलरी में इमेज ${i} देखें`,
    imageAlt: (i: number) => `123SIGNART गैलरी प्रीव्यू ${i}`,
    testimonials: [
      {
        name: 'राजेश कुमार',
        role: 'बिजनेस ओनर',
        initials: 'RK',
        review:
          'साइनेज और फिनिशिंग की क्वालिटी बेहतरीन थी। टीम ने हमारी जरूरतों को समझा और बिल्कुल वही डिलीवर किया जो हम चाहते थे।',
      },
      {
        name: 'अमित शर्मा',
        role: 'मैनेजिंग डायरेक्टर',
        initials: 'AS',
        review:
          'प्रोफेशनल काम, क्रिएटिव डिजाइन और समय पर डिलीवरी। हमारे नए बिजनेस साइनेज ने हमारे स्टोरफ्रंट को पूरी तरह बदल दिया है।',
      },
      {
        name: 'प्रिया सिंह',
        role: 'ब्रांड मैनेजर',
        initials: 'PS',
        review:
          'डिटेल पर ध्यान देखकर वाकई प्रभावित हुए। डिजाइन से लेकर इंस्टॉलेशन तक, पूरा अनुभव सहज और प्रोफेशनल रहा।',
      },
    ],
  },
} as const

export default function TestimonialsSection() {
  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']

  return (
    <section className="overflow-hidden bg-white px-4 py-12 md:px-10 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Gallery preview grid */}
        <div className="grid grid-cols-4 items-start gap-2 sm:grid-cols-6 md:grid-cols-8 md:gap-3 lg:gap-4">
          {galleryColumns.map((column, columnIndex) => (
            <div
              key={columnIndex}
              className={`flex min-w-0 flex-col gap-3 ${column.top} ${
                columnIndex >= 4 ? 'hidden md:flex' : ''
              }`}
            >
              {column.images.map((image) => (
                <Link
                  key={image.index}
                  to="/images"
                  aria-label={t.imageAria(image.index)}
                  className={`group block w-full overflow-hidden rounded-xl bg-[#EEF0F2] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl md:rounded-2xl ${image.height}`}
                >
                  <NumberedImage
                    index={image.index}
                    alt={t.imageAlt(image.index)}
                    className="h-full w-full object-cover grayscale-[65%] transition-all duration-700 ease-out group-hover:scale-110 group-hover:grayscale-0"
                  />
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="relative z-10 mx-auto -mt-2 max-w-3xl text-center md:-mt-20 lg:-mt-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B88E39]/30 bg-white/95 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B88E39]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B88E39]" />
            {t.badge}
          </span>

          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0D273E] sm:text-4xl md:text-5xl">
            {t.headingLine}
            <span className="heading-script mt-1 block text-[#B88E39]">
              {t.headingHighlight}
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 md:text-base">
            {t.subheading}
          </p>

          <Link
            to="/images"
            className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#A77A25] transition-colors hover:text-[#0D273E]"
          >
            {t.exploreGallery} <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-9 md:grid-cols-3 md:gap-8 lg:mt-12">
          {t.testimonials.map((item) => (
            <div
              key={item.initials}
              className="group relative border-t border-gray-200 pt-5 transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="mb-4 flex items-center gap-1 text-[#D5A43B]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    fill="currentColor"
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              <Quote
                size={28}
                className="absolute right-1 top-4 text-[#B88E39]/20"
              />

              <p className="relative pr-5 text-sm leading-6 text-gray-600">
                “{item.review}”
              </p>

              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0D273E] text-sm font-bold text-[#D5A43B] ring-2 ring-[#B88E39]/20">
                  {item.initials}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0D273E]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}