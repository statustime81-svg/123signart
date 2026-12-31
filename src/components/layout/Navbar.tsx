import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Menu,
  X,
  Phone,
  MessageCircle,
  Globe2,
  ChevronDown,
  Check,
} from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'

const navLinks = [
  { key: 'home', path: '/' },
  { key: 'services', path: '/services' },
  { key: 'ourWork', path: '/portfolio' },
  { key: 'images', path: '/images' },
  { key: 'about', path: '/about' },
  { key: 'process', path: '/process' },
  { key: 'contact', path: '/contact' },
] as const

const CONTACT_PHONE = '+919631902929'
const WHATSAPP_URL = 'https://wa.me/919631902929'

const translations = {
  en: {
    home: 'Home',
    services: 'Services',
    ourWork: 'Our Work',
    images: 'Images',
    about: 'About Us',
    process: 'Our Process',
    contact: 'Contact',
    getQuote: 'Get a Quote',
    quote: 'Quote',
    callUs: 'Call Us',
    whatsapp: 'WhatsApp',
    english: 'English',
    hindi: 'Hindi',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    chooseLanguage: 'Choose language',
    callAria: 'Call 123SIGNART',
    whatsappAria: 'Chat with 123SIGNART on WhatsApp',
    homeAria: '123SIGNART Home',
    logoAlt: '123SIGNART — All Work Advance Solution',
  },
  hi: {
    home: 'होम',
    services: 'सेवाएं',
    ourWork: 'हमारा काम',
    images: 'तस्वीरें',
    about: 'हमारे बारे में',
    process: 'हमारी प्रक्रिया',
    contact: 'संपर्क',
    getQuote: 'कोटेशन लें',
    quote: 'कोट',
    callUs: 'कॉल करें',
    whatsapp: 'व्हाट्सएप',
    english: 'अंग्रेजी',
    hindi: 'हिंदी',
    openMenu: 'मेनू खोलें',
    closeMenu: 'मेनू बंद करें',
    chooseLanguage: 'भाषा चुनें',
    callAria: '123SIGNART को कॉल करें',
    whatsappAria: 'व्हाट्सएप पर 123SIGNART से चैट करें',
    homeAria: '123SIGNART होम',
    logoAlt: '123SIGNART — All Work Advance Solution',
  },
} as const

