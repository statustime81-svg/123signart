import { useState } from 'react'
import { ArrowUpRight, Trophy } from 'lucide-react'
import { portfolioCategories, projects } from '../../data/portfolio'
import PortfolioLightbox from './PortfolioLightbox'
import { useLanguage } from '../../i18n/LanguageContext'

const ALL_KEY = 'All Projects'

const translations = {
  en: {
    kicker: 'SELECTED WORK',
    headingLine: 'Our Latest ',
    headingHighlight: 'Projects.',
    subheading:
      'A showcase of our signage and branding work across different categories, materials and creative styles.',
    projectsDelivered: 'Projects Delivered',
    viewDetailsAria: (title: string) => `View ${title} project details`,
    viewProject: 'VIEW PROJECT',
    emptyTitle: 'No projects found.',
    emptyAction: 'View all projects',
    bottomText: "HAVE AN IDEA? LET'S MAKE SOMETHING MEMORABLE.",
    startProject: 'START YOUR PROJECT',
  },
  hi: {
    kicker: 'चयनित कार्य',
    headingLine: 'हमारे नवीनतम ',
    headingHighlight: 'प्रोजेक्ट्स।',
    subheading:
      'अलग-अलग कैटेगरी, मटीरियल और क्रिएटिव स्टाइल में हमारे साइनेज और ब्रांडिंग काम की झलक।',
    projectsDelivered: 'प्रोजेक्ट्स पूर्ण',
    viewDetailsAria: (title: string) => `${title} प्रोजेक्ट डिटेल्स देखें`,
    viewProject: 'प्रोजेक्ट देखें',
    emptyTitle: 'कोई प्रोजेक्ट नहीं मिला।',
    emptyAction: 'सभी प्रोजेक्ट्स देखें',
    bottomText: 'कोई आइडिया है? आइए कुछ यादगार बनाएं।',
    startProject: 'अपना प्रोजेक्ट शुरू करें',
  },
} as const

/* ── Expanded Hindi Dictionary for Categories, Types & Project Terms ── */
export const portfolioHiMap: Record<string, string> = {
  'All Projects': 'सभी प्रोजेक्ट्स',
  '3D Letters': '3D लेटर्स',
  '3D LED Letters': '3D LED लेटर्स',
  'Acrylic Signs': 'एक्रिलिक साइन्स',
  'Acrylic Letters': 'एक्रिलिक लेटर्स',
  'Acrylic Letters & Boards': 'एक्रिलिक लेटर्स और बोर्ड्स',
  'ACP Elevation': 'ACP एलिवेशन',
  'ACP Fabrication & Elevation': 'ACP फैब्रिकेशन और एलिवेशन',
  'Glow Sign Board': 'ग्लो साइन बोर्ड',
  'Glow Sign Boards': 'ग्लो साइन बोर्ड्स',
  'Glow Signs': 'ग्लो साइन्स',
  'LED Signage': 'LED साइनेज',
  'Flex Printing': 'फ्लेक्स प्रिंटिंग',
  'Flex & Digital Printing': 'फ्लेक्स और डिजिटल प्रिंटिंग',
  'Neon Signs': 'नियॉन साइन्स',
  'Laser Cutting': 'लेजर कटिंग',
  'Laser & CNC Cutting': 'लेजर और CNC कटिंग',
  'Storefront Signage': 'स्टोरफ्रंट साइनेज',
  'Name Plates': 'नेम प्लेट्स',
  'Banner Printing': 'बैनर प्रिंटिंग',
  'Vinyl Printing': 'विनाइल प्रिंटिंग',
  'Metal & Steel Letters': 'मेटल और स्टील लेटर्स',
  'Visiting Cards': 'विजिटिंग कार्ड्स',
  'CNC Cutting': 'CNC कटिंग',
  'Radium Cutting': 'रेडियम कटिंग',
  '2D & 3D Digital Boards': '2D और 3D डिजिटल बोर्ड्स',
  'Custom Signage': 'कस्टम साइनेज',
  'Interior Signage': 'इंटीरियर साइनेज',
  'Exterior Signage': 'एक्सटीरियर साइनेज',
  'Illuminated Signage': 'प्रकाशित साइनेज',
  'Wall Graphics': 'वॉल ग्राफिक्स',
  'Directional Signage': 'डायरेक्शनल साइनेज',
  Signage: 'साइनेज',
  Branding: 'ब्रांडिंग',
  Printing: 'प्रिंटिंग',
  Other: 'अन्य',
}

