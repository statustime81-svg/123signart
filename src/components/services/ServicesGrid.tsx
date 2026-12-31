import { ArrowUpRight, Image as ImageIcon } from 'lucide-react'
import { Link } from 'react-router'
import { services } from '../../data/services'
import { serviceDetails } from '../../data/serviceDetails'
import { useState } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'

type ServiceCardImageProps = {
  image: string
  alt: string
  failedLabel: string
}

function ServiceCardImage({ image, alt, failedLabel }: ServiceCardImageProps) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className="relative h-[92px] w-[92px] shrink-0 overflow-hidden rounded-xl bg-[#E9EDF0] sm:h-[104px] sm:w-[104px]">
      {!imageFailed ? (
        <img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br from-[#E9EDF0] to-[#D8DEE4] text-[#0D273E]/45">
          <ImageIcon size={20} />
          <span className="text-[8px] font-semibold tracking-wide">
            {failedLabel}
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0D273E]/15 via-transparent to-white/10" />
    </div>
  )
}

const translations = {
  en: {
    kicker: 'OUR SERVICES',
    headingLine: 'COMPLETE SIGNAGE & BRANDING ',
    headingHighlight: 'SOLUTIONS.',
    subheading:
      'Explore our complete range of creative signage, printing and fabrication solutions designed to make your brand stand out.',
    exploreService: 'EXPLORE SERVICE',
    imageUnavailable: 'IMAGE UNAVAILABLE',
    bottomText: 'Have a unique signage idea? Let’s bring it to life.',
    discussProject: 'DISCUSS YOUR PROJECT',
    altSuffix: 'signage project by 123SIGNART',
  },
  hi: {
    kicker: 'हमारी सेवाएं',
    headingLine: 'संपूर्ण साइनेज और ब्रांडिंग ',
    headingHighlight: 'समाधान।',
    subheading:
      'हमारी क्रिएटिव साइनेज, प्रिंटिंग और फैब्रिकेशन सेवाओं की पूरी रेंज देखें, जो आपके ब्रांड को अलग दिखाने के लिए बनाई गई है।',
    exploreService: 'सेवा देखें',
    imageUnavailable: 'इमेज उपलब्ध नहीं',
    bottomText: 'क्या आपके पास कोई खास साइनेज आइडिया है? आइए उसे जीवन दें।',
    discussProject: 'अपने प्रोजेक्ट पर चर्चा करें',
    altSuffix: '123SIGNART द्वारा साइनेज प्रोजेक्ट',
  },
} as const

const hiServiceMap: Record<
  string,
  { title?: string; category?: string; description?: string }
> = {
  'Flex & Digital Printing': {
    title: 'फ्लेक्स और डिजिटल प्रिंटिंग',
    category: 'डिजिटल प्रिंटिंग',
    description: 'प्रमोशन और बिजनेस ब्रांडिंग के लिए हाई-क्वालिटी प्रिंटिंग।',
  },
  'Banner Printing': {
    title: 'बैनर प्रिंटिंग',
    category: 'प्रिंटिंग',
    description: 'इवेंट्स और प्रमोशन के लिए बड़े और आकर्षक बैनर प्रिंट।',
  },
  'Acrylic Letters & Boards': {
    title: 'एक्रिलिक लेटर्स और बोर्ड्स',
    category: 'एक्रिलिक साइनेज',
    description: 'पॉलिश ब्रांड फिनिश वाला प्रीमियम एक्रिलिक साइनेज।',
  },
  '3D LED Letters': {
    title: '3D LED लेटर्स',
    category: 'LED साइनेज',
    description: 'आधुनिक स्पेस के लिए आकर्षक प्रकाशित 3D लेटर्स।',
  },
  'Glow Sign Boards': {
    title: 'ग्लो साइन बोर्ड्स',
    category: 'ग्लो साइनेज',
    description: 'स्पष्ट बिजनेस दृश्यता के लिए प्रकाशित डिस्प्ले बोर्ड।',
  },
  'ACP Fabrication & Elevation': {
    title: 'ACP फैब्रिकेशन और एलिवेशन',
    category: 'ACP फैब्रिकेशन',
    description: 'समकालीन ACP एलिवेशन, क्लैडिंग और एक्सटीरियर ब्रांडिंग।',
  },
  'Neon Signs': {
    title: 'नियॉन साइन्स',
    category: 'नियॉन साइनेज',
    description: 'आकर्षक और आधुनिक लुक के लिए कस्टम नियॉन साइन।',
  },
  'Metal & Steel Letters': {
    title: 'मेटल और स्टील लेटर्स',
    category: 'मेटल लेटर्स',
    description: 'टिकाऊ और प्रीमियम फिनिश वाले मेटल व स्टील लेटर्स।',
  },
  'Vinyl Printing': {
    title: 'विनाइल प्रिंटिंग',
    category: 'विनाइल प्रिंटिंग',
    description: 'ग्लास, दीवारों और वाहनों के लिए कस्टम विनाइल प्रिंटिंग।',
  },
  'Visiting Cards': {
    title: 'विजिटिंग कार्ड्स',
    category: 'प्रिंटिंग',
    description: 'प्रोफेशनल ब्रांड इम्प्रेशन के लिए प्रीमियम विजिटिंग कार्ड।',
  },
  'Name Plates': {
    title: 'नेम प्लेट्स',
    category: 'नेम प्लेट्स',
    description: 'ऑफिस और घरों के लिए स्टाइलिश नेम प्लेट्स।',
  },
  'Laser Cutting': {
    title: 'लेजर कटिंग',
    category: 'लेजर कटिंग',
    description: 'कस्टम शेप्स और डिटेल्ड डिजाइन के लिए सटीक लेजर कटिंग।',
  },
  'Laser & CNC Cutting': {
    title: 'लेजर और CNC कटिंग',
    category: 'लेजर और CNC',
    description: 'सटीक शेप्स और डिजाइन के लिए लेजर व CNC कटिंग।',
  },
}

