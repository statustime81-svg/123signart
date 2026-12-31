function ProcessHero() {
  return (
    <section className="relative overflow-hidden bg-white px-6 pb-20 pt-28 text-[#0D273E] md:px-12 md:pb-28 md:pt-36">
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border border-[#B88E39]/15" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full border border-[#B88E39]/15" />

      <div className="relative mx-auto max-w-7xl text-center">
        <p className="text-xs font-bold tracking-[0.35em] text-[#B88E39]">HOW WE WORK</p>

        <h1 className="font-heading mt-6 text-5xl font-normal leading-[1.12] text-[#0D273E] md:text-7xl">
          FROM IDEA TO
          <br />
          <span className="mt-2 inline-block text-[#B88E39]">IMPACT.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-500 md:text-lg">
          Every great sign begins with an idea. Our carefully planned process
          transforms your vision into impactful brand experiences.
        </p>
      </div>
    </section>
  )
}

export default ProcessHero
