
function FAQHero() {
  return (
    <section className="relative overflow-hidden bg-[#0D273E] px-6 pb-20 pt-32 text-white md:px-12 md:pb-28 md:pt-40">
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border border-[#B88E39]/20" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full border border-[#B88E39]/20" />

      <div className="relative mx-auto max-w-7xl">
        <p className="text-xs font-bold tracking-[0.35em] text-[#B88E39]">
          GOT QUESTIONS?
        </p>

        <h1 className="mt-6 max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">
          Frequently asked
          <br />
          <span className="heading-script text-[#B88E39]">questions.</span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
          Find answers to common questions about our signage,
          printing and branding services from our Bhagalpur, Bihar team.
        </p>

        <div className="mt-12 h-px w-full bg-white/15" />

        <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-white/50">
          123SIGNART / HELP & INFORMATION
        </p>
      </div>
    </section>
  )
}

export default FAQHero
