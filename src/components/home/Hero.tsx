import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
} from 'lucide-react'
import { Link } from 'react-router'

const slides = [
  {
    image: '/images/baner1.png',
    alt: '123SIGNART crafts a large illuminated 3D letter sign in its workshop',
    lineOne: 'Make Your',
    highlight: 'Brand Unmissable.',
    description:
      'From bold 3D letters to premium architectural signage, we turn your business identity into something unforgettable.',
    position: 'center 48%',
  },
  {
    image: '/images/baner2.png',
    alt: '123SIGNART crafts a custom illuminated sign board in the workshop',
    lineOne: 'Sign Boards',
    highlight: 'That Stand Out.',
    description:
      'Premium glow sign boards, ACP elevations and custom storefront branding crafted to elevate your business presence.',
    position: 'center 52%',
  },
  {
    image: '/images/baner3.png',
    alt: '123SIGNART team installing premium illuminated storefront signage',
    lineOne: 'Built With',
    highlight: 'Perfect Detail.',
    description:
      'Professional signage installation, quality materials and advanced fabrication for brands that mean business.',
    position: 'center 48%',
  },
]

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [imagesLoaded, setImagesLoaded] = useState(false)

  useEffect(() => {
    let cancelled = false

    const preloadImages = slides.map(
      (slide) =>
        new Promise<void>((resolve) => {
          const image = new Image()
          image.src = slide.image
          if (image.complete) resolve()
          else {
            image.onload = () => resolve()
            image.onerror = () => resolve()
          }
        })
    )

    Promise.all(preloadImages).then(() => {
      if (!cancelled) setImagesLoaded(true)
    })

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!imagesLoaded) return
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [imagesLoaded])

  const nextSlide = () =>
    setActiveSlide((current) => (current + 1) % slides.length)
  const previousSlide = () =>
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length)

  const slide = slides[activeSlide]

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-white text-[#0A1628]">
      {/* Decorative ambient background (soft gold on white) */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-[#B88E39]/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-[#F5C542]/12 blur-[130px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-[#F7F3EA]" />
      </div>

      {/* Top padding increased so content clears the fixed navbar */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1500px] items-center gap-10 px-5 pb-20 pt-32 sm:px-10 sm:pb-24 sm:pt-36 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-16 lg:pt-32 xl:px-20">
        {/* ── LEFT: TEXT ─────────────────────────────── */}
        <div className="order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14, transition: { duration: 0.22, ease: 'easeIn' } }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-heading text-left text-[clamp(2.3rem,5.8vw,4.4rem)] font-normal leading-[1.03] tracking-[-0.04em] text-[#0A1628]">
                <span className="block text-[#0A1628]">{slide.lineOne}</span>
                <span className="heading-script mt-2 block text-[#B88E39] text-[1.08em] leading-[1.05]">
                  {slide.highlight}
                </span>
              </h1>

              <p className="font-noto-serif mt-5 max-w-[540px] text-left text-[13px] font-normal leading-7 text-[#3B4757] sm:text-base sm:leading-8">
                {slide.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link
                  to="/services"
                  className="site-button site-button--primary group min-w-[170px] sm:min-w-[200px]"
                >
                  Explore Services
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  to="/portfolio"
                  className="site-button site-button--light-outline min-w-[170px] sm:min-w-[200px]"
                >
                  Explore Our Work
                  <ArrowRight size={17} className="text-[#B88E39]" />
                </Link>
              </div>

              <p className="mt-5 flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-[#5B6675] sm:text-xs">
                <MapPin size={14} className="text-[#B88E39]" />
                BHAGALPUR, BIHAR · SERVING NEARBY AREAS
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Counter + dots */}
          <div className="mt-8 flex items-center gap-3 sm:gap-4">
            <span className="font-heading text-[11px] font-extrabold text-[#B88E39] sm:text-sm">
              0{activeSlide + 1}
              <span className="text-[#9AA5B1]"> / 0{slides.length}</span>
            </span>
            <div className="flex items-center gap-1.5 sm:gap-2">
              {slides.map((item, index) => (
                <button
                  key={item.image}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show banner ${index + 1}`}
                  aria-current={activeSlide === index ? 'true' : undefined}
                  className={`h-[3px] rounded-full transition-all duration-500 ${
                    activeSlide === index
                      ? 'w-7 bg-[#B88E39] sm:w-12'
                      : 'w-3 bg-[#0A1628]/15 hover:bg-[#0A1628]/35 sm:w-5'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT: IMAGE ───────────────────────────── */}
        <div className="order-1 lg:order-2">
          <div className="relative">
            {/* Soft gold glow ring behind the card */}
            <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#B88E39]/25 via-transparent to-[#F5C542]/20 blur-2xl" />

            {/* Thin gold accent frame */}
            <div className="pointer-events-none absolute -inset-[6px] rounded-[1.85rem] border border-[#D4AF37]/25" />

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] border border-[#0A1628]/10 bg-[#F7F3EA] shadow-[0_25px_60px_-22px_rgba(10,22,40,0.4)] sm:aspect-[16/10] lg:aspect-auto lg:h-[460px]">
              <AnimatePresence initial={false}>
                <motion.img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.alt}
                  loading="eager"
                  decoding="async"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: slide.position }}
                  draggable={false}
                />
              </AnimatePresence>

              {/* Bottom gradient for controls legibility (over image) */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071321]/70 via-transparent to-transparent" />

              {/* Nav arrows overlay */}
              <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 sm:bottom-5 sm:right-5">
                <button
                  type="button"
                  onClick={previousSlide}
                  aria-label="Previous banner"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#0A1628]/70 text-white backdrop-blur-md transition-all duration-300 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628] sm:h-10 sm:w-10"
                >
                  <ArrowLeft size={17} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next banner"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#0A1628]/70 text-white backdrop-blur-md transition-all duration-300 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628] sm:h-10 sm:w-10"
                >
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#home-next"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1 text-[#0A1628]/60 transition hover:text-[#B88E39] lg:flex"
      >
        <ArrowDown size={16} />
        <span className="text-[8px] font-bold tracking-[2px]">SCROLL</span>
      </a>
    </section>
  )
}