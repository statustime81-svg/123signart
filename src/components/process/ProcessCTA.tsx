
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

function ProcessCTA() {
  return (
    <section className="bg-[#B88E39] px-6 py-20 text-center text-white md:px-12 md:py-24">
      <p className="text-xs font-bold tracking-[0.3em] text-white/75">
        YOUR IDEA STARTS HERE
      </p>

      <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
        Ready to bring your signage idea
        <br />
        <span className="heading-script text-[#0D273E]">to life?</span>
      </h2>

      <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/85">
        Tell us about your project and requirements. Let's start
        with a conversation.
      </p>

      <Link
        to="/contact"
        className="site-button site-button--secondary mt-9 inline-flex items-center gap-3 bg-[#0D273E] px-8 py-4 text-sm font-bold text-white transition duration-300 hover:bg-white hover:text-[#0D273E]"
      >
        Start Your Project
        <ArrowUpRight size={18} />
      </Link>
    </section>
  )
}

export default ProcessCTA
