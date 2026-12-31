import { ArrowDown, ArrowUpRight, Sparkles, MapPin } from 'lucide-react'

function ContactHero() {
  return (
    <section className="relative isolate overflow-hidden bg-white px-5 py-20 sm:px-8 md:px-12 md:py-24 lg:px-20">
      <style>{`
        @keyframes contactReveal {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes contactFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes contactLine {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        .contact-reveal {
          opacity: 0;
          animation: contactReveal .8s ease forwards;
        }

        .contact-float {
          animation: contactFloat 7s ease-in-out infinite;
        }

        .contact-line {
          transform-origin: left;
          animation: contactLine 1s ease .4s both;
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-reveal,
          .contact-float,
          .contact-line {
            opacity: 1;
            animation: none;
            transform: none;
          }
        }
      `}</style>

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-40 h-[420px] w-[420px] rounded-full border border-[#B88E39]/15" />
      <div className="contact-float pointer-events-none absolute -right-16 -top-24 h-[300px] w-[300px] rounded-full border border-[#B88E39]/20" />
      <div className="pointer-events-none absolute right-20 top-24 h-52 w-52 rounded-full bg-[#B88E39]/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-40 bg-gradient-to-r from-[#B88E39] to-transparent" />

      <div className="relative mx-auto grid max-w-[1450px] items-end gap-12 lg:grid-cols-[1fr_auto]">
        <div>
          <div className="contact-reveal mb-7 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#B88E39]" />
            <span className="text-[10px] font-extrabold tracking-[.35em] text-[#B88E39]">
              GET IN TOUCH
            </span>
          </div>

          <h1 className="contact-reveal max-w-5xl text-[clamp(3.5rem,8vw,7.5rem)] font-black uppercase leading-[.9] tracking-[-.065em] text-[#0D273E]">
            Let's Create
            <span className="heading-script block text-[#B88E39]">
              Something Bold.
            </span>
          </h1>

          <div className="contact-line mt-8 h-[3px] w-28 bg-[#B88E39]" />

          <p className="contact-reveal mt-7 max-w-xl text-sm leading-8 text-slate-500 md:text-base">
            Have a signage or branding project in mind? Tell us
            what you are looking for. Our team is ready to turn
            your ideas into something remarkable.
          </p>
        </div>

        <div className="contact-reveal relative z-10 flex flex-col gap-6 lg:items-end">
          <div className="flex items-center gap-3 rounded-full border border-[#B88E39]/20 bg-[#F8F8F6] px-5 py-3">
            <Sparkles size={17} className="text-[#B88E39]" />
            <span className="text-[10px] font-extrabold tracking-[.18em] text-[#0D273E]">
              LET'S BUILD YOUR BRAND
            </span>
          </div>

          <a
            href="#enquiry-form"
            className="site-button site-button--secondary group inline-flex items-center gap-4 rounded-sm bg-[#0D273E] px-7 py-5 text-xs font-extrabold tracking-[.16em] text-white shadow-lg shadow-[#0D273E]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#B88E39] hover:shadow-xl"
          >
            DISCUSS YOUR PROJECT
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>

      <div className="relative mx-auto mt-16 flex max-w-[1450px] items-center justify-between border-t border-[#0D273E]/10 pt-6">
        <span className="text-[9px] font-bold tracking-[.25em] text-slate-400">
          123SIGNART / CONTACT
        </span>

        <div className="flex flex-wrap items-center justify-end gap-4">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Bhagalpur%2C+Bihar%2C+India"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[9px] font-bold tracking-[.12em] text-[#A77A25] transition-colors hover:text-[#0D273E]"
          >
            <MapPin size={14} />
            BHAGALPUR, BIHAR
          </a>
          <div className="flex items-center gap-3 text-[9px] font-extrabold tracking-[.2em] text-[#0D273E]">
            START A CONVERSATION
            <ArrowDown size={15} className="text-[#B88E39]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactHero