import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Image as ImageIcon,
  X,
} from 'lucide-react'
import { Link } from 'react-router'
import NumberedImage from '../components/gallery/NumberedImage'

const TOTAL_IMAGES = 56
const imageHeights = [
  'aspect-[4/5]',
  'aspect-[5/4]',
  'aspect-[3/4]',
  'aspect-square',
  'aspect-[4/5]',
  'aspect-[4/3]',
  'aspect-[3/4]',
  'aspect-[5/4]',
]

export default function ImagesGallery() {
  const reduceMotion = useReducedMotion()
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const closeLightbox = useCallback(() => setSelectedIndex(null), [])
  const showPrevious = useCallback(() => {
    setSelectedIndex((current) => current === null ? null : (current - 1 + TOTAL_IMAGES) % TOTAL_IMAGES)
  }, [])
  const showNext = useCallback(() => {
    setSelectedIndex((current) => current === null ? null : (current + 1) % TOTAL_IMAGES)
  }, [])

  useEffect(() => {
    if (selectedIndex === null) return
    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedIndex, closeLightbox, showNext, showPrevious])

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F8F6] text-[#0D273E]">
      <style>{`
        .gallery-project-cta__label {
          display: inline-block;
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
          opacity: 1 !important;
          visibility: visible !important;
        }

        .gallery-project-cta__icon {
          color: #F5C542 !important;
          stroke: #F5C542 !important;
          opacity: 1 !important;
          visibility: visible !important;
        }

        .gallery-project-cta:hover .gallery-project-cta__label {
          color: #0D273E !important;
          -webkit-text-fill-color: #0D273E !important;
        }

        .gallery-project-cta:hover .gallery-project-cta__icon {
          color: #0D273E !important;
          stroke: #0D273E !important;
        }
      `}</style>
      <section className="relative px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-14">
        <div className="pointer-events-none absolute -right-36 top-10 -z-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[110px]" />
        <div className="pointer-events-none absolute -left-40 top-[30rem] -z-0 h-96 w-96 rounded-full bg-[#0D273E]/[0.045] blur-[110px]" />

        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto mb-11 grid max-w-[1440px] items-end gap-7 md:grid-cols-[1.15fr_.85fr] md:gap-12 lg:mb-14"
        >
          <div>
            <p className="mb-5 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.3em] text-[#A77A25] sm:text-[10px]">
              <span className="h-px w-8 bg-[#B88E39]" />
              123SIGNART · IMAGE ARCHIVE
            </p>
            <h1 className="font-heading text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.045em] text-[#0D273E]">
              Beyond Signage.
              <br />
              <span className="heading-script mt-1 text-[#B88E39]">Pure Craft.</span>
            </h1>
          </div>

          <div className="flex flex-col gap-5 md:items-end md:text-right">
            <p className="max-w-md font-noto-serif text-xs leading-7 text-slate-500 sm:text-sm">
              A visual collection of the signs, details, materials and creative work
              that bring every brand to life.
            </p>
            <div className="flex items-center gap-3 md:justify-end">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B88E39]/30 bg-white text-[#A77A25]">
                <ImageIcon size={17} />
              </span>
              <div className="text-left">
                <p className="font-heading text-xl leading-none text-[#0D273E]">56</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">Visual stories</p>
              </div>
            </div>
          </div>
        </motion.header>

        <div className="relative z-10 mx-auto max-w-[1440px] columns-2 gap-3 sm:columns-2 sm:gap-4 md:columns-3 lg:columns-4 lg:gap-5 2xl:columns-5">
          {Array.from({ length: TOTAL_IMAGES }, (_, index) => {
            const imageNumber = index + 1
            const heightClass = imageHeights[(index * 5 + 2) % imageHeights.length]
            return (
              <motion.button
                key={imageNumber}
                type="button"
                onClick={() => setSelectedIndex(index)}
                initial={reduceMotion ? false : { opacity: 0, y: 42 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.62, delay: (index % 8) * 0.035, ease: [0.22, 1, 0.36, 1] }}
                aria-label={`Open gallery image ${imageNumber}`}
                className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-[1.1rem] border border-[#0D273E]/[0.08] bg-white p-1 text-left shadow-[0_8px_24px_rgba(13,39,62,0.055)] transition-all duration-500 hover:-translate-y-1 hover:border-[#B88E39]/45 hover:shadow-[0_18px_36px_rgba(13,39,62,0.14)] sm:mb-4 sm:rounded-[1.35rem] sm:p-1.5 lg:mb-5"
              >
                <div className={`relative overflow-hidden rounded-[0.85rem] bg-[#E9EAEB] ${heightClass}`}>
                  <NumberedImage
                    index={imageNumber}
                    alt={`123SIGNART signage and branding gallery image ${imageNumber}`}
                    className="h-full w-full object-cover grayscale-[78%] contrast-[1.04] transition-all duration-700 ease-out group-hover:scale-[1.045] group-hover:grayscale-0"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071421]/25 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-10" />
                  <div className="pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full border border-white/70 bg-white/80 text-[#0D273E] opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto mt-12 flex max-w-[1440px] flex-col items-center justify-between gap-5 border-t border-[#0D273E]/10 pt-7 text-center sm:mt-16 sm:flex-row sm:text-left"
        >
          <p className="font-noto-serif text-xs text-slate-500">Have a project in mind? Let’s make it stand out.</p>
          <Link
            to="/contact"
            className="site-button site-button--secondary gallery-project-cta group relative z-20 inline-flex min-h-[52px] min-w-[220px] items-center justify-center gap-3 rounded-full bg-[#0D273E] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#B88E39]"
          >
            <span className="gallery-project-cta__label">Start a project</span>
            <ArrowUpRight
              size={16}
              className="gallery-project-cta__icon shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </motion.div>
      </section>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            key="image-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050B13]/95 p-3 backdrop-blur-xl sm:p-6"
            onClick={closeLightbox}
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.975 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.985 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Image preview"
              className="relative flex h-full max-h-[92vh] w-full max-w-[1320px] items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <NumberedImage
                key={selectedIndex}
                index={selectedIndex + 1}
                alt={`123SIGNART gallery image ${selectedIndex + 1}`}
                loading="eager"
                className="max-h-[82vh] max-w-full rounded-xl object-contain shadow-[0_25px_90px_rgba(0,0,0,.5)] sm:max-h-[88vh]"
              />
              <button type="button" onClick={closeLightbox} aria-label="Close image viewer" className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:rotate-90 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628] sm:right-0 sm:top-0">
                <X size={21} />
              </button>
              <button type="button" onClick={showPrevious} aria-label="Previous image" className="absolute left-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#0A1628]/65 text-white shadow-xl backdrop-blur-md transition hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628] sm:left-3 sm:h-14 sm:w-14">
                <ArrowLeft size={21} />
              </button>
              <button type="button" onClick={showNext} aria-label="Next image" className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#0A1628]/65 text-white shadow-xl backdrop-blur-md transition hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628] sm:right-3 sm:h-14 sm:w-14">
                <ArrowRight size={21} />
              </button>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-[#0A1628]/75 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-white/85 backdrop-blur-md">
                {String(selectedIndex + 1).padStart(2, '0')} / {TOTAL_IMAGES}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
