
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { SITE_CONTACT } from '../../data/site'

function FAQCTA() {
  return (
    <section className="bg-[#0D273E] px-6 py-20 text-white md:px-12 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold tracking-[0.3em] text-[#B88E39]">
            STILL HAVE QUESTIONS?
          </p>

          <h2 className="mt-5 max-w-2xl text-3xl font-extrabold leading-tight md:text-5xl">
            Let's talk about your
            <br />
            <span className="heading-script text-[#B88E39]">next project.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-white/60">
            Share your requirements with us and start a conversation
            about your signage needs.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            to="/contact"
            className="site-button site-button--primary inline-flex items-center gap-3 bg-[#B88E39] px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#0D273E]"
          >
            Contact Us
            <ArrowUpRight size={18} />
          </Link>

          <a
            href={SITE_CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="site-button site-button--light-outline inline-flex items-center gap-3 border border-white/25 px-7 py-4 text-sm font-bold text-white transition hover:border-[#B88E39] hover:text-[#B88E39]"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export default FAQCTA