/* ── Phrase replacement fallback for descriptions ── */
const phraseMap: [string, string][] = [
  ['Storefront Signage', 'स्टोरफ्रंट साइनेज'],
  ['3D LED Letters', '3D LED लेटर्स'],
  ['Acrylic Letters & Boards', 'एक्रिलिक लेटर्स और बोर्ड्स'],
  ['Glow Sign Boards', 'ग्लो साइन बोर्ड्स'],
  ['Glow Sign Board', 'ग्लो साइन बोर्ड'],
  ['ACP Fabrication & Elevation', 'ACP फैब्रिकेशन और एलिवेशन'],
  ['ACP Elevation', 'ACP एलिवेशन'],
  ['Flex & Digital Printing', 'फ्लेक्स और डिजिटल प्रिंटिंग'],
  ['Flex Printing', 'फ्लेक्स प्रिंटिंग'],
  ['Laser & CNC Cutting', 'लेजर और CNC कटिंग'],
  ['Laser Cutting', 'लेजर कटिंग'],
  ['Neon Signs', 'नियॉन साइन्स'],
  ['Premium signage concept', 'प्रीमियम साइनेज कॉन्सेप्ट'],
  ['Creative brand identity', 'क्रिएटिव ब्रांड पहचान'],
  ['Custom design solutions', 'कस्टम डिजाइन समाधान'],
  ['illuminated signage', 'प्रकाशित साइनेज'],
  ['storefront signage', 'स्टोरफ्रंट साइनेज'],
  ['brand identity', 'ब्रांड पहचान'],
  ['visual impact', 'विज़ुअल इम्पैक्ट'],
  ['premium quality', 'प्रीमियम क्वालिटी'],
  ['eye-catching', 'आकर्षक'],
  ['modern design', 'आधुनिक डिजाइन'],
  ['professional installation', 'प्रोफेशनल इंस्टॉलेशन'],
  ['customized branding', 'कस्टमाइज़्ड ब्रांडिंग'],
  ['custom branding', 'कस्टम ब्रांडिंग'],
  ['business branding', 'बिजनेस ब्रांडिंग'],
  ['high-quality', 'हाई-क्वालिटी'],
  ['durable', 'टिकाऊ'],
  ['attractive', 'आकर्षक'],
  ['custom', 'कस्टम'],
  ['signage', 'साइनेज'],
  ['branding', 'ब्रांडिंग'],
  ['design', 'डिजाइन'],
  ['installation', 'इंस्टॉलेशन'],
  ['fabrication', 'फैब्रिकेशन'],
  ['printing', 'प्रिंटिंग'],
  ['letters', 'लेटर्स'],
  ['boards', 'बोर्ड्स'],
  ['board', 'बोर्ड'],
  ['glow', 'ग्लो'],
  ['acrylic', 'एक्रिलिक'],
  ['metal', 'मेटल'],
  ['steel', 'स्टील'],
  ['vinyl', 'विनाइल'],
  ['banner', 'बैनर'],
  ['office', 'ऑफिस'],
  ['shop', 'दुकान'],
  ['store', 'स्टोर'],
  ['restaurant', 'रेस्टोरेंट'],
  ['showroom', 'शोरूम'],
  ['business', 'बिजनेस'],
  ['brand', 'ब्रांड'],
  ['Bhagalpur', 'भागलपुर'],
  ['Bihar', 'बिहार'],
]

export function translatePortfolioText(text: string, isHi: boolean): string {
  if (!isHi || !text) return text

  // 1. Exact dictionary match
  if (portfolioHiMap[text]) return portfolioHiMap[text]

  // 2. Case-insensitive exact match
  const lower = text.toLowerCase()
  const foundKey = Object.keys(portfolioHiMap).find(
    (k) => k.toLowerCase() === lower
  )
  if (foundKey) return portfolioHiMap[foundKey]

  // 3. Phrase-level replacement fallback
  let result = text
  for (const [en, hi] of phraseMap) {
    const regex = new RegExp(en, 'gi')
    result = result.replace(regex, hi)
  }
  return result
}

