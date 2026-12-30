
import { useState } from 'react'
import { ArrowUpRight, Trophy } from 'lucide-react'
import {
  portfolioCategories,
  projects,
} from '../../data/portfolio'
import PortfolioLightbox from './PortfolioLightbox'

function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState('All Projects')
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null)

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <>
      <section
        id="portfolio"
        className="relative overflow-hidden bg-[#F8F8F6] px-5 py-16 sm:px-8 md:px-12 md:py-24"
      >
        <div className="mx-auto max-w-[1450px]">

          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[2px] w-9 bg-[#B88E39]" />
                <span className="text-[10px] font-extrabold tracking-[.3em] text-[#B88E39]">
                  SELECTED WORK
                </span>
              </div>

              <h2 className="text-4xl font-black tracking-tight text-[#0D273E] md:text-6xl">
                Our Latest <span className="heading-script text-[#B88E39]">Projects.</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
                A showcase of our signage and branding work across
                different categories, materials and creative styles.
              </p>
            </div>

            <div className="flex w-fit items-center gap-4 rounded-xl border border-[#0D273E]/5 bg-white px-5 py-4 shadow-sm">
              <Trophy size={30} className="text-[#B88E39]" />
              <div>
                <p className="text-2xl font-black text-[#0D273E]">20+</p>
                <p className="text-[10px] font-medium text-slate-500">
                  Projects Delivered
                </p>
              </div>
            </div>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
           
{portfolioCategories.map((category) => {
  const active = activeCategory === category

  return (
    <button
      key={category}
      type="button"
      onClick={() => setActiveCategory(category)}
      aria-pressed={active}
      className={`group relative overflow-hidden rounded-xl border px-5 py-3.5 text-[11px] font-extrabold tracking-wide transition-all duration-300 ${
        active
          ? 'border-[#0D273E] bg-[#0D273E] text-white shadow-lg'
          : 'border-slate-200 bg-white text-[#0D273E] hover:-translate-y-1 hover:border-[#B88E39] hover:shadow-md'
      }`}
    >
      <span className="relative z-10 transition-colors duration-300">
        {category}
      </span>

      {/* Sliding golden underline */}
      {!active && (
        <span className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[#C5A04B] transition-transform duration-500 ease-out group-hover:scale-x-100" />
      )}

      {active && (
        <span className="absolute bottom-0 left-0 h-[3px] w-full bg-[#D4AF65]" />
      )}
    </button>
  )
})}

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                style={{ animationDelay: `${index * 70}ms` }}
                aria-label={`View ${project.title} project details`}
                className="group overflow-hidden rounded-2xl border border-[#0D273E]/5 bg-white text-left shadow-[0_8px_25px_rgba(13,39,62,.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(13,39,62,.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88E39] focus-visible:ring-offset-4"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E9E5]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#071827]/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="absolute left-5 top-5 rounded-full bg-[#F5C542] px-4 py-2 text-[9px] font-black tracking-wider text-[#0D273E] shadow-lg">
                    {project.category.toUpperCase()}
                  </span>

                  <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#F5C542] text-[#0D273E] shadow-lg transition-all duration-500 group-hover:rotate-45 group-hover:scale-110">
                    <ArrowUpRight size={19} />
                  </span>
                </div>

                <div className="p-5">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-[9px] font-extrabold tracking-[.17em] text-[#B88E39]">
                      {project.type}
                    </p>
                    <span className="text-xs font-bold text-slate-300">
                      {project.id}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0D273E] transition-colors duration-300 group-hover:text-[#B88E39]">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    {project.description}
                  </p>

                  <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <span className="text-[9px] font-extrabold tracking-[.15em] text-[#0D273E]">
                      VIEW PROJECT
                    </span>
                    <span className="h-px w-7 bg-[#B88E39] transition-all duration-300 group-hover:w-14" />
                  </div>
                </div>
              </button>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="py-16 text-center">
              <p className="font-bold text-[#0D273E]">No projects found.</p>
              <button
                type="button"
                onClick={() => setActiveCategory('All Projects')}
                className="mt-3 text-sm font-bold text-[#B88E39] underline"
              >
                View all projects
              </button>
            </div>
          )}

          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[#0D273E]/10 pt-7 sm:flex-row sm:items-center">
            <p className="text-xs font-medium tracking-wide text-slate-500">
              HAVE AN IDEA? LET'S MAKE SOMETHING MEMORABLE.
            </p>

            <a
              href="/contact"
              className="group inline-flex items-center gap-3 text-xs font-extrabold tracking-wider text-[#0D273E] transition-colors hover:text-[#B88E39]"
            >
              START YOUR PROJECT
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>
      </section>

      <PortfolioLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  )
}

export default PortfolioGrid
