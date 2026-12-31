import HeadingAccent from '../common/HeadingAccent'
import { useLanguage } from '../../i18n/LanguageContext'

interface ServiceDetailHeroProps {
  title: string
  category: string
  description: string
}

const hiMap: Record<string, string> = {
  'Flex & Digital Printing': 'फ्लेक्स और डिजिटल प्रिंटिंग',
  'Banner Printing': 'बैनर प्रिंटिंग',
  'Acrylic Letters & Boards': 'एक्रिलिक लेटर्स और बोर्ड्स',
  '3D LED Letters': '3D LED लेटर्स',
  'Glow Sign Boards': 'ग्लो साइन बोर्ड्स',
  'ACP Fabrication & Elevation': 'ACP फैब्रिकेशन और एलिवेशन',
  'Neon Signs': 'नियॉन साइन्स',
  'Metal & Steel Letters': 'मेटल और स्टील लेटर्स',
  'Vinyl Printing': 'विनाइल प्रिंटिंग',
  'Visiting Cards': 'विजिटिंग कार्ड्स',
  'Name Plates': 'नेम प्लेट्स',
  'Laser Cutting': 'लेजर कटिंग',
  'Laser & CNC Cutting': 'लेजर और CNC कटिंग',
  'Other Requirements': 'अन्य आवश्यकताएं',
  Services: 'सेवाएं',
  Printing: 'प्रिंटिंग',
  Signage: 'साइनेज',
  'LED Signage': 'LED साइनेज',
  'Acrylic Signage': 'एक्रिलिक साइनेज',
  'ACP Fabrication': 'ACP फैब्रिकेशन',
  'Digital Printing': 'डिजिटल प्रिंटिंग',
}

function ServiceDetailHero({
  title,
  category,
  description,
}: ServiceDetailHeroProps) {
  const { language } = useLanguage()
  const isHi = language === 'hi'

  const displayTitle = isHi ? hiMap[title] || title : title
  const displayCategory = isHi ? hiMap[category] || category : category
  const ourServicesLabel = isHi ? 'हमारी सेवाएं' : 'OUR SERVICES'

  return (
    <section className="relative overflow-hidden bg-[#0D273E] px-6 pb-20 pt-32 text-white md:px-12 md:pb-28 md:pt-40">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#B88E39]/20" />
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#B88E39]/20" />

      <div className="relative mx-auto max-w-7xl">
        <p className="mb-6 text-xs font-extrabold uppercase tracking-[0.35em] text-[#B88E39]">
          {displayCategory}
        </p>

        <h1 className="font-heading max-w-5xl text-4xl font-black leading-tight md:text-6xl lg:text-7xl">
          <HeadingAccent text={displayTitle} />
        </h1>

        <p className="font-noto-serif mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
          {description}
        </p>

        <div className="mt-10 h-px w-full bg-white/15" />

        <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-white/50">
          123SIGNART / {ourServicesLabel} / {displayTitle.toUpperCase()}
        </p>
      </div>
    </section>
  )
}

export default ServiceDetailHero