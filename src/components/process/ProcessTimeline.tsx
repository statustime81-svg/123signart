import {
  MessageCircle,
  PencilRuler,
  Settings,
  CheckCircle2,
} from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'

const stepMeta = [
  { number: '01', Icon: MessageCircle },
  { number: '02', Icon: PencilRuler },
  { number: '03', Icon: Settings },
  { number: '04', Icon: CheckCircle2 },
]

const translations = {
  en: {
    kicker: 'OUR WORKFLOW',
    headingLine: 'A clear process.',
    headingHighlight: 'A thoughtful result.',
    subheading:
      'We keep the project journey organised, from the first conversation to the final handover.',
    steps: [
      {
        label: 'DISCOVERY',
        title: 'Understand Your Requirements',
        description:
          'We start by understanding your business, signage needs, preferred style, dimensions and project expectations.',
      },
      {
        label: 'CREATIVE PLANNING',
        title: 'Design & Planning',
        description:
          'Based on your requirements, the design concept, layout, material preferences and project details are discussed.',
      },
      {
        label: 'PRODUCTION',
        title: 'Fabrication & Production',
        description:
          'After the design and specifications are confirmed, the required printing, cutting or fabrication work is carried out.',
      },
      {
        label: 'COMPLETION',
        title: 'Final Checking & Handover',
        description:
          'The completed work is checked against the agreed requirements before the final handover or installation arrangement.',
      },
    ],
  },
  hi: {
    kicker: 'हमारी कार्यप्रणाली',
    headingLine: 'एक स्पष्ट प्रक्रिया।',
    headingHighlight: 'एक सुविचारित परिणाम।',
    subheading:
      'पहली बातचीत से लेकर अंतिम हैंडओवर तक, हम प्रोजेक्ट यात्रा को व्यवस्थित रखते हैं।',
    steps: [
      {
        label: 'डिस्कवरी',
        title: 'अपनी आवश्यकताओं को समझना',
        description:
          'हम आपके बिजनेस, साइनेज जरूरतों, पसंदीदा स्टाइल, माप और प्रोजेक्ट अपेक्षाओं को समझकर शुरुआत करते हैं।',
      },
      {
        label: 'क्रिएटिव प्लानिंग',
        title: 'डिजाइन और प्लानिंग',
        description:
          'आपकी आवश्यकताओं के आधार पर डिजाइन कॉन्सेप्ट, लेआउट, मटीरियल पसंद और प्रोजेक्ट डिटेल्स पर चर्चा की जाती है।',
      },
      {
        label: 'प्रोडक्शन',
        title: 'फैब्रिकेशन और प्रोडक्शन',
        description:
          'डिजाइन और स्पेसिफिकेशन कन्फर्म होने के बाद, आवश्यक प्रिंटिंग, कटिंग या फैब्रिकेशन का काम किया जाता है।',
      },
      {
        label: 'पूर्णता',
        title: 'अंतिम जांच और हैंडओवर',
        description:
          'अंतिम हैंडओवर या इंस्टॉलेशन व्यवस्था से पहले तैयार काम की तय आवश्यकताओं के अनुसार जांच की जाती है।',
      },
    ],
  },
} as const

function ProcessTimeline() {
  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']

  const steps = stepMeta.map((meta, index) => ({
    ...meta,
    ...t.steps[index],
  }))

  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 text-[#0D273E] md:px-12 md:py-28">
      {/* Soft ambient gold glow */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#B88E39]/8 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#B88E39]" />
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-[#B88E39] sm:text-xs">
              {t.kicker}
            </p>
          </div>

          <h2 className="font-heading text-3xl font-black leading-[1.06] text-[#0D273E] sm:text-4xl md:text-5xl">
            {t.headingLine}
            <br />
            <span className="heading-script font-normal text-[#B88E39]">
              {t.headingHighlight}
            </span>
          </h2>

          <p className="font-noto-serif mt-6 text-sm leading-7 text-[#536170] md:text-base md:leading-8">
            {t.subheading}
          </p>
        </div>

        <div className="relative">
          <div className="absolute bottom-8 left-[27px] top-8 hidden w-px bg-[#B88E39]/30 md:block" />

          <div className="space-y-5">
            {steps.map(({ number, title, description, label, Icon }) => (
              <article
                key={number}
                className="group relative grid gap-6 rounded-2xl border border-[#0D273E]/10 bg-white p-6 shadow-[0_8px_28px_rgba(13,39,62,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B88E39]/60 hover:shadow-[0_18px_40px_rgba(13,39,62,0.10)] md:grid-cols-[80px_1fr_auto] md:items-center md:gap-10 md:p-9"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#0D273E] font-heading text-lg font-extrabold text-[#B88E39] transition-colors duration-300 group-hover:bg-[#B88E39] group-hover:text-white">
                  {number}
                </div>

                <div>
                  <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#B88E39]">
                    {label}
                  </p>

                  <h3 className="font-heading text-xl font-black text-[#0D273E] md:text-2xl">
                    {title}
                  </h3>

                  <p className="font-noto-serif mt-3 max-w-2xl text-sm leading-7 text-[#5B6675]">
                    {description}
                  </p>
                </div>

                <div className="hidden h-16 w-16 items-center justify-center rounded-xl bg-[#F7F3EA] text-[#0D273E] transition-all duration-300 group-hover:bg-[#0D273E] group-hover:text-[#F5C542] md:flex">
                  <Icon size={27} strokeWidth={1.5} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProcessTimeline