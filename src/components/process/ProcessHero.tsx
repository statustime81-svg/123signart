import { useLanguage } from '../../i18n/LanguageContext'

const translations = {
  en: {
    kicker: 'HOW WE WORK',
    headingLine: 'FROM IDEA TO',
    headingHighlight: 'IMPACT.',
    subheading:
      'Every great sign begins with an idea. Our carefully planned process transforms your vision into impactful brand experiences.',
  },
  hi: {
    kicker: 'हम कैसे काम करते हैं',
    headingLine: 'विचार से',
    headingHighlight: 'प्रभाव तक।',
    subheading:
      'हर बेहतरीन साइन की शुरुआत एक विचार से होती है। हमारी सुनियोजित प्रक्रिया आपके विजन को प्रभावशाली ब्रांड अनुभव में बदलती है।',
  },
} as const

function ProcessHero() {
  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']

  return (
    <section className="relative overflow-hidden bg-white px-6 pb-20 pt-28 text-[#0D273E] md:px-12 md:pb-28 md:pt-36">
      {/* Decorative gold rings */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border border-[#B88E39]/15" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full border border-[#B88E39]/15" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#B88E39]/8 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl text-center">
        <div className="mb-5 inline-flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#B88E39]" />
          <p className="text-[11px] font-extrabold uppercase tracking-[0.35em] text-[#B88E39] sm:text-xs">
            {t.kicker}
          </p>
          <span className="h-px w-8 bg-[#B88E39]" />
        </div>

        <h1 className="font-heading mt-4 text-5xl font-black leading-[1.05] text-[#0D273E] sm:text-6xl md:text-7xl">
          {t.headingLine}
          <br />
          <span className="heading-script mt-2 inline-block text-[#B88E39]">
            {t.headingHighlight}
          </span>
        </h1>

        <p className="font-noto-serif mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#536170] sm:text-base md:text-lg">
          {t.subheading}
        </p>
      </div>
    </section>
  )
}

export default ProcessHero