function ServicesGrid() {
  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']
  const isHi = language === 'hi'

  return (
    <section
      id="all-services"
      className="bg-[#F8F8F6] px-5 py-16 sm:px-8 md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-9 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="mb-3 flex items-center gap-3 text-[9px] font-extrabold tracking-[0.28em] text-[#A77A25] sm:text-[10px]">
              <span className="h-px w-8 bg-[#B88E39]" />
              {t.kicker}
            </p>
            <h2 className="font-heading text-3xl font-black leading-tight tracking-[-0.035em] text-[#0D273E] sm:text-4xl md:text-5xl">
              {t.headingLine}
              <span className="heading-script text-[#B88E39]">
                {t.headingHighlight}
              </span>
            </h2>
          </div>

          <p className="max-w-sm font-noto-serif text-xs leading-6 text-slate-500 sm:text-sm sm:leading-7">
            {t.subheading}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
          {services.map((service) => {
            const detail = serviceDetails.find(
              (item) => item.title === service.title
            )
            const destination = detail
              ? `/services/${detail.slug}`
              : '/contact'

            const hiOverride = isHi ? hiServiceMap[service.title] : undefined
            const displayTitle = hiOverride?.title || service.title
            const displayCategory = hiOverride?.category || service.category
            const displayDescription =
              hiOverride?.description || service.description

            return (
              <Link
                key={service.id}
                to={destination}
                className="group relative flex min-h-[148px] items-center gap-3 overflow-hidden rounded-2xl border border-[#0D273E]/[0.07] bg-white p-3 shadow-[0_6px_22px_rgba(13,39,62,0.045)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#B88E39]/55 hover:shadow-[0_18px_38px_rgba(13,39,62,0.12)] sm:gap-4 sm:p-4"
              >
                <ServiceCardImage
                  image={service.image}
                  alt={`${displayTitle} ${t.altSuffix}`}
                  failedLabel={t.imageUnavailable}
                />

                <div className="min-w-0 flex-1 py-1">
                  <p className="mb-1.5 text-[8px] font-extrabold uppercase tracking-[0.2em] text-[#A77A25] sm:text-[9px]">
                    {displayCategory}
                  </p>

                  <h3 className="line-clamp-2 font-heading text-[14px] font-bold leading-snug text-[#0D273E] transition-colors duration-300 group-hover:text-[#A77A25] sm:text-base">
                    {displayTitle}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 font-noto-serif text-[10px] leading-[1.55] text-slate-500 sm:text-[11px]">
                    {displayDescription}
                  </p>

                  <span className="mt-3 inline-flex items-center gap-2 text-[8px] font-extrabold tracking-[0.15em] text-[#0D273E] sm:text-[9px]">
                    {t.exploreService}
                    <span className="h-px w-5 origin-left bg-[#B88E39] transition-all duration-300 group-hover:w-9" />
                  </span>
                </div>

                <span className="absolute right-3 top-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#B88E39]/30 bg-[#FBF7EC] text-[#A77A25] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#0D273E] group-hover:bg-[#0D273E] group-hover:text-[#F5C542] sm:right-4 sm:top-4 sm:h-8 sm:w-8">
                  <ArrowUpRight size={15} strokeWidth={2} />
                </span>

                <span className="pointer-events-none absolute bottom-0 left-4 h-[2px] w-0 bg-gradient-to-r from-[#B88E39] to-[#F5C542] transition-all duration-500 group-hover:w-[calc(100%-2rem)]" />
              </Link>
            )
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#0D273E]/10 pt-7 sm:flex-row">
          <p className="font-noto-serif text-[11px] text-slate-500 sm:text-xs">
            {t.bottomText}
          </p>
          <Link
            to="/contact"
            className="site-button site-button--secondary group inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-[#0D273E] px-6 py-3 text-[9px] font-extrabold tracking-[0.15em] !text-white shadow-[0_8px_20px_rgba(13,39,62,0.14)] transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-r hover:from-[#B88E39] hover:to-[#F5C542] hover:text-[#0D273E] hover:shadow-[0_12px_25px_rgba(184,142,57,0.24)] sm:text-[10px]"
          >
            {t.discussProject}
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ServicesGrid