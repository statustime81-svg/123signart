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

const workSlides = [
  {
    image: '/images/hero/h1.png',
    alt: '123SIGNART installer fitting illuminated signage at a customer storefront',
    lineOne: 'Ideas Take',
    highlight: 'Shape Here.',
    description:
      'From the first design to precision printing, our Bhagalpur team brings business branding ideas to life.',
    position: 'center 42%',
  },
  {
    image: '/images/hero/h2.png',
    alt: 'Completed storefront sign installation with a technician and ladder at the site',
    lineOne: 'Made With',
    highlight: 'Precision.',
    description:
      'Every letter, finish and light is carefully crafted for signage that gives your brand a distinctive presence.',
    position: 'center 52%',
  },
  {
    image: '/images/hero/h3.png',
    alt: 'Finished Punneri Stores storefront signage project',
    lineOne: 'Crafted to',
    highlight: 'Stand Apart.',
    description:
      'Advanced cutting, skilled fabrication and dependable installation for businesses across Bhagalpur, Bihar.',
    position: 'center 50%',
  },
]

function WorkHero() {
  const [activeSlide, setActiveSlide] = useState(0)
  const slide = workSlides[activeSlide]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % workSlides.length)
    }, 6500)

    return () => window.clearInterval(timer)
  }, [])

  const previousSlide = () =>
    setActiveSlide((current) => (current - 1 + workSlides.length) % workSlides.length)
  const nextSlide = () =>
    setActiveSlide((current) => (current + 1) % workSlides.length)

  return (
    <section className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-white text-[#0A1628]">
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-[#B88E39]/10 blur-[130px]" />
        <div className="absolute -right-24 bottom-10 h-[440px] w-[440px] rounded-full bg-[#F5C542]/15 blur-[130px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-[#F7F3EA]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1500px] items-center gap-12 px-5 pb-20 pt-32 sm:px-10 sm:pb-24 sm:pt-36 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-16 lg:pt-32 xl:px-20">
        {/* ── LEFT: TEXT CONTENT ───────────────────────── */}
        <div className="order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14, transition: { duration: 0.22, ease: 'easeIn' } }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-5 flex items-center gap-3 text-[10px] font-extrabold tracking-[0.3em] text-[#B88E39] sm:text-xs sm:tracking-[0.36em]">
                <span className="h-px w-10 bg-[#B88E39]" />
                OUR WORK · BHAGALPUR, BIHAR
              </p>

              <h1 className="font-heading text-left text-[clamp(2.5rem,6.2vw,4.8rem)] font-black leading-[1.02] tracking-[-0.03em] text-[#0A1628]">
                <span className="block text-[#0A1628]">{slide.lineOne}</span>
                <span className="heading-script mt-2 block text-[#B88E39] text-[1.08em] leading-[1.02]">
                  {slide.highlight}
                </span>
              </h1>

              <p className="font-noto-serif mt-6 max-w-[540px] text-left text-[13px] leading-7 text-[#3B4757] sm:text-base sm:leading-8">
                {slide.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#portfolio"
                  className="site-button site-button--primary group inline-flex min-w-[175px] items-center justify-center gap-2 sm:min-w-[205px]"
                >
                  Explore Projects
                  <ArrowDown
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-y-1"
                  />
                </a>
                <Link
                  to="/contact"
                  className="site-button site-button--light-outline group inline-flex min-w-[175px] items-center justify-center gap-2 sm:min-w-[205px]"
                >
                  Get a Quote
                  <ArrowUpRight
                    size={17}
                    className="text-[#B88E39] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>
              </div>

              <p className="mt-6 flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-[#5B6675] sm:text-xs">
                <MapPin size={14} className="text-[#B88E39]" />
                BHAGALPUR, BIHAR · SERVING NEARBY AREAS
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Counter + progress dots */}
          <div className="mt-8 flex items-center gap-3 sm:gap-4">
            <span className="font-heading text-xs font-extrabold text-[#B88E39] sm:text-sm">
              0{activeSlide + 1}
              <span className="text-[#9AA5B1]"> / 0{workSlides.length}</span>
            </span>
            <div className="flex items-center gap-1.5 sm:gap-2">
              {workSlides.map((item, index) => (
                <button
                  key={item.image}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show work banner ${index + 1}`}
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

        {/* ── RIGHT: 3D FLOATING IMAGE STAGE ───────────── */}
        <div className="order-1 lg:order-2">
          <div className="relative flex items-center justify-center [perspective:1800px]">
            {/* Ambient gold glow behind 3D card */}
            <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-[#B88E39]/30 via-transparent to-[#F5C542]/25 blur-3xl" />

            {/* 3D tilted card wrapper */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="group relative w-full max-w-[620px] [transform-style:preserve-3d]"
            >
              {/* 3D Extrusion / Depth Base Layer */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] bg-gradient-to-br from-[#B88E39]/80 via-[#D4AF37]/60 to-[#0D273E]/80 opacity-70 blur-[1px] transition-transform duration-700 group-hover:translate-x-4 group-hover:translate-y-4 sm:translate-x-4 sm:translate-y-4"
                style={{ transform: 'translateZ(-55px)' }}
              />

              {/* Secondary thin wireframe 3D plane */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-[#B88E39]/35 transition-transform duration-700 group-hover:-inset-4"
                style={{ transform: 'translateZ(-25px)' }}
              />

              {/* Main 3D Image Card */}
              <div
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.65rem] border border-white/60 bg-[#071321] shadow-[0_35px_70px_-18px_rgba(10,22,40,0.55),0_15px_30px_-10px_rgba(184,142,57,0.28)] transition-all duration-700 ease-out [transform:rotateY(-9deg)_rotateX(4deg)] [transform-style:preserve-3d] group-hover:[transform:rotateY(-3deg)_rotateX(1.5deg)_translateZ(18px)] sm:aspect-[16/11] lg:h-[470px] lg:aspect-auto"
              >
                <AnimatePresence initial={false}>
                  <motion.img
                    key={slide.image}
                    src={slide.image}
                    alt={slide.alt}
                    initial={{ opacity: 0, scale: 1.07 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.9, ease: 'easeInOut' }}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: slide.position }}
                    draggable={false}
                  />
                </AnimatePresence>

                {/* Subtle gloss + bottom gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071321]/65 via-transparent to-white/10" />

                {/* Floating 3D badge (top-left, pops out in Z) */}
                <div
                  className="absolute left-4 top-4 z-10 rounded-full border border-white/30 bg-[#0A1628]/70 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F5C542] shadow-lg backdrop-blur-md"
                  style={{ transform: 'translateZ(45px)' }}
                >
                  123SIGNART · LIVE WORK
                </div>

                {/* Prev / Next arrows inside card (3D lifted) */}
                <div
                  className="absolute bottom-4 right-4 z-10 flex items-center gap-2"
                  style={{ transform: 'translateZ(45px)' }}
                >
                  <button
                    type="button"
                    onClick={previousSlide}
                    aria-label="Previous work banner"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/45 bg-[#0A1628]/75 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628]"
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next work banner"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/45 bg-[#0A1628]/75 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628]"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>

              {/* Floating 3D accent block (bottom-left corner) */}
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 hidden h-20 w-20 rounded-2xl border border-[#F5C542]/50 bg-gradient-to-br from-[#D4AF37] to-[#B88E39] shadow-[0_18px_35px_rgba(184,142,57,0.45)] sm:block"
                style={{ transform: 'translateZ(65px) rotate(-8deg)' }}
              >
                <span className="flex h-full w-full items-center justify-center text-[10px] font-black uppercase tracking-widest text-[#071827]">
                  Premium
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WorkHero