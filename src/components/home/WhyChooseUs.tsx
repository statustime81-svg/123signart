import { Award, Lightbulb, Target, BadgeCheck, ArrowUpRight } from 'lucide-react'

const benefits = [
  {
    icon: Lightbulb,
    title: 'Creative Approach',
    description: 'Fresh ideas and thoughtful designs to make your brand memorable.',
    image: '/images/home/why-creative.webp',
    alt: 'Colourful custom digital print produced for a signage project',
    position: 'center 48%',
  },
  {
    icon: BadgeCheck,
    title: 'Quality Focus',
    description: 'Attention to detail at every stage of your signage project.',
    image: '/images/home/why-quality.webp',
    alt: 'Craft interior signage with detailed acrylic lettering',
    position: 'center 50%',
  },
  {
    icon: Target,
    title: 'Custom Solutions',
    description: 'Solutions designed around your business identity and requirements.',
    image: '/images/home/why-custom.webp',
    alt: 'Custom illuminated Shake Bar storefront sign',
    position: 'center 42%',
  },
  {
    icon: Award,
    title: 'Professional Work',
    description: 'Careful on-site signage installation by an experienced team.',
    image: '/images/home/why-professional.webp',
    alt: 'Technician installing illuminated exterior signage',
    position: 'center 42%',
  },
]

function WhyChooseUs() {
  return (
    <section className="overflow-hidden bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24 xl:gap-28">
          <div className="relative flex h-[320px] items-center justify-center sm:h-[400px] lg:h-[470px]">
            <div className="absolute bottom-10 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#B88E39]/10 blur-[90px]" />
            <img
              src="/images/why-123signart.png"
              alt="123SIGNART professional signage installation and branding work"
              loading="lazy"
              decoding="async"
              className="relative z-10 h-full w-full max-w-[560px] object-contain object-center"
            />
          </div>

          <div className="why-content">
            <p className="mb-4 text-xs font-bold tracking-[0.3em] text-[#B88E39]">
              WHY 123SIGNART
            </p>
            <h2 className="text-4xl font-normal leading-[1.08] text-[#0D273E] md:text-5xl xl:text-6xl">
              MORE THAN
              <br />
              JUST A
              <br />
              <span className="heading-script text-[#B88E39]">SIGNBOARD.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
              Your signage is often the first thing people notice about your business.
              We focus on creating visual solutions that communicate your brand
              with clarity, confidence and craftsmanship.
            </p>
            <div className="mt-7 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0D273E]">
                <Award size={25} className="text-[#B88E39]" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0D273E]">Designed Around Your Brand</p>
                <p className="mt-1 text-xs text-gray-500">Every detail has a purpose.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Compact image cards: the photograph fills the entire card and copy sits on top. */}
        <div className="mx-auto mt-9 grid max-w-[1120px] grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon

            return (
              <article
                key={benefit.title}
                style={{ animationDelay: `${index * 100}ms` }}
                className="why-card group relative isolate h-[220px] overflow-hidden rounded-[16px] border border-[#0D273E]/10 bg-[#0D273E] shadow-[0_8px_24px_rgba(13,39,62,.10)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#B88E39]/70 hover:shadow-[0_18px_36px_rgba(13,39,62,.20)] focus-within:border-[#B88E39]/70 sm:h-[230px] lg:h-[215px]"
              >
                {/* Full-bleed image: no blank or white half of the card. */}
                <img
                  src={benefit.image}
                  alt={benefit.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: benefit.position }}
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Permanent contrast overlay, stronger near the text. */}
                <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#061321]/95 via-[#061321]/38 to-[#061321]/5 transition-all duration-500 group-hover:from-[#061321]/95 group-hover:via-[#061321]/48" />
                <div className="pointer-events-none absolute inset-0 -z-10 bg-[#0D273E]/5 transition-colors duration-500 group-hover:bg-[#0D273E]/15" />

                {/* Icon badge */}
                <div className="absolute left-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/45 bg-white/90 text-[#A77A25] shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#F5C542] group-hover:text-[#0D273E]">
                  <Icon size={17} strokeWidth={1.8} />
                </div>

                {/* Text overlay on the same full-card image */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-4">
                  <h3 className="text-[15px] font-bold leading-5 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,.65)] transition-transform duration-300 group-hover:-translate-y-0.5">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 max-w-[270px] text-[11px] leading-[1.55] text-white/90 drop-shadow-[0_2px_7px_rgba(0,0,0,.8)]">
                    {benefit.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-white/30 pt-2.5 text-[8px] font-bold uppercase tracking-[0.16em] text-[#F4D27B]">
                    <span>123SIGNART QUALITY</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <style>{`
        @keyframes whyRevealUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .why-content { animation: whyRevealUp .7s ease-out both; }
        .why-card { animation: whyRevealUp .65s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .why-content, .why-card { animation: none !important; opacity: 1; }
          .why-card, .why-card img { transition: none !important; }
        }
      `}</style>
    </section>
  )
}

export default WhyChooseUs