function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const { language, setLanguage } = useLanguage()

  const t = translations[language === 'hi' ? 'hi' : 'en']

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <header
      className={`${isHome ? 'fixed' : 'sticky'} top-0 z-50 w-full bg-white text-[#0A1628] transition-shadow duration-150 ${
        scrolled
          ? 'shadow-[0_8px_30px_rgba(10,22,40,0.12)]'
          : 'border-b border-[#0A1628]/10'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto grid w-full max-w-[1800px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 transition-all duration-300 sm:px-7 lg:px-10 2xl:px-14 ${
          scrolled ? 'min-h-[64px] sm:min-h-[70px]' : 'min-h-[72px] sm:min-h-[88px]'
        }`}
      >
        {/* Desktop navigation links */}
        <div className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {navLinks.slice(0, 4).map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={(event) => {
                setMenuOpen(false)
                if (location.pathname === item.path && !location.hash) {
                  event.preventDefault()
                  window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
                }
              }}
              aria-current={isActive(item.path) ? 'page' : undefined}
              className={`relative whitespace-nowrap text-[11px] font-semibold uppercase tracking-[1.3px] transition-colors duration-300 hover:text-[#B88E39] 2xl:text-xs ${
                isActive(item.path) ? 'text-[#B88E39]' : 'text-[#0A1628]/85'
              }`}
            >
              {t[item.key]}
              {isActive(item.path) && (
                <motion.span
                  layoutId="navbar-active"
                  className="absolute -bottom-2 left-0 h-[2px] w-full bg-[#D4AF37]"
                />
              )}
            </Link>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={menuOpen}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0A1628]/20 text-[#0A1628] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-white sm:h-10 sm:w-10 xl:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Center brand logo (image) */}
        <Link
          to="/"
          aria-label={t.homeAria}
          onClick={(event) => {
            setMenuOpen(false)
            if (location.pathname === '/' && !location.hash) {
              event.preventDefault()
              window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
            }
          }}
          className="flex min-w-0 items-center justify-center"
        >
          <img
            src="/images/logo/123signart-footer-logo.png"
            alt={t.logoAlt}
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? 'h-10 sm:h-12' : 'h-12 sm:h-14'
            }`}
            draggable={false}
          />
        </Link>

        {/* Right actions: language, call, WhatsApp, quote */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-3">
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setLanguageOpen((open) => !open)}
              aria-label={t.chooseLanguage}
              aria-expanded={languageOpen}
              className="group flex h-9 items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/55 bg-white px-2.5 text-[10px] font-extrabold tracking-wide text-[#0A1628] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628] sm:h-10 sm:px-3"
            >
              <Globe2 size={15} />
              <span>{language === 'en' ? 'EN' : 'हिं'}</span>
              <ChevronDown
                size={12}
                className={`transition-transform ${languageOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {languageOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-full z-[80] mt-2 w-40 overflow-hidden rounded-xl border border-[#0A1628]/10 bg-white p-1.5 shadow-[0_16px_40px_rgba(10,22,40,0.15)]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage('en')
                      setLanguageOpen(false)
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-[#0A1628] transition-colors hover:bg-[#F5C542]/15 hover:text-[#B88E39]"
                  >
                    <span>{t.english}</span>
                    {language === 'en' && <Check size={15} className="text-[#B88E39]" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage('hi')
                      setLanguageOpen(false)
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-[#0A1628] transition-colors hover:bg-[#F5C542]/15 hover:text-[#B88E39]"
                  >
                    <span>{t.hindi}</span>
                    {language === 'hi' && <Check size={15} className="text-[#B88E39]" />}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href={`tel:${CONTACT_PHONE}`}
            aria-label={t.callAria}
            title={t.callAria}
            className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/55 bg-white text-[#B88E39] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628] hover:shadow-[0_5px_20px_rgba(212,175,55,.25)] sm:h-10 sm:w-10"
          >
            <Phone
              size={16}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:rotate-[-10deg]"
            />
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.whatsappAria}
            title={t.whatsappAria}
            className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-500/50 bg-white text-emerald-600 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500 hover:bg-emerald-500 hover:text-white hover:shadow-[0_5px_20px_rgba(16,185,129,.25)] sm:h-10 sm:w-10"
          >
            <MessageCircle
              size={17}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:scale-110"
            />
          </a>

          <Link
            to="/contact"
            onClick={(event) => {
              if (location.pathname === '/contact' && !location.hash) {
                event.preventDefault()
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
              }
            }}
            className="site-button site-button--primary site-button--compact group ml-0.5 flex h-9 shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5C542] px-2.5 text-[8px] font-extrabold uppercase tracking-[.06em] text-[#0A1628] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_7px_22px_rgba(212,175,55,.35)] sm:ml-1 sm:h-10 sm:gap-1.5 sm:px-5 sm:text-[10px]"
          >
            <span className="sm:hidden">{t.quote}</span>
            <span className="hidden sm:inline">{t.getQuote}</span>
            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </nav>

      {/* Mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#0A1628]/10 bg-white xl:hidden"
          >
            <div className="space-y-1 px-5 py-5">
              {navLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={(event) => {
                    setMenuOpen(false)
                    if (location.pathname === item.path && !location.hash) {
                      event.preventDefault()
                      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
                    }
                  }}
                  aria-current={isActive(item.path) ? 'page' : undefined}
                  className={`flex items-center justify-between border-b border-[#0A1628]/8 px-2 py-3.5 text-sm font-semibold transition-colors hover:text-[#B88E39] ${
                    isActive(item.path) ? 'text-[#B88E39]' : 'text-[#0A1628]/85'
                  }`}
                >
                  {t[item.key]}
                  <ArrowUpRight size={16} />
                </Link>
              ))}

              <div className="grid grid-cols-2 gap-3 pt-4">
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 px-4 py-3 text-xs font-bold text-[#B88E39] transition hover:bg-[#D4AF37] hover:text-white"
                >
                  <Phone size={15} /> {t.callUs}
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-emerald-500/50 px-4 py-3 text-xs font-bold text-emerald-600 transition hover:bg-emerald-500 hover:text-white"
                >
                  <MessageCircle size={16} /> {t.whatsapp}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar