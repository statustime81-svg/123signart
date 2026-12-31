import { ArrowDown } from 'lucide-react'
import { Link } from 'react-router'

function AboutHero() {
  return (
    <section className="relative min-h-[480px] bg-[#0D273E] flex items-center overflow-hidden px-5 md:px-12 lg:px-20">

      <div className="absolute -right-20 -top-32 w-[450px] h-[450px] rounded-full border border-white/10" />
      <div className="absolute -right-10 -top-20 w-[350px] h-[350px] rounded-full border border-[#B88E39]/30" />

      <div className="relative z-10 max-w-5xl py-24">

        <p className="text-[#B88E39] text-sm font-bold tracking-[0.35em] uppercase mb-6">
          About 123SIGNART
        </p>

        <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-black leading-[1.05]">
          We Make
          <span className="heading-script block text-[#B88E39]">Brands Visible.</span>
        </h1>

        <p className="text-white/65 text-base md:text-lg max-w-xl mt-8 leading-8">
          Creative signage, printing and branding solutions that help
          businesses make a strong visual impression.
        </p>

        <div className="flex flex-wrap gap-4 mt-9">

          <Link
            to="/services"
            className="site-button site-button--primary bg-[#B88E39] text-white px-7 py-4 font-bold text-sm hover:bg-white hover:text-[#0D273E] transition-all duration-300"
          >
            EXPLORE SERVICES
          </Link>

          <Link
            to="/contact"
            className="site-button site-button--light-outline border border-white/30 text-white px-7 py-4 font-bold text-sm hover:bg-white hover:text-[#0D273E] transition-all duration-300"
          >
            CONTACT US
          </Link>

        </div>
      </div>

      <div className="absolute bottom-8 right-10 hidden md:flex items-center gap-3 text-white/50 text-xs tracking-widest">
        SCROLL TO EXPLORE
        <ArrowDown size={16} className="text-[#B88E39] animate-bounce" />
      </div>

    </section>
  )
}

export default AboutHero