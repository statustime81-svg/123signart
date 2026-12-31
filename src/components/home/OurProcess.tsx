import {
  Lightbulb,
  PencilRuler,
  Settings,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react'

const steps = [
  {
    title: 'Understand',
    description: 'We understand your business, requirements and signage goals.',
    icon: Lightbulb,
    tag: 'DISCOVER',
    image: '/images/card1.png',
    backTitle: 'First, We Listen.',
    backDescription:
      'Every successful signage project starts with understanding your brand.',
    points: [
      'Understanding your business',
      'Discussing your requirements',
      'Planning project goals',
    ],
  },
  {
    title: 'Design',
    description: 'We plan a creative design that represents your brand identity.',
    icon: PencilRuler,
    tag: 'PLAN & CREATE',
    image: '/images/card2.png',
    backTitle: 'Ideas Into Design.',
    backDescription:
      'We transform your ideas into creative concepts that reflect your identity.',
    points: [
      'Creative concept planning',
      'Design and layout preparation',
      'Review and approval',
    ],
  },
  {
    title: 'Create',
    description: 'Your signage project moves into production and fabrication.',
    icon: Settings,
    tag: 'PRODUCTION',
    image: '/images/card3.png',
    backTitle: 'Crafted With Care.',
    backDescription:
      'Our team brings the approved design to life with attention to every detail.',
    points: [
      'Material selection',
      'Precision fabrication',
      'Quality inspection',
    ],
  },
  {
    title: 'Deliver',
    description: 'We complete your project with attention to the final details.',
    icon: CheckCircle2,
    tag: 'FINAL RESULT',
    image: '/images/card4.png',
    backTitle: 'Ready To Be Seen.',
    backDescription:
      'We finish with careful installation and a professional final result.',
    points: [
      'Final finishing checks',
      'Professional installation',
      'Project handover',
    ],
  },
]

function OurProcess() {
  return (
    <section className="relative overflow-hidden bg-white py-20 text-[#0D273E] md:py-24">
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#C5A04B]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#C5A04B]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        {/* HEADING — Same style as "MADE TO BE SEEN." */}
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-16">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#B88E39]" />
            <p className="text-[11px] font-bold tracking-[0.35em] text-[#B88E39]">
              HOW WE WORK
            </p>
            <span className="h-px w-8 bg-[#B88E39]" />
          </div>

          <h2 className="font-heading text-4xl font-black leading-[1.05] text-[#0D273E] md:text-6xl lg:text-7xl">
            FROM IDEA TO
            <span className="heading-script mt-2 block text-[#B88E39]">
              IMPACT.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#0D273E]/60 md:text-base">
            Every great sign begins with an idea. Our carefully planned
            process transforms your vision into impactful brand experiences.
          </p>
        </div>

        {/* FLIP CARDS */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon

            return (
              <div
                key={step.title}
                tabIndex={0}
                className="group h-[370px] cursor-pointer rounded-2xl outline-none [perspective:1400px] focus-visible:ring-2 focus-visible:ring-[#B88E39]"
              >
                <div className="relative h-full w-full rounded-2xl [transform-style:preserve-3d] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)]">
                  {/* FRONT — FULL CARD IMAGE */}
                  <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[#0D273E]/10 bg-[#0D273E] shadow-[0_12px_35px_rgba(13,39,62,0.12)] [backface-visibility:hidden]">
                    <img
                      src={step.image}
                      alt={`${step.title} signage process`}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* FULL IMAGE CONTRAST OVERLAY */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#071827]/20 via-[#071827]/10 to-[#071827]/90" />

                    {/* TOP TAG + ICON */}
                    <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-white drop-shadow-lg">
                        <span className="h-px w-7 bg-[#D4AF65]" />
                        {step.tag}
                      </span>

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-[#071827]/45 text-[#F0CF7A] shadow-lg backdrop-blur-md">
                        <Icon size={21} strokeWidth={1.6} />
                      </div>
                    </div>

                    {/* TEXT ON TOP OF FULL IMAGE */}
                    <div className="absolute inset-x-5 bottom-5 text-white">
                      <h3 className="font-heading text-2xl font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                        {step.title}
                      </h3>

                      <p className="mt-2 max-w-[95%] text-sm leading-6 text-white/90 drop-shadow-[0_2px_7px_rgba(0,0,0,0.75)]">
                        {step.description}
                      </p>

                      <div className="mt-5 flex items-center justify-between border-t border-white/25 pt-3">
                        <span className="h-[3px] w-12 rounded-full bg-[#D4AF65]" />
                        <span className="text-[9px] font-semibold tracking-widest text-white/75">
                          HOVER TO EXPLORE
                        </span>
                      </div>
                    </div>

                    {/* GOLD HOVER BORDER */}
                    <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-500 group-hover:border-[#D4AF65]/80" />
                  </div>

                  {/* BACK — ORIGINAL HOVER CONTENT PRESERVED */}
                  <div className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-[#B88E39]/50 bg-gradient-to-br from-[#163750] via-[#0D273E] to-[#091D30] p-6 text-white shadow-[0_20px_50px_rgba(13,39,62,0.2)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#C5A04B]/15 blur-3xl" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[10px] font-bold tracking-[0.25em] text-[#D4AF65]">
                        {step.tag}
                      </span>

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5A04B]/15 text-[#D4AF65]">
                        <Icon size={21} />
                      </div>
                    </div>

                    {/* BOTTOM TO TOP TEXT REVEAL — UNCHANGED */}
                    <div className="relative z-10 mt-7 translate-y-12 opacity-0 transition-all delay-200 duration-700 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100">
                      <h3 className="font-heading text-2xl font-bold leading-tight text-[#E6C77F]">
                        {step.backTitle}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-white/70">
                        {step.backDescription}
                      </p>

                      <div className="my-5 h-px w-full bg-gradient-to-r from-[#C5A04B]/70 to-transparent" />

                      <ul className="space-y-3">
                        {step.points.map((point, index) => (
                          <li
                            key={point}
                            style={{ transitionDelay: `${300 + index * 100}ms` }}
                            className="flex translate-y-5 items-start gap-3 text-xs leading-5 text-white/85 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100"
                          >
                            <CheckCircle2
                              size={15}
                              className="mt-0.5 shrink-0 text-[#D4AF65]"
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-10 mt-auto flex items-center justify-between pt-5">
                      <span className="text-[9px] tracking-widest text-white/45">
                        123SIGNART PROCESS
                      </span>

                      <ArrowUpRight size={20} className="text-[#D4AF65]" />
                    </div>

                    <div className="absolute bottom-0 left-0 h-[3px] w-full bg-[#C5A04B] shadow-[0_0_18px_rgba(197,160,75,0.6)]" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* BOTTOM TEXT */}
        <div className="mt-12 flex items-center justify-center gap-4 text-center">
          <span className="h-px w-8 bg-[#B88E39]/50" />
          <p className="text-xs tracking-wide text-[#0D273E]/50">
            From the first conversation to the final installation.
          </p>
          <span className="h-px w-8 bg-[#B88E39]/50" />
        </div>
      </div>
    </section>
  )
}

export default OurProcess