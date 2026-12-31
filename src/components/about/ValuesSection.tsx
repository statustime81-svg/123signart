import {
  Lightbulb,
  Target,
  Award,
  Layers3,
} from 'lucide-react'

const values = [
  {
    number: '01',
    title: 'Creative Thinking',
    description:
      'We focus on creative ideas that make business signage visually distinctive.',
    icon: Lightbulb,
  },
  {
    number: '02',
    title: 'Attention to Detail',
    description:
      'Every design element matters when creating impactful visual branding.',
    icon: Target,
  },
  {
    number: '03',
    title: 'Quality Focus',
    description:
      'We aim for a professional finish across signage and printing solutions.',
    icon: Award,
  },
  {
    number: '04',
    title: 'Custom Solutions',
    description:
      'Different businesses need different signage and branding approaches.',
    icon: Layers3,
  },
]

function ValuesSection() {
  return (
    <section className="bg-white py-24 px-5 md:px-12 lg:px-20">

      <div className="max-w-3xl mb-16">

        <p className="text-[#B88E39] text-sm font-bold tracking-[0.3em] uppercase mb-5">
          What Drives Us
        </p>

        <h2 className="text-[#0D273E] text-4xl md:text-6xl font-black leading-tight">
          Our Values Define
          <span className="heading-script text-[#B88E39]"> Our Work.</span>
        </h2>

      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {values.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.number}
              className="group bg-white p-8 min-h-[290px] border border-slate-100 shadow-[0_8px_28px_rgba(13,39,62,.035)] hover:bg-[#0D273E] hover:-translate-y-2 transition-all duration-500"
            >

              <div className="flex justify-between items-center">

                <span className="text-[#B88E39] text-sm font-bold">
                  {item.number}
                </span>

                <Icon
                  size={27}
                  strokeWidth={1.5}
                  className="text-[#B88E39] group-hover:scale-110 transition-transform duration-300"
                />

              </div>

              <h3 className="text-[#0D273E] text-xl font-bold mt-12 group-hover:text-white transition-colors">
                {item.title}
              </h3>

              <p className="text-gray-500 text-sm leading-7 mt-4 group-hover:text-white/60 transition-colors">
                {item.description}
              </p>

            </div>
          )
        })}

      </div>
    </section>
  )
}

export default ValuesSection