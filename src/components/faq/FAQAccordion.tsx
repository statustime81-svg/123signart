
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../../data/faqs'

const categories = [
  'ALL QUESTIONS',
  'GENERAL',
  'DESIGN & CUSTOMISATION',
  'PROJECT REQUIREMENTS',
  'ORDERS & ENQUIRIES',
]

function FAQAccordion() {
  const [activeCategory, setActiveCategory] = useState('ALL QUESTIONS')
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const filteredFAQs =
    activeCategory === 'ALL QUESTIONS'
      ? faqs
      : faqs.filter((faq) => faq.category === activeCategory)

  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-[#B88E39]">
              HAVE A QUESTION?
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#0D273E] md:text-5xl">
              Everything you need to
              <br />
              <span className="heading-script text-[#B88E39]">know.</span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-500">
              Explore the questions below to learn more about our
              services and project enquiry process.
            </p>

            <div className="mt-10 flex flex-wrap gap-2 lg:flex-col">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category)
                    setOpenIndex(null)
                  }}
                  className={`px-4 py-3 text-left text-[10px] font-bold tracking-wider transition duration-300 ${
                    activeCategory === category
                      ? 'bg-[#0D273E] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-[#B88E39] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-200">
            {filteredFAQs.map((faq, index) => {
              const isOpen = openIndex === index

              return (
                <div
                  key={faq.question}
                  className="border-b border-slate-200"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 py-6 text-left md:py-8"
                  >
                    <div>
                      <p className="mb-2 text-[9px] font-bold tracking-[0.2em] text-[#B88E39]">
                        QUESTION {String(index + 1).padStart(2, '0')}
                      </p>

                      <h3 className="text-base font-bold leading-7 text-[#0D273E] md:text-lg">
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border border-slate-200 transition duration-300 ${
                        isOpen
                          ? 'rotate-180 border-[#B88E39] bg-[#B88E39] text-white'
                          : 'text-[#0D273E]'
                      }`}
                    >
                      <ChevronDown size={18} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? 'grid-rows-[1fr] pb-7 opacity-100'
                        : 'grid-rows-[0fr] pb-0 opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl text-sm leading-8 text-slate-500">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}

            {filteredFAQs.length === 0 && (
              <p className="py-10 text-sm text-slate-500">
                No questions found in this category.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQAccordion
