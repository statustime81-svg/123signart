import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Plus,
  Minus,
  MessageCircle,
  Pencil,
  Send,
  LoaderCircle,
  CheckCircle2,
} from 'lucide-react'
import { createFAQQuestion } from '../../services/faqQuestionService'

const faqs = [
  {
    question: 'What signage services do you provide?',
    answer:
      'We offer flex and digital printing, acrylic letters and boards, LED signage, glow sign boards, ACP fabrication, vinyl printing, laser cutting, CNC cutting and more.',
  },
  {
    question: 'Can I request custom signage for my business?',
    answer:
      'Absolutely. We create customised signage according to your brand identity, preferred design, size and business requirements.',
  },
  {
    question: 'Do you provide both indoor and outdoor signage?',
    answer:
      'Yes. We provide signage solutions for indoor and outdoor spaces, with materials selected according to your location and project needs.',
  },
  {
    question: 'How can I get a quotation?',
    answer:
      'You can contact our team with your project details, required dimensions and preferred signage type to discuss a quotation.',
  },
  {
    question: 'Can I discuss my design before production?',
    answer:
      'Yes. Our team can discuss your ideas, design preferences and project requirements before production begins.',
  },
]

function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0)
  const [question, setQuestion] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const handleQuestionSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const cleanQuestion = question.trim()

    if (cleanQuestion.length < 5) {
      setFeedback({ type: 'error', text: 'Please enter a little more detail (at least 5 characters).' })
      return
    }

    setSubmitting(true)
    setFeedback(null)

    try {
      await createFAQQuestion(cleanQuestion)
      setQuestion('')
      setFeedback({ type: 'success', text: 'Your question has been sent to our team. We will review it shortly.' })
    } catch (error) {
      console.error('FAQ question submission failed:', error)
      setFeedback({
        type: 'error',
        text: error instanceof Error ? error.message : 'Unable to send your question. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="relative overflow-hidden bg-[#F8F8F6] py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        {/* LEFT: FAQ CONTENT */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[3px] w-12 bg-[#B88E39]" />
            <p className="text-xs font-bold tracking-[0.25em] text-[#B88E39]">
              FREQUENTLY ASKED QUESTIONS
            </p>
          </div>

          <h2 className="text-4xl font-black leading-[1.08] text-[#0D273E] md:text-5xl xl:text-[58px]">
            Got Questions?
            <br />
            We’ve Got <span className="heading-script text-[#B88E39]">Answers.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
            Find answers to common questions about our signage and
            branding services, process and project requirements.
          </p>

          {/* FAQ ACCORDION */}
          <div className="mt-9 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-[#B88E39] bg-white shadow-[0_10px_30px_rgba(13,39,62,0.08)]'
                      : 'border-gray-200 bg-white/80 hover:border-[#B88E39]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-6"
                  >
                    <span
                      className={`h-8 w-[4px] shrink-0 rounded-full transition-colors ${
                        isOpen ? 'bg-[#B88E39]' : 'bg-[#B88E39]/50'
                      }`}
                    />

                    <span className="flex-1 text-sm font-bold text-[#0D273E] md:text-base">
                      {faq.question}
                    </span>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B88E39] text-[#B88E39]">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-500 ease-in-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-gray-100 px-5 pb-5 pt-4 text-sm leading-7 text-gray-600 md:px-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* RIGHT: IMAGE + ASK QUESTION FORM */}
        <div className="relative mx-auto w-full max-w-[540px] lg:mt-8">
          <div className="relative z-0 overflow-hidden rounded-[28px] border border-[#B88E39]/40 shadow-[0_25px_60px_rgba(13,39,62,0.18)]">
            <img
              src="/images/faq-signage.png"
              alt="Premium illuminated 123SIGNART signage installation"
              className="h-[340px] w-full object-cover sm:h-[410px] lg:h-[440px]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071827]/20 to-transparent" />
          </div>

          <div className="relative z-10 mx-4 -mt-16 rounded-[22px] border border-[#B88E39] bg-white p-5 shadow-[0_20px_50px_rgba(13,39,62,0.16)] sm:mx-8 sm:p-7">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#B88E39]/10 text-[#B88E39]">
                <MessageCircle size={30} strokeWidth={1.6} />
              </div>

              <div>
                <h3 className="text-xl font-black text-[#0D273E] sm:text-2xl">
                  Ask Any Question
                </h3>
                <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                  Have a project in mind? We’re here to help!
                </p>
              </div>
            </div>

            <form onSubmit={handleQuestionSubmit} className="mt-6">
              <label
                htmlFor="faq-question-input"
                className="sr-only"
              >
                Write your question
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-gray-300 bg-[#FAFAF9] px-4 py-4 transition-all focus-within:border-[#B88E39] focus-within:ring-2 focus-within:ring-[#B88E39]/10">
                <Pencil size={19} className="shrink-0 text-[#B88E39]" />
                <input
                  id="faq-question-input"
                  type="text"
                  value={question}
                  onChange={(event) => {
                    setQuestion(event.target.value)
                    if (feedback) setFeedback(null)
                  }}
                  placeholder="Write your question here..."
                  minLength={5}
                  maxLength={1000}
                  required
                  disabled={submitting}
                  className="w-full bg-transparent text-sm text-[#0D273E] outline-none placeholder:text-gray-400 disabled:opacity-60"
                />
                <span className="hidden text-[10px] text-gray-400 sm:block">
                  {question.length}/1000
                </span>
              </div>

              {feedback && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-3 flex items-start gap-2 text-xs leading-5 ${
                    feedback.type === 'success' ? 'text-emerald-700' : 'text-red-600'
                  }`}
                >
                  {feedback.type === 'success' && <CheckCircle2 size={15} className="mt-0.5 shrink-0" />}
                  {feedback.text}
                </p>
              )}

              <div className="mt-5 text-center">
                <button
                  type="submit"
                  disabled={submitting || question.trim().length < 5}
                  className="site-button site-button--primary group inline-flex min-w-[210px] items-center justify-center gap-4 rounded-full bg-gradient-to-r from-[#B88E39] to-[#D9AE45] px-8 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(184,142,57,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(184,142,57,0.4)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {submitting ? 'SENDING...' : 'ASK OUR TEAM'}
                  {submitting ? (
                    <LoaderCircle size={18} className="animate-spin" />
                  ) : (
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      <Send size={17} />
                    </span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQSection
