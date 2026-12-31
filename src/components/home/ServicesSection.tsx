import {
  Printer,
  PanelsTopLeft,
  Lightbulb,
  Layers3,
  Scissors,
  ArrowUpRight,
} from 'lucide-react'
import { Link } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext'

const serviceMeta = [
  {
    slug: 'flex-digital-printing',
    icon: Printer,
    image: '/images/home/service-flex-printing.webp',
    position: 'center 48%',
  },
  {
    slug: 'acrylic-letters-boards',
    icon: PanelsTopLeft,
    image: '/images/home/service-acrylic-signage.webp',
    position: 'center 52%',
  },
  {
    slug: '3d-led-letters',
    icon: Lightbulb,
    image: '/images/home/service-led-signage.webp',
    position: 'center 50%',
  },
  {
    slug: 'acp-fabrication-elevation',
    icon: Layers3,
    image: '/images/home/service-storefront-acp.webp',
    position: 'center 46%',
  },
  {
    slug: 'glow-sign-boards',
    icon: Lightbulb,
    image: '/images/img/img29.jpeg',
    position: 'center 50%',
  },
  {
    slug: 'laser-cutting',
    icon: Scissors,
    image: '/images/services/laser-cnc.png',
    position: 'center 50%',
  },
]

const translations = {
  en: {
    kicker: 'WHAT WE DO',
    headingLine: 'OUR CREATIVE',
    headingHighlight: 'SOLUTIONS.',
    subheading:
      'From precision fabrication to illuminated brand experiences, we create signage that makes businesses impossible to ignore.',
    solutionLabel: 'SIGNAGE SOLUTION',
    exploreAll: 'EXPLORE ALL SERVICES',
    exploreAria: 'Explore',
    services: [
      {
        title: 'Flex & Digital Printing',
        description: 'High-quality printing for promotions and business branding.',
      },
      {
        title: 'Acrylic Letters & Boards',
        description: 'Premium acrylic signage with a polished brand finish.',
      },
      {
        title: '3D LED Letters',
        description: 'Eye-catching illuminated letters for modern spaces.',
      },
      {
        title: 'ACP Fabrication & Elevation',
        description: 'Contemporary ACP elevation, cladding and exterior branding.',
      },
      {
        title: 'Glow Sign Boards',
        description: 'Illuminated display boards for clear business visibility.',
      },
      {
        title: 'Laser Cutting',
        description: 'Precision laser cutting for custom shapes and detailed designs.',
      },
    ],
  },
  hi: {
    kicker: 'हम क्या करते हैं',
    headingLine: 'हमारे क्रिएटिव',
    headingHighlight: 'समाधान।',
    subheading:
      'सटीक फैब्रिकेशन से लेकर प्रकाशित ब्रांड अनुभवों तक, हम ऐसे साइनेज बनाते हैं जिन्हें बिजनेस अनदेखा नहीं कर सकते।',
    solutionLabel: 'साइनेज समाधान',
    exploreAll: 'सभी सेवाएं देखें',
    exploreAria: 'देखें',
    services: [
      {
        title: 'फ्लेक्स और डिजिटल प्रिंटिंग',
        description: 'प्रमोशन और बिजनेस ब्रांडिंग के लिए हाई-क्वालिटी प्रिंटिंग।',
      },
      {
        title: 'एक्रिलिक लेटर्स और बोर्ड्स',
        description: 'पॉलिश ब्रांड फिनिश वाला प्रीमियम एक्रिलिक साइनेज।',
      },
      {
        title: '3D LED लेटर्स',
        description: 'आधुनिक स्पेस के लिए आकर्षक प्रकाशित लेटर्स।',
      },
      {
        title: 'ACP फैब्रिकेशन और एलिवेशन',
        description: 'समकालीन ACP एलिवेशन, क्लैडिंग और एक्सटीरियर ब्रांडिंग।',
      },
      {
        title: 'ग्लो साइन बोर्ड्स',
        description: 'स्पष्ट बिजनेस दृश्यता के लिए प्रकाशित डिस्प्ले बोर्ड।',
      },
      {
        title: 'लेजर कटिंग',
        description: 'कस्टम शेप्स और डिटेल्ड डिजाइन के लिए सटीक लेजर कटिंग।',
      },
    ],
  },
} as const

function ServicesSection() {
  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']

  const services = serviceMeta.map((meta, index) => ({
    ...meta,
    ...t.services[index],
  }))

  return (
    <section className="relative overflow-hidden bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[10px] font-bold tracking-[0.35em] text-[#B88E39] sm:text-xs">
              {t.kicker}
            </p>
            <h2 className="font-heading text-4xl font-black leading-[1.02] tracking-tight text-[#0D273E] sm:text-5xl md:text-6xl">
              {t.headingLine}
              <br />
              <span className="heading-script text-[#B88E39]">
                {t.headingHighlight}
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-slate-500 md:pb-1">
            {t.subheading}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                aria-label={`${t.exploreAria} ${service.title}`}
                className="group relative isolate block h-[230px] overflow-hidden rounded-[20px] border border-[#0D273E]/10 bg-[#0D273E] shadow-[0_8px_24px_rgba(13,39,62,.08)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#B88E39]/60 hover:shadow-[0_18px_38px_rgba(13,39,62,.18)] sm:h-[245px] lg:h-[258px]"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: service.position }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071321]/95 via-[#071321]/25 to-[#071321]/5 transition-colors duration-500 group-hover:from-[#071321]/90 group-hover:via-[#071321]/15" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#F5C542]/55 bg-[#0A1628]/55 text-[#F5C542] backdrop-blur-sm transition-all duration-300 group-hover:border-[#F5C542] group-hover:bg-[#F5C542] group-hover:text-[#0D273E]">
                    <Icon size={18} strokeWidth={1.7} />
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F5C542]/90">
                        0{index + 1} / {t.solutionLabel}
                      </p>
                      <h3 className="max-w-[250px] text-lg font-bold leading-tight text-white sm:text-xl">
                        {service.title}
                      </h3>
                      <p className="mt-2 max-h-0 max-w-[300px] overflow-hidden text-xs leading-5 text-white/80 opacity-0 transition-all duration-400 group-hover:max-h-12 group-hover:opacity-100">
                        {service.description}
                      </p>
                    </div>
                    <span className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 group-hover:rotate-45 group-hover:border-[#F5C542] group-hover:bg-[#F5C542] group-hover:text-[#0D273E]">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="mt-10 text-center md:mt-12">
          <Link
            to="/services"
            className="site-button site-button--secondary group inline-flex items-center gap-3 rounded-full bg-[#0D273E] px-7 py-3.5 text-[10px] font-bold tracking-[0.15em] !text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#B88E39] hover:text-[#0D273E] hover:shadow-xl sm:px-9 sm:py-4 sm:text-xs"
          >
            {t.exploreAll}
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection