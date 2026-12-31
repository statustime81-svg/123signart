import { motion, useReducedMotion, type Variants } from 'motion/react'
import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { workVideos } from '../data/workVideos'
import WorkVideoCard from '../components/gallery/WorkVideoCard'
import { workVideoCardVariants } from '../components/gallery/workVideoCardVariants'

const galleryVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.075, delayChildren: 0.12 },
  },
}

export default function WorkVideos() {
  const reduceMotion = useReducedMotion()

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F8F6] text-[#0D273E]">
      <section className="relative isolate px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-10">
        <div className="pointer-events-none absolute -right-32 top-12 -z-10 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[100px]" />
        <div className="pointer-events-none absolute -left-32 bottom-10 -z-10 h-80 w-80 rounded-full bg-[#0D273E]/[0.05] blur-[100px]" />

        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-9 max-w-6xl text-center sm:mb-12"
        >
          <Link
            to="/"
            className="site-button site-button--outline mb-6 inline-flex items-center gap-2 rounded-full border border-[#0D273E]/15 bg-white px-4 py-2 text-[10px] font-bold tracking-[0.12em] text-[#0D273E] shadow-sm transition hover:-translate-y-0.5 hover:border-[#B88E39] hover:text-[#A77A25]"
          >
            <ArrowLeft size={14} /> BACK TO HOME
          </Link>

          <p className="mb-3 text-[10px] font-extrabold tracking-[0.32em] text-[#A77A25] sm:text-xs">
            THE 123SIGNART FILM ROOM
          </p>
          <h1 className="font-heading text-5xl leading-[0.95] text-[#0D273E] sm:text-6xl lg:text-7xl">
            Work in{' '}
            <span className="heading-script text-[#B88E39]">Motion.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl font-noto-serif text-xs leading-7 text-slate-500 sm:text-sm">
            Explore our signage work in motion.
          </p>
          <div className="mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-[#B88E39] to-transparent" />
        </motion.header>

        <motion.div
          variants={galleryVariants}
          initial={reduceMotion ? false : 'hidden'}
          animate="visible"
          className="mx-auto grid max-w-[1260px] grid-cols-2 justify-items-center gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8 2xl:grid-cols-5"
        >
          {workVideos.map((video) => (
            <WorkVideoCard
              key={video.id}
              video={video}
              compact={false}
            />
          ))}
        </motion.div>

        <motion.div
          variants={workVideoCardVariants}
          initial={reduceMotion ? false : 'hidden'}
          whileInView={reduceMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-14 text-center sm:mt-16"
        >
          <p className="font-heading text-2xl text-[#0D273E] sm:text-3xl">
            Every detail tells a story.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Need signage for your brand?
          </p>
          <Link
            to="/contact"
            className="site-button site-button--primary mt-5 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5C542] px-7 py-3.5 text-xs font-bold text-[#0A1628] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(212,175,55,.25)]"
          >
            DISCUSS YOUR PROJECT
          </Link>
        </motion.div>
      </section>
    </main>
  )
}
