import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext'

const translations = {
  en: {
    kicker: 'YOUR IDEA STARTS HERE',
    headingLine: 'Ready to bring your signage idea',
    headingHighlight: 'to life?',
    subheading:
      "Tell us about your project and requirements. Let's start with a conversation.",
    cta: 'Start Your Project',
  },
  hi: {
    kicker: 'आपका विचार यहीं से शुरू होता है',
    headingLine: 'क्या आप अपने साइनेज आइडिया को',
    headingHighlight: 'जीवन देना चाहते हैं?',
    subheading:
      'अपने प्रोजेक्ट और आवश्यकताओं के बारे में हमें बताएं। आइए एक बातचीत से शुरुआत करें।',
    cta: 'अपना प्रोजेक्ट शुरू करें',
  },
} as const

function ProcessCTA() {
  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#B88E39] via-[#C59B42] to-[#9F7728] px-6 py-20 text-center text-white md:px-12 md:py-24">
      {/* Soft decorative rings */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full border border-white/15" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full border border-white/15" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.32em] text-white/85 sm:text-xs">
          {t.kicker}
        </p>

        <h2 className="font-heading mx-auto mt-5 max-w-3xl text-3xl font-black leading-[1.1] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.18)] sm:text-4xl md:text-5xl">
          {t.headingLine}
          <br />
          <span className="heading-script mt-1 inline-block text-[#0D273E]">
            {t.headingHighlight}
          </span>
        </h2>

        <p className="font-noto-serif mx-auto mt-6 max-w-xl text-sm leading-7 text-white/90 sm:text-base sm:leading-8">
          {t.subheading}
        </p>

        <div className="mt-9">
          <Link
            to="/contact"
            className="site-button site-button--secondary group inline-flex items-center gap-3 rounded-full border border-[#0D273E] bg-[#0D273E] px-8 py-4 text-xs font-extrabold uppercase tracking-[0.14em] !text-white shadow-[0_12px_30px_rgba(13,39,62,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:!text-[#0D273E] sm:text-sm"
          >
            <span className="transition-colors group-hover:text-[#0D273E]">
              {t.cta}
            </span>
            <ArrowUpRight
              size={18}
              className="text-[#F5C542] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0D273E]"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProcessCTA