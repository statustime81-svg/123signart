
import { Link, useParams } from 'react-router'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Layers3,
  ShieldCheck,
  Sparkles,
  Zap,
  Lightbulb,
  Ruler,
  Palette,
} from 'lucide-react'

import { serviceDetails } from '../data/serviceDetails'
import { services } from '../data/services'
import HeadingAccent from '../components/common/HeadingAccent'

const processInfo = [
  {
    icon: Lightbulb,
    title: 'Share Your Idea',
    description:
      'Tell us about your business, design preferences, purpose and signage requirements.',
  },
  {
    icon: Ruler,
    title: 'Planning & Design',
    description:
      'We understand your requirements and prepare the right design, size and material plan.',
  },
  {
    icon: Palette,
    title: 'Production',
    description:
      'Our team carefully creates your signage using suitable materials and professional techniques.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality & Delivery',
    description:
      'We check the final product and coordinate delivery or installation as required.',
  },
]

function ServiceDetail() {
  const { slug } = useParams()

  const service = serviceDetails.find((item) => item.slug === slug)

  if (!service) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-6 text-center">
        <p className="text-xs font-bold tracking-[0.3em] text-[#B88E39]">
          404 — SERVICE NOT FOUND
        </p>

        <h1 className="mt-5 text-4xl font-black text-[#0D273E] md:text-6xl">
          Service not found.
        </h1>

        <p className="mt-4 text-slate-500">
          The service you're looking for may have been moved.
        </p>

        <Link
          to="/services"
          className="site-button site-button--secondary mt-8 inline-flex items-center gap-3 bg-[#0D273E] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#B88E39]"
        >
          <ArrowLeft size={18} />
          Back to Services
        </Link>
      </section>
    )
  }

  const matchingService = services.find(
    (item) => item.title === service.title
  )

  const relatedServices = serviceDetails
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3)

  const serviceImage =
    matchingService?.image || '/images/services/flex-printing.png'

  return (
    <main className="overflow-hidden bg-white text-[#0D273E]">
      <style>{`
        @keyframes serviceReveal {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes serviceFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .service-reveal {
          animation: serviceReveal .8s ease both;
        }

        .service-delay-1 {
          animation-delay: .15s;
        }

        .service-delay-2 {
          animation-delay: .3s;
        }

        .service-float {
          animation: serviceFloat 6s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .service-reveal,
          .service-float {
            animation: none;
          }
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-32 top-0 h-[450px] w-[450px] rounded-full bg-[#B88E39]/[0.06] blur-[100px]" />

        <div className="relative mx-auto max-w-[1450px] px-6 pb-16 pt-8 sm:px-10 md:pb-20 md:pt-12 lg:px-16">
          {/* Breadcrumb */}
          <div className="mb-12 flex flex-wrap items-center gap-2 text-[10px] font-bold tracking-[0.15em] text-slate-400">
            <Link to="/" className="transition hover:text-[#B88E39]">
              HOME
            </Link>

            <ChevronRight size={12} />

            <Link to="/services" className="transition hover:text-[#B88E39]">
              SERVICES
            </Link>

            <ChevronRight size={12} />

            <span className="text-[#B88E39]">
              {service.title.toUpperCase()}
            </span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            {/* Left Content */}
            <div>
              <div className="service-reveal mb-6 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#B88E39]" />

                <span className="text-[10px] font-extrabold tracking-[0.3em] text-[#B88E39]">
                  {service.category}
                </span>
              </div>

              <h1 className="service-reveal service-delay-1 max-w-2xl text-[clamp(2.8rem,6vw,5.7rem)] font-black leading-[1.02] tracking-[-0.055em] text-[#0D273E]">
                <HeadingAccent text={service.title} />
              </h1>

              <p className="service-reveal service-delay-2 mt-7 max-w-xl text-sm leading-8 text-slate-500 md:text-base">
                {service.description}
              </p>

              <div className="service-reveal service-delay-2 mt-9 flex flex-wrap gap-4">
                <a
                  href="#service-overview"
                  className="site-button site-button--primary group inline-flex items-center gap-4 bg-[#B88E39] px-6 py-4 text-[11px] font-extrabold tracking-wider text-white transition duration-300 hover:-translate-y-1 hover:bg-[#0D273E] hover:shadow-xl"
                >
                  EXPLORE SERVICE

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>

                <Link
                  to="/contact"
                  className="site-button site-button--outline group inline-flex items-center gap-4 border border-[#0D273E]/20 px-6 py-4 text-[11px] font-extrabold tracking-wider text-[#0D273E] transition duration-300 hover:-translate-y-1 hover:border-[#B88E39] hover:bg-[#0D273E] hover:text-white"
                >
                  GET A QUOTE

                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="service-reveal service-delay-1 relative">
              <div className="absolute inset-8 rounded-full bg-[#B88E39]/15 blur-[80px]" />

              <div className="service-float relative rounded-2xl border border-[#B88E39]/20 bg-[#F8F8F6] p-3 shadow-[0_25px_70px_rgba(13,39,62,0.10)]">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={serviceImage}
                    alt={`${service.title} by 123SIGNART`}
                    className="h-[280px] w-full object-cover sm:h-[390px] lg:h-[430px]"
                    fetchPriority="high"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D273E]/70 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-lg border border-white/20 bg-[#0D273E]/90 p-4 backdrop-blur-lg">
                    <div>
                      <p className="text-[9px] font-bold tracking-[0.2em] text-[#D4AF37]">
                        123SIGNART
                      </p>

                      <p className="mt-1 text-sm font-bold text-white">
                        Creative Signage Solutions
                      </p>
                    </div>

                    <Sparkles className="text-[#D4AF37]" size={23} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Points */}
          <div className="mt-16 grid gap-6 border-t border-[#0D273E]/10 pt-8 sm:grid-cols-3">
            {[
              {
                icon: Layers3,
                title: 'Custom Solutions',
                text: 'Made around your brand',
              },
              {
                icon: ShieldCheck,
                title: 'Quality Focused',
                text: 'Attention to every detail',
              },
              {
                icon: Zap,
                title: 'Creative Execution',
                text: 'From concept to creation',
              },
            ].map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="group flex items-center gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0D273E] text-[#D4AF37] transition duration-300 group-hover:-translate-y-1 group-hover:bg-[#B88E39] group-hover:text-white">
                    <Icon size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-extrabold">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {item.text}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SERVICE OVERVIEW */}
      <section
        id="service-overview"
        className="bg-[#F8F8F6] px-6 py-20 md:px-12 md:py-28"
      >
        <div className="mx-auto grid max-w-[1350px] items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <div className="service-reveal">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#B88E39]" />

              <span className="text-[10px] font-extrabold tracking-[0.3em] text-[#B88E39]">
                SERVICE OVERVIEW
              </span>
            </div>

            <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight md:text-5xl">
              Give your brand a
              <span className="heading-script text-[#B88E39]"> distinctive identity.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-slate-500 md:text-base">
              {service.overview}
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-500">
              At 123SIGNART, we understand your business requirements and
              help you choose suitable designs, materials and finishing.
              Our goal is to create signage that communicates your brand
              clearly and professionally.
            </p>

            <Link
              to="/contact"
              className="site-button site-button--secondary group mt-9 inline-flex items-center gap-4 bg-[#0D273E] px-7 py-4 text-xs font-extrabold tracking-wider text-white transition duration-300 hover:-translate-y-1 hover:bg-[#B88E39]"
            >
              DISCUSS YOUR PROJECT

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Features Card */}
          <div className="service-reveal service-delay-1 relative overflow-hidden rounded-2xl border border-[#0D273E]/5 bg-white p-7 shadow-[0_15px_50px_rgba(13,39,62,0.05)] sm:p-10">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#B88E39]/10 blur-3xl" />

            <div className="relative">
              <p className="text-[10px] font-extrabold tracking-[0.3em] text-[#B88E39]">
                WHAT WE OFFER
              </p>

              <h3 className="mb-8 mt-4 text-2xl font-black">
                Service Features
              </h3>

              <div className="space-y-5">
                {service.features.map((feature) => (
                  <div
                    key={feature}
                    className="group flex items-start gap-4 border-b border-[#0D273E]/10 pb-5 transition-all duration-300 hover:translate-x-2"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B88E39]/10 text-[#B88E39] transition group-hover:bg-[#B88E39] group-hover:text-white">
                      <CheckCircle2 size={16} />
                    </span>

                    <p className="pt-1 text-sm font-semibold leading-6 text-slate-600">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1350px]">
          <div className="mb-14 max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#B88E39]" />

              <span className="text-[10px] font-extrabold tracking-[0.3em] text-[#B88E39]">
                HOW IT WORKS
              </span>
            </div>

            <h2 className="text-3xl font-black tracking-tight md:text-5xl">
              From your idea to
              <span className="heading-script text-[#B88E39]"> reality.</span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-500 md:text-base">
              We follow a clear and organised process to turn your
              requirements into a professional signage solution.
              Here's how we work with you at every stage.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processInfo.map((item, index) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-[#0D273E]/10 bg-white p-7 shadow-[0_8px_30px_rgba(13,39,62,0.035)] transition-all duration-500 hover:-translate-y-2 hover:border-[#B88E39]/50 hover:shadow-[0_22px_45px_rgba(13,39,62,0.09)]"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0D273E] text-[#D4AF37] transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-[#B88E39] group-hover:text-white">
                      <Icon size={22} />
                    </div>

                    <span className="text-3xl font-black text-[#B88E39]/25 transition-colors group-hover:text-[#B88E39]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0D273E]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-7 h-[3px] w-10 rounded-full bg-[#B88E39] transition-all duration-500 group-hover:w-full" />

                  <ArrowUpRight
                    size={18}
                    className="absolute bottom-7 right-7 text-[#B88E39] opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="bg-[#F8F8F6] px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-[1350px]">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-extrabold tracking-[0.3em] text-[#B88E39]">
                EXPLORE MORE
              </p>

              <h2 className="mt-4 text-3xl md:text-5xl">
                Related <span className="heading-script text-[#B88E39]">Services.</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
                Explore more signage and branding solutions to find
                the right fit for your business.
              </p>
            </div>

            <Link
              to="/services"
              className="group inline-flex items-center gap-3 text-xs font-extrabold tracking-wider transition hover:text-[#B88E39]"
            >
              VIEW ALL SERVICES

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedServices.map((item) => {
              const relatedImage = services.find(
                (entry) => entry.title === item.title
              )?.image

              return (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#0D273E]/10 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#B88E39]/50 hover:shadow-[0_20px_45px_rgba(13,39,62,0.10)]"
                >
                  <div className="relative h-56 overflow-hidden bg-[#EDEDEB]">
                    {relatedImage && (
                      <img
                        src={relatedImage}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D273E]/60 to-transparent opacity-70" />

                    <span className="absolute bottom-5 left-5 text-[9px] font-extrabold tracking-[0.2em] text-white">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 p-6">
                    <div>
                      <h3 className="text-lg font-extrabold transition-colors group-hover:text-[#B88E39]">
                        {item.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-xs leading-6 text-slate-500">
                        {item.description}
                      </p>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B88E39]/30 text-[#B88E39] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#B88E39] group-hover:text-white">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#0D273E] px-6 py-20 text-center text-white md:px-12 md:py-24">
        <div className="pointer-events-none absolute -left-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full border border-[#B88E39]/20" />

        <div className="relative mx-auto max-w-3xl">
          <p className="text-[10px] font-extrabold tracking-[0.3em] text-[#D4AF37]">
            LET'S CREATE SOMETHING
          </p>

          <h2 className="mt-5 text-3xl leading-tight md:text-5xl">
            Have a project in
            <br />
            <span className="heading-script text-[#B88E39]">mind?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65">
            Tell us what you need. Let's discuss your signage and branding
            requirements and create something that makes your brand stand out.
          </p>

          <Link
            to="/contact"
            className="site-button site-button--primary group mt-9 inline-flex items-center gap-4 bg-[#B88E39] px-8 py-4 text-xs font-extrabold tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#0D273E] hover:shadow-xl"
          >
            GET IN TOUCH

            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </section>
    </main>
  )
}

export default ServiceDetail
