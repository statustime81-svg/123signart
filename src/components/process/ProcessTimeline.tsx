
import {
  MessageCircle,
  PencilRuler,
  Settings,
  CheckCircle2,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Understand Your Requirements',
    description:
      'We start by understanding your business, signage needs, preferred style, dimensions and project expectations.',
    label: 'DISCOVERY',
    Icon: MessageCircle,
  },
  {
    number: '02',
    title: 'Design & Planning',
    description:
      'Based on your requirements, the design concept, layout, material preferences and project details are discussed.',
    label: 'CREATIVE PLANNING',
    Icon: PencilRuler,
  },
  {
    number: '03',
    title: 'Fabrication & Production',
    description:
      'After the design and specifications are confirmed, the required printing, cutting or fabrication work is carried out.',
    label: 'PRODUCTION',
    Icon: Settings,
  },
  {
    number: '04',
    title: 'Final Checking & Handover',
    description:
      'The completed work is checked against the agreed requirements before the final handover or installation arrangement.',
    label: 'COMPLETION',
    Icon: CheckCircle2,
  },
]

function ProcessTimeline() {
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.3em] text-[#B88E39]">
            OUR WORKFLOW
          </p>

          <h2 className="font-heading mt-5 text-3xl font-normal leading-tight text-[#0D273E] md:text-5xl">
            A clear process.
            <br />
            <span className="heading-script text-[#B88E39]">A thoughtful result.</span>
          </h2>

          <p className="mt-6 text-sm leading-7 text-slate-500 md:text-base">
            We keep the project journey organised, from the first
            conversation to the final handover.
          </p>
        </div>

        <div className="relative">
          <div className="absolute bottom-8 left-[27px] top-8 hidden w-px bg-[#B88E39]/30 md:block" />

          <div className="space-y-5">
            {steps.map(({ number, title, description, label, Icon }) => (
              <article
                key={number}
                className="group relative grid gap-6 border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88E39] hover:shadow-xl md:grid-cols-[80px_1fr_auto] md:items-center md:gap-10 md:p-9"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#0D273E] text-lg font-extrabold text-[#B88E39] transition-colors duration-300 group-hover:bg-[#B88E39] group-hover:text-white">
                  {number}
                </div>

                <div>
                  <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-[#B88E39]">
                    {label}
                  </p>

                  <h3 className="font-heading text-xl font-normal text-[#0D273E] md:text-2xl">
                    {title}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
                    {description}
                  </p>
                </div>

                <div className="hidden h-16 w-16 items-center justify-center bg-[#F5F6F7] text-[#0D273E] transition-all duration-300 group-hover:bg-[#0D273E] group-hover:text-[#B88E39] md:flex">
                  <Icon size={27} strokeWidth={1.5} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProcessTimeline
