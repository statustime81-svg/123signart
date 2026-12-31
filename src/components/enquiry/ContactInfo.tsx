import {
  Phone,
  MessageCircle,
  Clock,
  ArrowUpRight,
  Mail,
  MapPin,
  ExternalLink,
} from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'

const contactMeta = [
  {
    icon: Phone,
    value: '+91 9631902929',
    link: 'tel:+919631902929',
    featured: true,
    isWhatsapp: false,
  },
  {
    icon: MessageCircle,
    value: 'Get Instant Response',
    link: 'https://wa.me/919631902929',
    featured: false,
    isWhatsapp: true,
  },
  {
    icon: Mail,
    value: 'salman.baba0019@gmail.com',
    link: 'mailto:salman.baba0019@gmail.com',
    featured: false,
    isWhatsapp: false,
  },
  {
    icon: Clock,
    value: "We're Here to Help",
    link: 'tel:+919631902929',
    featured: false,
    isWhatsapp: false,
  },
]

const translations = {
  en: {
    kicker: 'CONTACT INFORMATION',
    heading: "Let's Connect.",
    subheading:
      'Have questions? Our team is ready to discuss your next signage project.',
    details: [
      {
        title: 'Call Us',
        description: 'Talk to our signage experts.',
      },
      {
        title: 'Chat on WhatsApp',
        value: 'Get Instant Response',
        description: 'Share your project details directly.',
      },
      {
        title: 'Email Enquiry',
        description: 'Write to us about your project.',
      },
      {
        title: 'Working Hours',
        value: "We're Here to Help",
        description: 'Contact us to discuss your project.',
      },
    ],
    brandDesc: 'Premium Signage & Branding Solutions · Bhagalpur, Bihar',
    mapAria: 'Open Bhagalpur on Google Maps',
  },
  hi: {
    kicker: 'संपर्क जानकारी',
    heading: 'आइए जुड़ें।',
    subheading:
      'कोई सवाल है? हमारी टीम आपके अगले साइनेज प्रोजेक्ट पर चर्चा करने के लिए तैयार है।',
    details: [
      {
        title: 'कॉल करें',
        description: 'हमारे साइनेज विशेषज्ञों से बात करें।',
      },
      {
        title: 'व्हाट्सएप पर चैट करें',
        value: 'तुरंत जवाब पाएं',
        description: 'अपने प्रोजेक्ट की जानकारी सीधे साझा करें।',
      },
      {
        title: 'ईमेल पूछताछ',
        description: 'अपने प्रोजेक्ट के बारे में हमें लिखें।',
      },
      {
        title: 'कार्य समय',
        value: 'हम मदद के लिए यहाँ हैं',
        description: 'अपने प्रोजेक्ट पर चर्चा करने के लिए संपर्क करें।',
      },
    ],
    brandDesc: 'प्रीमियम साइनेज और ब्रांडिंग समाधान · भागलपुर, बिहार',
    mapAria: 'Google Maps पर भागलपुर खोलें',
  },
} as const

function ContactInfo() {
  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']

  const contactDetails = contactMeta.map((meta, index) => ({
    ...meta,
    ...t.details[index],
  }))

  return (
    <aside className="h-full">
      <div className="mb-7">
        <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[.3em] text-[#B88E39]">
          {t.kicker}
        </p>
        <h2 className="font-heading text-3xl font-black leading-tight text-[#0D273E] sm:text-4xl">
          {t.heading}
        </h2>
        <p className="font-noto-serif mt-3 max-w-md text-sm leading-7 text-slate-500">
          {t.subheading}
        </p>
      </div>

      <div className="space-y-4">
        {contactDetails.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.title}
              href={item.link}
              target={item.isWhatsapp ? '_blank' : undefined}
              rel={item.isWhatsapp ? 'noopener noreferrer' : undefined}
              className={`group flex min-h-[112px] items-center gap-4 rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88E39]/50 hover:shadow-[0_14px_35px_rgba(13,39,62,.09)] sm:p-6 ${
                item.featured
                  ? 'border-[#0D273E] bg-[#0D273E] !text-white shadow-[0_14px_35px_rgba(13,39,62,.12)]'
                  : 'border-[#E8E7E2] bg-white text-[#0D273E]'
              }`}
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                  item.featured
                    ? 'bg-[#D4AF37] !text-[#0D273E]'
                    : 'bg-[#F7F3E8] text-[#B88E39]'
                }`}
              >
                <Icon size={21} strokeWidth={1.7} />
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className={`block text-xs ${
                    item.featured ? 'text-white/70' : 'text-slate-400'
                  }`}
                >
                  {item.title}
                </span>
                <span
                  className={`mt-1 block break-words text-base font-bold ${
                    item.featured ? '!text-white' : 'text-[#0D273E]'
                  }`}
                  style={
                    item.featured
                      ? { color: '#FFFFFF', WebkitTextFillColor: '#FFFFFF' }
                      : undefined
                  }
                >
                  {item.value}
                </span>
                <span
                  className={`mt-1 block text-xs leading-5 ${
                    item.featured ? 'text-white/65' : 'text-slate-500'
                  }`}
                >
                  {item.description}
                </span>
              </span>
              <ArrowUpRight
                size={19}
                className={`shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 ${
                  item.featured ? 'text-[#D4AF37]' : 'text-[#0D273E]'
                }`}
              />
            </a>
          )
        })}
      </div>

      <div className="mt-4 flex items-center gap-4 rounded-2xl border border-[#E8E5D9] bg-[#F7F5EE] p-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#B88E39]">
          <MapPin size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-[#0D273E]">123SIGNART</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            {t.brandDesc}
          </p>
        </div>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Bhagalpur%2C+Bihar%2C+India"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.mapAria}
          className="text-[#B88E39] transition-colors hover:text-[#0D273E]"
        >
          <ExternalLink size={17} />
        </a>
      </div>
    </aside>
  )
}

export default ContactInfo