function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState(ALL_KEY)
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null)

  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']
  const isHi = language === 'hi'

  const categoryLabel = (category: string) =>
    translatePortfolioText(category, isHi)

  const filteredProjects =
    activeCategory === ALL_KEY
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
                  {t.kicker}
                </span>
              </div>

              <h2 className="font-heading text-4xl font-black tracking-tight text-[#0D273E] md:text-6xl">
                {t.headingLine}
                <span className="heading-script text-[#B88E39]">
                  {t.headingHighlight}
                </span>
              </h2>

              <p className="font-noto-serif mt-4 max-w-xl text-sm leading-7 text-slate-500">
                {t.subheading}
              </p>
            </div>

            <div className="flex w-fit items-center gap-4 rounded-xl border border-[#0D273E]/5 bg-white px-5 py-4 shadow-sm">
              <Trophy size={30} className="text-[#B88E39]" />
              <div>
                <p className="text-2xl font-black text-[#0D273E]">20+</p>
                <p className="text-[10px] font-medium text-slate-500">
                  {t.projectsDelivered}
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
                    {categoryLabel(category)}
                  </span>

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
            {filteredProjects.map((project, index) => {
              const displayTitle = translatePortfolioText(project.title, isHi)
              const displayCategory = translatePortfolioText(
                project.category,
                isHi
              )
              const displayType = translatePortfolioText(project.type, isHi)
              const displayDesc = translatePortfolioText(
                project.description,
                isHi
              )

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  style={{ animationDelay: `${index * 70}ms` }}
                  aria-label={t.viewDetailsAria(displayTitle)}
                  className="group overflow-hidden rounded-2xl border border-[#0D273E]/5 bg-white text-left shadow-[0_8px_25px_rgba(13,39,62,.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(13,39,62,.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88E39] focus-visible:ring-offset-4"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E9E5]">
                    <img
                      src={project.image}
                      alt={displayTitle}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#071827]/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                    <span className="absolute left-5 top-5 rounded-full bg-[#F5C542] px-4 py-2 text-[9px] font-black tracking-wider text-[#0D273E] shadow-lg">
                      {displayCategory.toUpperCase()}
                    </span>

                    <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#F5C542] text-[#0D273E] shadow-lg transition-all duration-500 group-hover:rotate-45 group-hover:scale-110">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <p className="text-[9px] font-extrabold uppercase tracking-[.17em] text-[#B88E39]">
                        {displayType}
                      </p>
                      <span className="text-xs font-bold text-slate-300">
                        {project.id}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#0D273E] transition-colors duration-300 group-hover:text-[#B88E39]">
                      {displayTitle}
                    </h3>

                    <p className="font-noto-serif mt-2 text-xs leading-6 text-slate-500">
                      {displayDesc}
                    </p>

                    <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                      <span className="text-[9px] font-extrabold tracking-[.15em] text-[#0D273E]">
                        {t.viewProject}
                      </span>
                      <span className="h-px w-7 bg-[#B88E39] transition-all duration-300 group-hover:w-14" />
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {filteredProjects.length === 0 && (
            <div className="py-16 text-center">
              <p className="font-bold text-[#0D273E]">{t.emptyTitle}</p>
              <button
                type="button"
                onClick={() => setActiveCategory(ALL_KEY)}
                className="mt-3 text-sm font-bold text-[#B88E39] underline"
              >
                {t.emptyAction}
              </button>
            </div>
          )}

          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[#0D273E]/10 pt-7 sm:flex-row sm:items-center">
            <p className="text-xs font-medium tracking-wide text-slate-500">
              {t.bottomText}
            </p>

            <a
              href="/contact"
              className="group inline-flex items-center gap-3 text-xs font-extrabold tracking-wider text-[#0D273E] transition-colors hover:text-[#B88E39]"
            >
              {t.startProject}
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