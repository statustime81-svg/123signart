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
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Our Work', path: '/portfolio' },
  { name: 'Images', path: '/images' },
  { name: 'Our Process', path: '/process' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
]

const CONTACT_PHONE = '+919631902929'
const WHATSAPP_URL = 'https://wa.me/919631902929'

function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const { language, setLanguage } = useLanguage()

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

  const transparentHome = isHome && !scrolled

  return (
    <header
      className={`${isHome ? 'fixed' : 'sticky'} top-0 z-50 w-full text-white transition-all duration-500 ${
        transparentHome
          ? 'border-b border-white/10 bg-transparent'
          : 'border-b border-[#D4AF37]/20 bg-[#0A1628]/95 shadow-[0_10px_35px_rgba(0,0,0,0.25)] backdrop-blur-xl'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto grid w-full max-w-[1800px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-2.5 transition-all duration-500 sm:px-7 lg:px-10 2xl:px-14 ${
          scrolled ? 'min-h-[68px] sm:min-h-[72px]' : 'min-h-[76px] sm:min-h-[94px]'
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
              className={`relative whitespace-nowrap text-[11px] font-semibold uppercase tracking-[1.3px] transition-colors duration-300 hover:text-[#F5C542] 2xl:text-xs ${
                isActive(item.path) ? 'text-[#F5C542]' : 'text-white/85'
              }`}
            >
              {item.name}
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
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A1628] xl:hidden sm:h-10 sm:w-10"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Center brand logo */}
        <Link
          to="/"
          aria-label="123SIGNART Home"
          onClick={(event) => {
            setMenuOpen(false)
            // If already on Home, keep the same route and smoothly return
            // from the footer/any lower section to the hero at the top.
            if (location.pathname === '/' && !location.hash) {
              event.preventDefault()
              window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
            }
          }}
          className="flex min-w-0 flex-col items-center justify-center"
        >
          <motion.span
            className={`font-logo whitespace-nowrap font-bold italic leading-none tracking-[-1.8px] transition-all duration-500 ${
              scrolled ? 'text-[20px] sm:text-[30px]' : 'text-[22px] sm:text-[36px]'
            }`}
          >
            <span className="text-white">123</span>
            <span className="bg-gradient-to-r from-[#D4AF37] via-[#FFF1A8] to-[#B8860B] bg-clip-text text-transparent">
              SIGNART
            </span>
          </motion.span>
          <span className="mt-1 whitespace-nowrap text-[5px] font-semibold tracking-[1.1px] text-white/90 sm:text-[9px] sm:tracking-[2.6px]">
            ALL WORK ADVANCE SOLUTION
          </span>
        </Link>

        {/* Right actions: Language, Call, WhatsApp and Quote */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-3">
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setLanguageOpen((open) => !open)}
              aria-label={language === 'en' ? 'Choose language' : 'भाषा चुनें'}
              aria-expanded={languageOpen}
              className="group flex h-9 items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/55 bg-[#0A1628]/35 px-2.5 text-[10px] font-extrabold tracking-wide text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628] sm:h-10 sm:px-3"
            >
              <Globe2 size={15} />
              <span>{language === 'en' ? 'EN' : 'हिं'}</span>
              <ChevronDown size={12} className={`transition-transform ${languageOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {languageOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-full z-[80] mt-2 w-40 overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#0A1628] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,.3)]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage('en')
                      setLanguageOpen(false)
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-white transition-colors hover:bg-white/10 hover:text-[#F5C542]"
                  >
                    <span>English</span>
                    {language === 'en' && <Check size={15} className="text-[#F5C542]" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage('hi')
                      setLanguageOpen(false)
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-white transition-colors hover:bg-white/10 hover:text-[#F5C542]"
                  >
                    <span>Hindi</span>
                    {language === 'hi' && <Check size={15} className="text-[#F5C542]" />}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href={`tel:${CONTACT_PHONE}`}
            aria-label="Call 123SIGNART"
            title="Call 123SIGNART"
            className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/55 bg-[#0A1628]/35 text-[#F5C542] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628] hover:shadow-[0_5px_20px_rgba(212,175,55,.25)] sm:h-10 sm:w-10"
          >
            <Phone size={16} strokeWidth={1.8} className="transition-transform duration-300 group-hover:rotate-[-10deg]" />
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with 123SIGNART on WhatsApp"
            title="WhatsApp 123SIGNART"
            className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-300/55 bg-[#0A1628]/35 text-emerald-300 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-400 hover:text-[#071B18] hover:shadow-[0_5px_20px_rgba(52,211,153,.2)] sm:h-10 sm:w-10"
          >
            <MessageCircle size={17} strokeWidth={1.8} className="transition-transform duration-300 group-hover:scale-110" />
          </a>

          <Link
            to="/contact"
            onClick={(event) => {
              if (location.pathname === '/contact' && !location.hash) {
                event.preventDefault()
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
              }
            }}
            className="site-button site-button--primary site-button--compact group ml-0.5 flex h-9 shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5C542] px-2.5 text-[8px] font-extrabold uppercase tracking-[.06em] text-[#0A1628] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_7px_22px_rgba(212,175,55,.3)] sm:ml-1 sm:h-10 sm:gap-1.5 sm:px-5 sm:text-[10px]"
          >
            <span className="sm:hidden">Quote</span>
            <span className="hidden sm:inline">Get a Quote</span>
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
            className="overflow-hidden border-t border-[#D4AF37]/20 bg-[#0A1628] xl:hidden"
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
                  className={`flex items-center justify-between border-b border-white/[0.06] px-2 py-3.5 text-sm font-semibold transition-colors hover:text-[#F5C542] ${
                    isActive(item.path) ? 'text-[#F5C542]' : 'text-white/85'
                  }`}
                >
                  {item.name}
                  <ArrowUpRight size={16} />
                </Link>
              ))}

              <div className="grid grid-cols-2 gap-3 pt-4">
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/45 px-4 py-3 text-xs font-bold text-[#F5C542] transition hover:bg-[#D4AF37] hover:text-[#0A1628]"
                >
                  <Phone size={15} /> Call Us
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-emerald-400/40 px-4 py-3 text-xs font-bold text-emerald-300 transition hover:bg-emerald-400 hover:text-[#071B18]"
                >
                  <MessageCircle size={16} /> WhatsApp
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
