import { ArrowDown, ArrowUpRight, Layers3, ShieldCheck, Zap } from 'lucide-react'
import { Link } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext'

const highlightMeta = [
  { icon: Layers3 },
  { icon: ShieldCheck },
  { icon: Zap },
]

const translations = {
  en: {
    kicker: 'WHAT WE CREATE',
    headingLine1: 'OUR',
    headingLine2: 'CREATIVE',
    headingHighlight: 'SERVICES.',
    description:
      'From custom signboards to precision cutting and professional printing, explore creative solutions from our Bhagalpur, Bihar team—serving businesses across the city and nearby areas.',
    exploreServices: 'EXPLORE SERVICES',
    getQuote: 'GET A QUOTE',
    imageAlt: '123SIGNART premium 3D signage and branding display',
    badgeTitle: '15+ Services',
    badgeDesc: 'Complete signage solutions',
    highlights: [
      {
        title: 'Complete Solutions',
        description: 'Everything under one roof',
      },
      {
        title: 'Premium Quality',
        description: 'Crafted with precision',
      },
      {
        title: 'Creative Execution',
        description: 'Ideas into reality',
      },
    ],
  },
  hi: {
    kicker: 'हम क्या बनाते हैं',
    headingLine1: 'हमारी',
    headingLine2: 'क्रिएटिव',
    headingHighlight: 'सेवाएं।',
    description:
      'कस्टम साइनबोर्ड से लेकर सटीक कटिंग और प्रोफेशनल प्रिंटिंग तक, हमारी भागलपुर, बिहार टीम के क्रिएटिव समाधान देखें—शहर और आसपास के क्षेत्रों के बिजनेस के लिए।',
    exploreServices: 'सेवाएं देखें',
    getQuote: 'कोटेशन लें',
    imageAlt: '123SIGNART प्रीमियम 3D साइनेज और ब्रांडिंग डिस्प्ले',
    badgeTitle: '15+ सेवाएं',
    badgeDesc: 'संपूर्ण साइनेज समाधान',
    highlights: [
      {
        title: 'संपूर्ण समाधान',
        description: 'सब कुछ एक ही जगह',
      },
      {
        title: 'प्रीमियम क्वालिटी',
        description: 'सटीकता के साथ निर्मित',
      },
      {
        title: 'क्रिएटिव एक्जीक्यूशन',
        description: 'विचारों से वास्तविकता तक',
      },
    ],
  },
} as const

export default function ServicesHero() {
  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']

  const highlights = highlightMeta.map((meta, index) => ({
    ...meta,
    ...t.highlights[index],
  }))

  return (
    <section className="relative overflow-hidden bg-white text-[#0D273E]">
      <style>{`
        @keyframes serviceHeroReveal {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes serviceImageFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        .service-reveal {
          opacity: 0;
          animation: serviceHeroReveal .8s ease forwards;
        }

        .service-hero-image {
          animation: serviceImageFloat 6s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .service-reveal,
          .service-hero-image {
            opacity: 1;
            animation: none;
          }
        }
      `}</style>

      <div className="pointer-events-none absolute right-0 top-0 h-full w-[55%] bg-gradient-to-l from-[#F8F5ED] via-[#FAF9F6] to-transparent" />
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#B88E39]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1500px] px-6 pb-12 pt-12 sm:px-10 md:pb-16 md:pt-16 lg:px-16">
        <div className="grid items-center gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          {/* LEFT CONTENT */}
          <div className="relative z-10">
            <div
              className="service-reveal mb-6 flex items-center gap-3"
              style={{ animationDelay: '100ms' }}
            >
              <span className="h-[2px] w-11 bg-[#B88E39]" />
              <span className="text-[11px] font-extrabold tracking-[.3em] text-[#B88E39]">
                {t.kicker}
              </span>
            </div>

            <h1
              className="service-reveal font-heading text-[clamp(3.2rem,6.8vw,6.8rem)] font-black uppercase leading-[.9] tracking-[-.05em]"
              style={{ animationDelay: '200ms' }}
            >
              {t.headingLine1}
              <br />
              {t.headingLine2}
              <br />
              <span className="heading-script relative inline-block text-[#B88E39]">
                {t.headingHighlight}
                <span className="absolute -bottom-2 left-0 h-[5px] w-[70%] rounded-full bg-[#B88E39]/30" />
              </span>
            </h1>

            <p
              className="service-reveal font-noto-serif mt-7 max-w-lg text-sm leading-7 text-slate-500 md:text-base md:leading-8"
              style={{ animationDelay: '300ms' }}
            >
              {t.description}
            </p>

            <div
              className="service-reveal mt-8 flex flex-wrap gap-4"
              style={{ animationDelay: '400ms' }}
            >
              <a
                href="#all-services"
                className="site-button site-button--primary group inline-flex items-center gap-4 rounded-md bg-[#B88E39] px-6 py-4 text-xs font-extrabold tracking-wider !text-white shadow-lg shadow-[#B88E39]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0D273E] hover:shadow-xl"
              >
                {t.exploreServices}
                <ArrowDown
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </a>

              <Link
                to="/contact"
                className="site-button site-button--outline group inline-flex items-center gap-4 rounded-md border border-[#0D273E]/20 px-6 py-4 text-xs font-extrabold tracking-wider text-[#0D273E] transition-all duration-300 hover:-translate-y-1 hover:border-[#B88E39] hover:bg-[#0D273E] hover:!text-white"
              >
                {t.getQuote}
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div
            className="service-reveal relative flex min-h-[300px] items-center justify-center lg:min-h-[520px]"
            style={{ animationDelay: '300ms' }}
          >
            <div className="absolute right-[8%] top-[10%] h-[75%] w-[75%] rounded-full bg-[#B88E39]/10 blur-[90px]" />

            <div className="service-hero-image relative z-10 w-full">
              <img
                src="/images/services-hero-3d.png"
                alt={t.imageAlt}
                className="mx-auto h-auto w-full max-w-[760px] object-contain drop-shadow-[0_25px_35px_rgba(13,39,62,0.12)]"
                fetchPriority="high"
              />
            </div>

            <div className="absolute bottom-4 left-2 z-20 hidden items-center gap-3 rounded-xl border border-[#B88E39]/20 bg-white/95 px-5 py-4 shadow-xl backdrop-blur-sm sm:flex">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0D273E] text-[#D4AF37]">
                <Layers3 size={22} />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#0D273E]">
                  {t.badgeTitle}
                </p>
                <p className="mt-1 text-[10px] text-slate-500">
                  {t.badgeDesc}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* HIGHLIGHTS */}
        <div className="service-reveal mt-10 grid gap-4 border-t border-[#0D273E]/10 pt-7 sm:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="group flex items-center gap-4 rounded-xl p-3 transition-all duration-300 hover:-translate-y-1 hover:bg-[#F8F6F0]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0D273E] text-[#D4AF37] transition-all duration-300 group-hover:rotate-[-8deg] group-hover:bg-[#B88E39] group-hover:text-white">
                  <Icon size={22} />
                </div>

                <div>
                  <p className="text-sm font-extrabold text-[#0D273E]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}