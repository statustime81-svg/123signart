import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

function CompanyIntro() {
  return (
    <section className="py-24 md:py-32 px-5 md:px-12 lg:px-20 bg-white">

      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>

          <p className="text-[#B88E39] text-sm font-bold tracking-[0.3em] uppercase mb-5">
            Who We Are
          </p>

          <h2 className="text-[#0D273E] text-4xl md:text-6xl font-black leading-tight">
            Creativity Meets
            <span className="heading-script text-[#B88E39]"> Craftsmanship.</span>
          </h2>

          <p className="text-gray-500 leading-8 mt-7">
            123SIGNART focuses on signage, digital printing and
            customised branding solutions for businesses.
          </p>

          <p className="text-gray-500 leading-8 mt-4">
            From attractive sign boards to acrylic letters and
            customised displays, our goal is to turn business
            identity into impactful visual communication.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 mt-9 text-[#0D273E] font-bold border-b-2 border-[#B88E39] pb-2 hover:gap-5 transition-all duration-300"
          >
            LET'S WORK TOGETHER
            <ArrowUpRight size={20} />
          </Link>

        </div>

        {/* Right Visual */}
        <div className="relative">

          <div className="bg-[#0D273E] min-h-[420px] p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">

            <div className="absolute -right-20 -bottom-20 w-72 h-72 border border-[#B88E39]/30 rounded-full" />

            <div className="relative z-10">
              <p className="text-[#B88E39] tracking-[0.3em] text-xs font-bold">
                OUR APPROACH
              </p>

              <h3 className="text-white text-4xl md:text-5xl font-black mt-8 leading-tight">
                Design.
                <br />
                Create.
                <br />
                <span className="heading-script text-[#B88E39]">Deliver.</span>
              </h3>
            </div>

            <div className="relative z-10 border-t border-white/20 pt-6 mt-12">
              <p className="text-white/60 text-sm leading-7">
                Bringing ideas to life through creative signage
                and customised branding solutions.
              </p>
            </div>

          </div>

          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-[#B88E39]" />

        </div>

      </div>
    </section>
  )
}

export default CompanyIntro