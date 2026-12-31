
import { ArrowDown, ArrowUpRight } from 'lucide-react'

function WorkHero() {
  return (
    <section className="relative isolate flex min-h-[440px] w-full items-center overflow-hidden bg-[#0D273E] text-white md:min-h-[520px] lg:min-h-[560px]">

      {/* Background Image */}
      <img
        src="/images/portfolio/123signart-hero.png"
        alt="123SIGNART premium illuminated signage"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071827]/90 via-[#071827]/65 to-[#071827]/10" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#071827]/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 py-12 sm:px-10 md:py-16 lg:px-16">

        <div className="max-w-2xl">

          {/* Label */}
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-[#C5A04B]" />
            <span className="text-[10px] font-extrabold tracking-[.3em] text-[#E2BD65]">
              OUR PORTFOLIO
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-[clamp(3.2rem,7vw,6rem)] font-black uppercase leading-[.88] tracking-[-.06em]">
            IDEAS
            <br />
            MADE
            <br />
            <span className="heading-script text-[#D4AF65]">VISIBLE.</span>
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-lg text-sm leading-7 text-white/85 md:text-base">
            Explore our signage and branding projects that showcase
            our creativity, craftsmanship and attention to detail.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap gap-3">

            <a
              href="#portfolio"
              className="site-button site-button--primary group inline-flex items-center gap-3 rounded-md bg-[#C5A04B] px-5 py-3.5 text-[10px] font-extrabold tracking-wider text-[#071827] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E0BD65]"
            >
              EXPLORE PROJECTS
              <ArrowDown
                size={16}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </a>

            <a
              href="/contact"
              className="site-button site-button--light-outline group inline-flex items-center gap-3 rounded-md border border-white/60 px-5 py-3.5 text-[10px] font-extrabold tracking-wider text-white transition-all duration-300 hover:border-[#D4AF65] hover:bg-white hover:text-[#0D273E]"
            >
              GET A QUOTE
              <ArrowUpRight size={16} />
            </a>

          </div>
        </div>
      </div>
    </section>
  )
}

export default WorkHero
