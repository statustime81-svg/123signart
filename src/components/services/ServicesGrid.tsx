import { useState } from 'react'
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react'
import { Link } from 'react-router'
import { services } from '../../data/services'
import { serviceDetails } from '../../data/serviceDetails'

const IMAGE_EXTENSIONS = ['webp', 'jpg', 'jpeg', 'png', 'avif'] as const

type ServiceCardImageProps = {
  imageNumber: number
  alt: string
}

function ServiceCardImage({ imageNumber, alt }: ServiceCardImageProps) {
  const [extensionIndex, setExtensionIndex] = useState(0)
  const [failed, setFailed] = useState(false)

  const imageSrc = `/images/img/img${imageNumber}.${IMAGE_EXTENSIONS[extensionIndex]}`

  return (
    <div className="relative h-[92px] w-[92px] shrink-0 overflow-hidden rounded-xl bg-[#E9EDF0] sm:h-[104px] sm:w-[104px]">
      {!failed ? (
        <img
          src={imageSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          onError={() => {
            if (extensionIndex < IMAGE_EXTENSIONS.length - 1) {
              setExtensionIndex((current) => current + 1)
            } else {
              setFailed(true)
            }
          }}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br from-[#E9EDF0] to-[#D8DEE4] text-[#0D273E]/45">
          <ImageIcon size={20} />
          <span className="text-[8px] font-semibold tracking-wide">IMAGE MISSING</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0D273E]/15 via-transparent to-white/10" />
    </div>
  )
}

function ServicesGrid() {
  return (
    <section id="all-services" className="bg-[#F8F8F6] px-5 py-16 sm:px-8 md:px-12 md:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-9 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="mb-3 flex items-center gap-3 text-[9px] font-extrabold tracking-[0.28em] text-[#A77A25] sm:text-[10px]">
              <span className="h-px w-8 bg-[#B88E39]" />
              OUR SERVICES
            </p>
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-0.035em] text-[#0D273E] sm:text-4xl md:text-5xl">
              COMPLETE SIGNAGE &amp; BRANDING{' '}
              <span className="heading-script text-[#B88E39]">SOLUTIONS.</span>
            </h2>
          </div>

          <p className="max-w-sm font-noto-serif text-xs leading-6 text-slate-500 sm:text-sm sm:leading-7">
            Explore our complete range of creative signage, printing and fabrication solutions designed to make your brand stand out.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
          {services.map((service, index) => {
            const detail = serviceDetails.find((item) => item.title === service.title)
            const destination = detail ? `/services/${detail.slug}` : '/contact'

            return (
              <Link
                key={service.id}
                to={destination}
                className="group relative flex min-h-[148px] items-center gap-3 overflow-hidden rounded-2xl border border-[#0D273E]/[0.07] bg-white p-3 shadow-[0_6px_22px_rgba(13,39,62,0.045)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#B88E39]/55 hover:shadow-[0_18px_38px_rgba(13,39,62,0.12)] sm:gap-4 sm:p-4"
              >
                <ServiceCardImage
                  imageNumber={index + 1}
                  alt={`${service.title} signage project by 123SIGNART`}
                />

                <div className="min-w-0 flex-1 py-1">
                  <p className="mb-1.5 text-[8px] font-extrabold uppercase tracking-[0.2em] text-[#A77A25] sm:text-[9px]">
                    {service.category}
                  </p>

                  <h3 className="line-clamp-2 font-heading text-[14px] font-bold leading-snug text-[#0D273E] transition-colors duration-300 group-hover:text-[#A77A25] sm:text-base">
                    {service.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 font-noto-serif text-[10px] leading-[1.55] text-slate-500 sm:text-[11px]">
                    {service.description}
                  </p>

                  <span className="mt-3 inline-flex items-center gap-2 text-[8px] font-extrabold tracking-[0.15em] text-[#0D273E] sm:text-[9px]">
                    EXPLORE SERVICE
                    <span className="h-px w-5 origin-left bg-[#B88E39] transition-all duration-300 group-hover:w-9" />
                  </span>
                </div>

                <span className="absolute right-3 top-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#B88E39]/30 bg-[#FBF7EC] text-[#A77A25] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#0D273E] group-hover:bg-[#0D273E] group-hover:text-[#F5C542] sm:right-4 sm:top-4 sm:h-8 sm:w-8">
                  <ArrowUpRight size={15} strokeWidth={2} />
                </span>

                <span className="pointer-events-none absolute bottom-0 left-4 h-[2px] w-0 bg-gradient-to-r from-[#B88E39] to-[#F5C542] transition-all duration-500 group-hover:w-[calc(100%-2rem)]" />
              </Link>
            )
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#0D273E]/10 pt-7 sm:flex-row">
          <p className="font-noto-serif text-[11px] text-slate-500 sm:text-xs">
            Have a unique signage idea? Let’s bring it to life.
          </p>
          <Link
            to="/contact"
            className="group inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-[#0D273E] px-6 py-3 text-[9px] font-extrabold tracking-[0.15em] text-white shadow-[0_8px_20px_rgba(13,39,62,0.14)] transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-r hover:from-[#B88E39] hover:to-[#F5C542] hover:text-[#0D273E] hover:shadow-[0_12px_25px_rgba(184,142,57,0.24)] sm:text-[10px]"
          >
            DISCUSS YOUR PROJECT
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ServicesGrid
