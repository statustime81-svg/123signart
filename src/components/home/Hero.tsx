import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react'
import { Link } from 'react-router'

const slides = [
  {
    image: '/images/baner1.png',
    alt: 'GreenMart supermarket exterior with custom 3D storefront signage',
    lineOne: 'Make Your',
    highlight: 'Brand Unmissable.',
    description:
      'From bold 3D letters to premium architectural signage, we turn your business identity into something unforgettable.',
    position: 'center 48%',
  },
  {
    image: '/images/baner2.png',
    alt: 'Spectra Diagnostics exterior signage project',
    lineOne: 'Sign Boards',
    highlight: 'That Stand Out.',
    description:
      'Premium glow sign boards, ACP elevations and custom storefront branding crafted to elevate your business presence.',
    position: 'center 52%',
  },
  {
    image: '/images/baner3.png',
    alt: 'Punneri Stores storefront branding and signage installation',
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

    const preloadImages = slides.map((slide) => new Promise<void>((resolve) => {
      const image = new Image()
      image.src = slide.image
      if (image.complete) resolve()
      else {
        image.onload = () => resolve()
        image.onerror = () => resolve()
      }
    }))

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

  const nextSlide = () => setActiveSlide((current) => (current + 1) % slides.length)
  const previousSlide = () => setActiveSlide((current) => (current - 1 + slides.length) % slides.length)
  const slide = slides[activeSlide]

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#0A1628] text-white">
      <AnimatePresence initial={false}>
        <motion.img
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          loading="eager"
          decoding="async"
          initial={{ opacity: 0, scale: 1.035 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.95, ease: 'easeInOut' }}
          className="absolute inset-0 -z-30 h-full w-full object-cover"
          style={{ objectPosition: slide.position }}
          draggable={false}
        />
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-r from-[#071321]/70 via-[#071321]/35 to-[#071321]/10" />
      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-t from-[#071321]/55 via-transparent to-[#071321]/15" />

      {/* Heading stays left; supporting copy and CTA buttons sit on the lower right. */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1600px] items-center px-5 pb-32 pt-32 sm:px-10 sm:pb-36 sm:pt-36 lg:px-16 lg:pb-32 lg:pt-36 xl:px-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            {/* Main Heading - Left */}
            <h1 className="font-heading max-w-[850px] text-left text-[clamp(2.7rem,8vw,6rem)] font-normal leading-[1.02] tracking-[-0.04em] drop-shadow-[0_3px_12px_rgba(0,0,0,0.7)]">
              <span className="block text-white">{slide.lineOne}</span>
              <span className="heading-script mt-2 block bg-gradient-to-r from-[#FFF1A8] via-[#F5C542] to-[#D4AF37] bg-clip-text text-[1.08em] leading-[1.05] text-transparent">
                {slide.highlight}
              </span>
            </h1>

            {/* Description + Buttons - Right, below heading */}
            <div className="ml-auto mt-8 flex w-full max-w-[680px] flex-col items-end text-right sm:mt-10">
              <p className="font-noto-serif max-w-[650px] text-right text-[13px] font-normal leading-7 text-white drop-shadow-[0_2px_7px_rgba(0,0,0,0.95)] sm:text-base sm:leading-8 lg:text-lg">
                {slide.description}
              </p>

              <div className="mt-7 flex w-full flex-wrap items-center justify-end gap-3 sm:gap-4">
                <Link
                  to="/services"
                  className="site-button site-button--primary group min-w-[175px] sm:min-w-[205px]"
                >
                  Explore Services
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  to="/portfolio"
                  className="site-button site-button--light-outline min-w-[175px] sm:min-w-[205px]"
                >
                  Explore Our Work
                  <ArrowRight size={17} className="text-[#F5C542]" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2 sm:bottom-9 sm:right-10 lg:right-16">
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous banner"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-[#0A1628]/65 text-white backdrop-blur-md transition-all duration-300 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628] sm:h-11 sm:w-11"
        >
          <ArrowLeft size={18} />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next banner"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-[#0A1628]/65 text-white backdrop-blur-md transition-all duration-300 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628] sm:h-11 sm:w-11"
        >
          <ArrowRight size={18} />
        </button>
      </div>

      <div className="absolute bottom-7 left-5 z-20 flex items-center gap-2 sm:bottom-9 sm:left-10 sm:gap-4 lg:left-16">
        <span className="font-heading text-[11px] font-extrabold text-[#FFD65A] drop-shadow-md sm:text-sm">
          0{activeSlide + 1}<span className="text-white/90"> / 0{slides.length}</span>
        </span>
        <div className="flex items-center gap-1.5 sm:gap-2">
          {slides.map((item, index) => (
            <button
              key={item.image}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show banner ${index + 1}`}
              aria-current={activeSlide === index ? 'true' : undefined}
              className={`h-[3px] rounded-full transition-all duration-500 ${activeSlide === index ? 'w-7 bg-[#F5C542] sm:w-12' : 'w-3 bg-white/65 hover:bg-white sm:w-5'}`}
            />
          ))}
        </div>
      </div>

      <a
        href="#home-next"
        className="absolute bottom-9 right-[220px] z-20 hidden flex-col items-center gap-1 text-white drop-shadow-md transition hover:text-[#F5C542] xl:flex"
      >
        <ArrowDown size={16} />
        <span className="text-[8px] font-bold tracking-[2px]">SCROLL</span>
      </a>
    </section>
  )
}
