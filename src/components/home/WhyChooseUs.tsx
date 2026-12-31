import { Award, Lightbulb, Target, BadgeCheck, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'

const benefitMeta = [
  {
    icon: Lightbulb,
    image: '/images/home/why-creative.webp',
    position: 'center 48%',
  },
  {
    icon: BadgeCheck,
    image: '/images/home/why-quality.webp',
    position: 'center 50%',
  },
  {
    icon: Target,
    image: '/images/home/why-custom.webp',
    position: 'center 42%',
  },
  {
    icon: Award,
    image: '/images/home/why-professional.webp',
    position: 'center 42%',
  },
]

const translations = {
  en: {
    kicker: 'WHY 123SIGNART',
    headingLine1: 'MORE THAN',
    headingLine2: 'JUST A',
    headingHighlight: 'SIGNBOARD.',
    description:
      'Your signage is often the first thing people notice about your business. We focus on creating visual solutions that communicate your brand with clarity, confidence and craftsmanship.',
    highlightTitle: 'Designed Around Your Brand',
    highlightSub: 'Every detail has a purpose.',
    mainImageAlt: '123SIGNART professional signage installation and branding work',
    cardFooter: '123SIGNART QUALITY',
    benefits: [
      {
        title: 'Creative Approach',
        description:
          'Fresh ideas and thoughtful designs to make your brand memorable.',
        alt: 'Colourful custom digital print produced for a signage project',
      },
      {
        title: 'Quality Focus',
        description:
          'Attention to detail at every stage of your signage project.',
        alt: 'Craft interior signage with detailed acrylic lettering',
      },
      {
        title: 'Custom Solutions',
        description:
          'Solutions designed around your business identity and requirements.',
        alt: 'Custom illuminated Shake Bar storefront sign',
      },
      {
        title: 'Professional Work',
        description:
          'Careful on-site signage installation by an experienced team.',
        alt: 'Technician installing illuminated exterior signage',
      },
    ],
  },
  hi: {
    kicker: 'क्यों 123SIGNART',
    headingLine1: 'सिर्फ एक',
    headingLine2: 'साइनबोर्ड से',
    headingHighlight: 'बढ़कर।',
    description:
      'आपका साइनेज अक्सर वह पहली चीज़ होती है जो लोग आपके बिजनेस में नोटिस करते हैं। हम ऐसे विज़ुअल समाधान बनाने पर ध्यान देते हैं जो आपके ब्रांड को स्पष्टता, आत्मविश्वास और कारीगरी के साथ पेश करें।',
    highlightTitle: 'आपके ब्रांड के अनुसार डिजाइन',
    highlightSub: 'हर डिटेल का एक उद्देश्य है।',
    mainImageAlt: '123SIGNART प्रोफेशनल साइनेज इंस्टॉलेशन और ब्रांडिंग कार्य',
    cardFooter: '123SIGNART क्वालिटी',
    benefits: [
      {
        title: 'क्रिएटिव अप्रोच',
        description:
          'ताज़ा विचार और सोच-समझकर किए गए डिज़ाइन जो आपके ब्रांड को यादगार बनाएं।',
        alt: 'साइनेज प्रोजेक्ट के लिए तैयार रंगीन कस्टम डिजिटल प्रिंट',
      },
      {
        title: 'क्वालिटी फोकस',
        description:
          'आपके साइनेज प्रोजेक्ट के हर चरण में डिटेल पर ध्यान।',
        alt: 'डिटेल्ड एक्रिलिक लेटरिंग वाला क्राफ्ट इंटीरियर साइनेज',
      },
      {
        title: 'कस्टम समाधान',
        description:
          'आपकी ब्रांड पहचान और जरूरतों के अनुसार बने समाधान।',
        alt: 'कस्टम प्रकाशित Shake Bar स्टोरफ्रंट साइन',
      },
      {
        title: 'प्रोफेशनल काम',
        description:
          'अनुभवी टीम द्वारा सावधानीपूर्वक ऑन-साइट साइनेज इंस्टॉलेशन।',
        alt: 'प्रकाशित एक्सटीरियर साइनेज इंस्टॉल करता तकनीशियन',
      },
    ],
  },
} as const

function WhyChooseUs() {
  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']

  const benefits = benefitMeta.map((meta, index) => ({
    ...meta,
    ...t.benefits[index],
  }))

  return (
    <section className="overflow-hidden bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24 xl:gap-28">
          <div className="relative flex h-[320px] items-center justify-center sm:h-[400px] lg:h-[470px]">
            <div className="absolute bottom-10 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#B88E39]/10 blur-[90px]" />
            <img
              src="/images/why-123signart.png"
              alt={t.mainImageAlt}
              loading="lazy"
              decoding="async"
              className="relative z-10 h-full w-full max-w-[560px] object-contain object-center"
            />
          </div>

          <div className="why-content">
            <p className="mb-4 text-xs font-bold tracking-[0.3em] text-[#B88E39]">
              {t.kicker}
            </p>
            <h2 className="font-heading text-4xl font-black leading-[1.08] text-[#0D273E] md:text-5xl xl:text-6xl">
              {t.headingLine1}
              <br />
              {t.headingLine2}
              <br />
              <span className="heading-script text-[#B88E39]">
                {t.headingHighlight}
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
              {t.description}
            </p>
            <div className="mt-7 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0D273E]">
                <Award size={25} className="text-[#B88E39]" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0D273E]">
                  {t.highlightTitle}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {t.highlightSub}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Compact image cards: the photograph fills the entire card and copy sits on top. */}
        <div className="mx-auto mt-9 grid max-w-[1120px] grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon

            return (
              <article
                key={benefit.image}
                style={{ animationDelay: `${index * 100}ms` }}
                className="why-card group relative isolate h-[220px] overflow-hidden rounded-[16px] border border-[#0D273E]/10 bg-[#0D273E] shadow-[0_8px_24px_rgba(13,39,62,.10)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#B88E39]/70 hover:shadow-[0_18px_36px_rgba(13,39,62,.20)] focus-within:border-[#B88E39]/70 sm:h-[230px] lg:h-[215px]"
              >
                {/* Full-bleed image: no blank or white half of the card. */}
                <img
                  src={benefit.image}
                  alt={benefit.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: benefit.position }}
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Permanent contrast overlay, stronger near the text. */}
                <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#061321]/95 via-[#061321]/38 to-[#061321]/5 transition-all duration-500 group-hover:from-[#061321]/95 group-hover:via-[#061321]/48" />
                <div className="pointer-events-none absolute inset-0 -z-10 bg-[#0D273E]/5 transition-colors duration-500 group-hover:bg-[#0D273E]/15" />

                {/* Icon badge */}
                <div className="absolute left-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/45 bg-white/90 text-[#A77A25] shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#F5C542] group-hover:text-[#0D273E]">
                  <Icon size={17} strokeWidth={1.8} />
                </div>

                {/* Text overlay on the same full-card image */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-4">
                  <h3 className="text-[15px] font-bold leading-5 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,.65)] transition-transform duration-300 group-hover:-translate-y-0.5">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 max-w-[270px] text-[11px] leading-[1.55] text-white/90 drop-shadow-[0_2px_7px_rgba(0,0,0,.8)]">
                    {benefit.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-white/30 pt-2.5 text-[8px] font-bold uppercase tracking-[0.16em] text-[#F4D27B]">
                    <span>{t.cardFooter}</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <style>{`
        @keyframes whyRevealUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .why-content { animation: whyRevealUp .7s ease-out both; }
        .why-card { animation: whyRevealUp .65s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .why-content, .why-card { animation: none !important; opacity: 1; }
          .why-card, .why-card img { transition: none !important; }
        }
      `}</style>
    </section>
  )
}

export default WhyChooseUs