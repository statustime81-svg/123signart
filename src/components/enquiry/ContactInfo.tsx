import {
  Phone,
  MessageCircle,
  Clock,
  ArrowUpRight,
  Headphones,
  MapPin,
  ExternalLink,
} from 'lucide-react'

const contactDetails = [
  {
    icon: Phone,
    title: 'Call Us',
    value: '+91 9631902929',
    link: 'tel:+919631902929',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    value: 'Chat with our team',
    link: 'https://wa.me/919631902929',
  },
]

function ContactInfo() {
  return (
    <div className="relative h-full overflow-hidden rounded-2xl bg-[#0D273E] p-7 text-white shadow-[0_20px_60px_rgba(13,39,62,.14)] sm:p-9 md:p-10">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#B88E39]/15" />
      <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#B88E39]/10" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#B88E39]/10 blur-[90px]" />

      <div className="relative z-10">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[2px] w-9 bg-[#B88E39]" />
          <p className="text-[10px] font-extrabold tracking-[.3em] text-[#D4AF65]">
            CONTACT DETAILS
          </p>
        </div>

        <h2 className="text-3xl font-black leading-tight sm:text-4xl">
          Let's Talk
          <br />
          About Your
          <span className="heading-script text-[#D4AF65]"> Project.</span>
        </h2>

        <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
          Have questions or need a custom signage solution?
          Connect with our team and let's discuss your requirements.
        </p>

        <div className="mt-10 space-y-4">
          {contactDetails.map((item) => {
            const Icon = item.icon
            const isWhatsApp = item.title === 'WhatsApp'

            return (
              <a
                key={item.title}
                href={item.link}
                target={isWhatsApp ? '_blank' : undefined}
                rel={isWhatsApp ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88E39]/50 hover:bg-white/[0.08]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#B88E39]/40 bg-[#B88E39]/10 text-[#D4AF65] transition-all duration-300 group-hover:bg-[#B88E39] group-hover:text-white">
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-[10px] font-bold tracking-wider text-white/40">
                    {item.title.toUpperCase()}
                  </p>
                  <p className="break-words text-sm font-semibold text-white">
                    {item.value}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-[#D4AF65] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            )
          })}
        </div>

        {/* Bhagalpur service-area map (city-level; no street address is assumed). */}
        <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
          <div className="flex items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#B88E39]/35 bg-[#B88E39]/10 text-[#D4AF65]">
                <MapPin size={19} />
              </span>
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#D4AF65]">
                  SERVICE AREA
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Bhagalpur, Bihar, India
                </p>
              </div>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Bhagalpur%2C+Bihar%2C+India"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Bhagalpur on Google Maps"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#D4AF65] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0D273E]"
            >
              <ExternalLink size={16} />
            </a>
          </div>
          <iframe
            title="Map of Bhagalpur, Bihar"
            src="https://www.google.com/maps?q=Bhagalpur%2C%20Bihar%2C%20India&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-40 w-full border-0 bg-white"
          />
          <a
            href="https://www.google.com/maps/search/?api=1&query=Bhagalpur%2C+Bihar%2C+India"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 px-4 py-3 text-xs font-bold text-[#D4AF65] transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            Open Bhagalpur on Google Maps
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="mt-9 border-t border-white/10 pt-7">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#B88E39]/10 text-[#D4AF65]">
              <Clock size={20} />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                Business Enquiries
              </p>
              <p className="mt-1 text-xs leading-5 text-white/45">
                Get in touch for project discussions and custom requirements.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
          <Headphones size={17} className="text-[#D4AF65]" />
          <span className="text-[9px] font-bold tracking-[.2em] text-white/45">
            WE'RE HERE TO HELP YOU
          </span>
        </div>
      </div>
    </div>
  )
}

export default ContactInfo