import HeadingAccent from '../common/HeadingAccent'
import { useEffect } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react'
import type { PortfolioProject } from '../../data/portfolio'
import { useLanguage } from '../../i18n/LanguageContext'
import {
 
  translatePortfolioText,
} from './PortfolioGrid'

interface PortfolioLightboxProps {
  project: PortfolioProject | null
  onClose: () => void
}

const translations = {
  en: {
    detailsAria: (title: string) => `${title} project details`,
    closeAria: 'Close preview',
    badge: '123SIGNART / PORTFOLIO',
    showcase: 'PROJECT SHOWCASE',
    features: [
      'Premium signage concept',
      'Creative brand identity',
      'Custom design solutions',
    ],
    ctaText:
      "Have a similar project in mind? Let's create something remarkable for your business.",
    ctaBtn: 'DISCUSS YOUR PROJECT',
  },
  hi: {
    detailsAria: (title: string) => `${title} प्रोजेक्ट डिटेल्स`,
    closeAria: 'प्रीव्यू बंद करें',
    badge: '123SIGNART / पोर्टफोलियो',
    showcase: 'प्रोजेक्ट शोकेस',
    features: [
      'प्रीमियम साइनेज कॉन्सेप्ट',
      'क्रिएटिव ब्रांड पहचान',
      'कस्टम डिजाइन समाधान',
    ],
    ctaText:
      'क्या आपके मन में भी ऐसा ही प्रोजेक्ट है? आइए आपके बिजनेस के लिए कुछ शानदार बनाएं।',
    ctaBtn: 'अपने प्रोजेक्ट पर चर्चा करें',
  },
} as const

function PortfolioLightbox({ project, onClose }: PortfolioLightboxProps) {
  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']
  const isHi = language === 'hi'

  useEffect(() => {
    if (!project) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null

  const displayTitle = translatePortfolioText(project.title, isHi)
  const displayType = translatePortfolioText(project.type, isHi)
  const displayDesc = translatePortfolioText(project.description, isHi)

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#071421]/85 p-3 backdrop-blur-xl sm:p-6"
      onClick={onClose}
    >
      <style>{`
        @keyframes lightboxEnter {
          from {
            opacity: 0;
            transform: translateY(25px) scale(.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .lightbox-enter {
          animation: lightboxEnter .35s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .lightbox-enter {
            animation: none;
          }
        }
      `}</style>

      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.detailsAria(displayTitle)}
        className="lightbox-enter relative my-auto w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeAria}
          className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#071827]/70 text-white backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:bg-[#B88E39]"
        >
          <X size={21} />
        </button>

        <div className="grid lg:grid-cols-[1.15fr_.85fr]">
          {/* Project Image */}
          <div className="group relative min-h-[280px] overflow-hidden bg-[#0D273E] sm:min-h-[400px] lg:min-h-[610px]">
            <img
              src={project.image}
              alt={displayTitle}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#071421]/85 via-transparent to-[#071421]/20" />

            <div className="absolute left-6 top-6 z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#071421]/50 px-4 py-2 text-[9px] font-bold tracking-[.2em] text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#D4AF65]" />
                {t.badge}
              </span>
            </div>

            <div className="absolute bottom-7 left-6 z-10 sm:bottom-10 sm:left-9">
              <p className="mb-2 text-[10px] font-bold tracking-[.3em] text-[#D4AF65]">
                {t.showcase}
              </p>

              <h3 className="text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
                {project.symbol}
                <span className="text-[#D4AF65]">.</span>
              </h3>
            </div>

            <div className="absolute bottom-0 left-0 h-1 w-full bg-[#B88E39]" />
          </div>

          {/* Project Details */}
          <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
            <div className="mb-8 flex items-center justify-between gap-4">
              <span className="text-[10px] font-extrabold uppercase tracking-[.25em] text-[#B88E39]">
                {displayType}
              </span>

              <span className="text-xs font-bold tracking-widest text-slate-300">
                {project.id} / 06
              </span>
            </div>

            <div className="mb-5 h-[3px] w-14 bg-[#B88E39]" />

            <h2 className="font-heading text-3xl font-black leading-[1.15] tracking-tight text-[#0D273E] sm:text-4xl xl:text-5xl">
              <HeadingAccent text={displayTitle} />
            </h2>

            <p className="font-noto-serif mt-6 text-sm leading-8 text-slate-500">
              {displayDesc}
            </p>

            {/* Features */}
            <div className="mt-8 space-y-4 border-y border-slate-100 py-7">
              {t.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2 size={19} className="shrink-0 text-[#B88E39]" />

                  <span className="text-xs font-semibold text-[#0D273E]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Contact CTA */}
            <div className="mt-8">
              <p className="mb-5 text-xs leading-6 text-slate-400">
                {t.ctaText}
              </p>

              <Link
                to="/contact#enquiry-form"
                onClick={onClose}
                className="site-button site-button--secondary group flex w-full items-center justify-between bg-[#0D273E] px-6 py-5 text-xs font-extrabold tracking-[.12em] !text-white transition-all duration-300 hover:bg-[#B88E39]"
              >
                <span>{t.ctaBtn}</span>

                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B88E39] text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#0D273E]">
                  <ArrowUpRight size={19} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PortfolioLightbox