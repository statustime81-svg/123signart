
import HeadingAccent from '../common/HeadingAccent'

interface ServiceDetailHeroProps {
  title: string
  category: string
  description: string
}

function ServiceDetailHero({
  title,
  category,
  description,
}: ServiceDetailHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0D273E] px-6 pb-20 pt-32 text-white md:px-12 md:pb-28 md:pt-40">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#B88E39]/20" />
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#B88E39]/20" />

      <div className="relative mx-auto max-w-7xl">
        <p className="mb-6 text-xs font-bold tracking-[0.35em] text-[#B88E39]">
          {category}
        </p>

        <h1 className="max-w-5xl text-4xl font-extrabold leading-tight md:text-6xl lg:text-7xl">
          <HeadingAccent text={title} />
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
          {description}
        </p>

        <div className="mt-10 h-px w-full bg-white/15" />

        <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-white/50">
          123SIGNART / OUR SERVICES / {title.toUpperCase()}
        </p>
      </div>
    </section>
  )
}

export default ServiceDetailHero
