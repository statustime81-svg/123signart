import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router'
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock3,
  Inbox,
  LoaderCircle,
  LogOut,
  MessageCircleQuestion,
  RefreshCw,
  Search,
} from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'

import { adminLogout } from '../../services/authService'
import {
  getAllFAQQuestions,
  updateFAQQuestion,
} from '../../services/faqQuestionService'
import type {
  FAQQuestion,
  FAQQuestionStatus,
} from '../../types/faqQuestion'

type Filter = 'all' | FAQQuestionStatus

const statusMeta: Record<FAQQuestionStatus, { label: string; className: string; dot: string }> = {
  new: {
    label: 'New',
    className: 'border-sky-200 bg-sky-50 text-sky-700',
    dot: 'bg-sky-500',
  },
  in_progress: {
    label: 'In Progress',
    className: 'border-amber-200 bg-amber-50 text-amber-700',
    dot: 'bg-amber-500',
  },
  answered: {
    label: 'Answered',
    className: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    dot: 'bg-emerald-500',
  },
}

function formatDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function FAQQuestionsPage() {
  const navigate = useNavigate()
  const [questions, setQuestions] = useState<FAQQuestion[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [savingId, setSavingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [drafts, setDrafts] = useState<Record<string, { answer: string; status: FAQQuestionStatus }>>({})

  const fetchQuestions = useCallback(async (quiet = false) => {
    if (quiet) setRefreshing(true)
    else setLoading(true)
    setError('')

    try {
      const data = await getAllFAQQuestions()
      setQuestions(data)
      setDrafts((current) => {
        const next = { ...current }
        data.forEach((item) => {
          if (!next[item.id]) {
            next[item.id] = {
              answer: item.answer ?? '',
              status: item.status,
            }
          }
        })
        return next
      })
    } catch (err) {
      console.error('FAQ questions fetch failed:', err)
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load customer questions.',
      )
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchQuestions()
    }, 0)
    return () => window.clearTimeout(timer)
  }, [fetchQuestions])

  const counts = useMemo(() => ({
    all: questions.length,
    new: questions.filter((item) => item.status === 'new').length,
    in_progress: questions.filter((item) => item.status === 'in_progress').length,
    answered: questions.filter((item) => item.status === 'answered').length,
  }), [questions])

  const filteredQuestions = useMemo(() => {
    const query = search.trim().toLowerCase()
    return questions.filter((item) => {
      const matchesFilter = filter === 'all' || item.status === filter
      const matchesSearch = !query ||
        item.question.toLowerCase().includes(query) ||
        (item.answer ?? '').toLowerCase().includes(query)
      return matchesFilter && matchesSearch
    })
  }, [questions, search, filter])

  const handleSave = async (item: FAQQuestion) => {
    const draft = drafts[item.id] ?? {
      answer: item.answer ?? '',
      status: item.status,
    }

    setSavingId(item.id)
    try {
      const nextStatus: FAQQuestionStatus =
        draft.answer.trim() && draft.status === 'new'
          ? 'in_progress'
          : draft.status

      await updateFAQQuestion(item.id, {
        answer: draft.answer,
        status: nextStatus,
      })

      setQuestions((current) => current.map((question) =>
        question.id === item.id
          ? {
              ...question,
              answer: draft.answer.trim() || null,
              status: nextStatus,
              answered_at: nextStatus === 'answered' ? new Date().toISOString() : null,
              updated_at: new Date().toISOString(),
            }
          : question,
      ))
      setDrafts((current) => ({
        ...current,
        [item.id]: { answer: draft.answer, status: nextStatus },
      }))
      toast.success('Customer question updated.')
    } catch (err) {
      console.error('FAQ question update failed:', err)
      toast.error(err instanceof Error ? err.message : 'Unable to save this question.')
    } finally {
      setSavingId(null)
    }
  }

  const handleLogout = async () => {
    try {
      await adminLogout()
      navigate('/admin/login', { replace: true })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Logout failed.')
    }
  }

  const filters: { key: Filter; label: string; count: number }[] = [
    { key: 'all', label: 'All Questions', count: counts.all },
    { key: 'new', label: 'New', count: counts.new },
    { key: 'in_progress', label: 'In Progress', count: counts.in_progress },
    { key: 'answered', label: 'Answered', count: counts.answered },
  ]

  return (
    <div className="min-h-screen w-full bg-[#F5F7FA] text-[#17283A]">
      <Toaster position="top-right" toastOptions={{ duration: 2800 }} />

      <header className="sticky top-0 z-40 border-b border-[#C5A04B]/25 bg-[#0D273E] text-white shadow-[0_8px_28px_rgba(13,39,62,.12)]">
        <div className="mx-auto flex min-h-[72px] w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF65]/35 bg-white/5 text-[#D4AF65]">
              <MessageCircleQuestion size={20} />
            </div>
            <div>
              <p className="text-xl font-semibold leading-none tracking-[0.035em]" style={{ fontFamily: "'Bodoni Moda', 'Didot', 'Bodoni MT', serif" }}>
                123<span className="text-[#D4AF65]">SIGNART</span>
              </p>
              <p className="mt-1 text-[9px] font-semibold tracking-[0.2em] text-white/55">FAQ QUESTION INBOX</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/admin/dashboard"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/20 px-3 text-xs font-semibold text-white/90 transition hover:border-[#D4AF65] hover:bg-white/10 sm:px-4"
            >
              <ArrowLeft size={15} />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            <button
              type="button"
              onClick={() => void fetchQuestions(true)}
              disabled={refreshing}
              aria-label="Refresh FAQ questions"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white/90 transition hover:border-[#D4AF65] hover:bg-white/10 disabled:opacity-50 sm:w-auto sm:px-4"
            >
              <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} />
              <span className="hidden sm:ml-2 sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="flex h-10 items-center gap-2 rounded-lg bg-gradient-to-b from-[#F0D27C] to-[#B88E39] px-3 text-xs font-bold text-[#101D2B] transition hover:brightness-105 sm:px-5"
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[#A77A25]">
              <span className="h-2 w-2 rounded-full bg-[#C5A04B]" />
              CUSTOMER SUPPORT / FAQ
            </p>
            <h1 className="text-3xl font-black tracking-tight text-[#0D273E] sm:text-4xl">
              Customer Questions<span className="text-[#B88E39]">.</span>
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Review questions submitted through the website and add an answer for your team.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-[#C5A04B]/25 bg-white px-4 py-3 shadow-sm">
            <Inbox size={18} className="text-[#A77A25]" />
            <span className="text-sm font-bold text-[#0D273E]">{counts.all}</span>
            <span className="text-xs text-slate-500">total questions</span>
          </div>
        </div>

        <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard title="Total Questions" value={counts.all} icon={<Inbox size={19} />} />
          <SummaryCard title="New Questions" value={counts.new} icon={<MessageCircleQuestion size={19} />} tone="blue" />
          <SummaryCard title="In Progress" value={counts.in_progress} icon={<Clock3 size={19} />} tone="amber" />
          <SummaryCard title="Answered" value={counts.answered} icon={<CheckCircle2 size={19} />} tone="green" />
        </section>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-white p-5 text-sm text-red-700">
            <p className="font-bold">FAQ questions could not be loaded.</p>
            <p className="mt-1">{error}</p>
            <p className="mt-3 text-xs text-slate-500">
              Check that the FAQ questions SQL migration has been run in Supabase and the admin RLS policy is active.
            </p>
            <button type="button" onClick={() => void fetchQuestions()} className="mt-4 rounded-lg bg-[#0D273E] px-4 py-2 text-xs font-bold text-white hover:bg-[#B88E39]">
              Try again
            </button>
          </div>
        )}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_38px_rgba(15,39,62,.06)]">
          <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:px-7">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-lg font-bold text-[#0D273E]">Submitted Questions</h2>
                <p className="mt-1 text-xs text-slate-500">Questions from the website’s “Ask Any Question” form.</p>
              </div>
              <div className="relative w-full lg:max-w-[340px]">
                <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search customer questions..."
                  className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-[#0D273E] outline-none transition placeholder:text-slate-400 focus:border-[#C5A04B] focus:bg-white"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition ${
                    filter === item.key
                      ? 'border-[#B88E39] bg-[#FBF5E8] text-[#86621F] shadow-sm'
                      : 'border-slate-200 bg-white text-slate-500 hover:border-[#C5A04B]/50 hover:text-[#0D273E]'
                  }`}
                >
                  {item.label}
                  <span className="rounded-full bg-black/5 px-2 py-0.5 text-[10px]">{item.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 p-4 sm:p-6">
            {loading ? (
              Array.from({ length: 3 }, (_, index) => (
                <div key={index} className="h-48 animate-pulse rounded-xl border border-slate-100 bg-slate-50" />
              ))
            ) : filteredQuestions.length ? (
              filteredQuestions.map((item) => {
                const draft = drafts[item.id] ?? { answer: item.answer ?? '', status: item.status }
                const meta = statusMeta[draft.status]
                const dirty = draft.answer !== (item.answer ?? '') || draft.status !== item.status

                return (
                  <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A04B]/45 hover:shadow-[0_12px_28px_rgba(13,39,62,.07)] sm:p-6">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C5A04B]/25 bg-[#FBF5E8] text-[#A77A25]">
                          <MessageCircleQuestion size={19} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">Customer question</p>
                          <p className="mt-2 whitespace-pre-wrap break-words text-base font-semibold leading-7 text-[#0D273E]">{item.question}</p>
                          <p className="mt-2 text-[11px] text-slate-400">Received {formatDate(item.created_at)}</p>
                        </div>
                      </div>
                      <span className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-bold ${meta.className}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                        {meta.label}
                      </span>
                    </div>

                    <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 lg:grid-cols-[220px_1fr]">
                      <div>
                        <label htmlFor={`faq-status-${item.id}`} className="mb-2 block text-xs font-bold text-slate-600">Question status</label>
                        <select
                          id={`faq-status-${item.id}`}
                          value={draft.status}
                          onChange={(event) => setDrafts((current) => ({
                            ...current,
                            [item.id]: { ...draft, status: event.target.value as FAQQuestionStatus },
                          }))}
                          className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-[#0D273E] outline-none focus:border-[#C5A04B]"
                        >
                          <option value="new">New</option>
                          <option value="in_progress">In Progress</option>
                          <option value="answered">Answered</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor={`faq-answer-${item.id}`} className="mb-2 block text-xs font-bold text-slate-600">Internal answer / response note</label>
                        <textarea
                          id={`faq-answer-${item.id}`}
                          rows={3}
                          maxLength={2000}
                          value={draft.answer}
                          onChange={(event) => setDrafts((current) => ({
                            ...current,
                            [item.id]: { ...draft, answer: event.target.value },
                          }))}
                          placeholder="Write the response given to the customer or a note for your team..."
                          className="w-full resize-y rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-[#0D273E] outline-none transition placeholder:text-slate-400 focus:border-[#C5A04B] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-[10px] text-slate-400">{item.answer ? 'A response note has been saved.' : 'No response note saved yet.'}</p>
                      <button
                        type="button"
                        onClick={() => void handleSave(item)}
                        disabled={savingId === item.id || !dirty}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B88E39] to-[#D9AE45] px-5 py-2.5 text-xs font-bold text-white shadow-[0_6px_16px_rgba(184,142,57,.2)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(184,142,57,.3)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                      >
                        {savingId === item.id ? <LoaderCircle size={15} className="animate-spin" /> : <Check size={15} />}
                        {savingId === item.id ? 'Saving...' : 'Save Update'}
                      </button>
                    </div>
                  </article>
                )
              })
            ) : (
              <div className="py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FBF5E8] text-[#A77A25]">
                  <Inbox size={24} />
                </div>
                <h3 className="mt-4 font-bold text-[#0D273E]">No questions found</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {questions.length ? 'Try another filter or search term.' : 'New website questions will appear here after visitors submit the form.'}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:px-7">
            <span>Showing {filteredQuestions.length} of {questions.length} questions</span>
            <span className="font-bold tracking-wide text-[#A77A25]">123SIGNART · FAQ INBOX</span>
          </div>
        </section>

        <footer className="mt-8 flex flex-wrap justify-between gap-3 border-t border-slate-200 py-6 text-[10px] text-slate-400">
          <span className="font-bold tracking-[0.18em] text-[#0D273E]">123<span className="text-[#B88E39]">SIGNART</span></span>
          <span>Administration Panel · Customer Support</span>
        </footer>
      </main>
    </div>
  )
}

function SummaryCard({
  title,
  value,
  icon,
  tone = 'gold',
}: {
  title: string
  value: number
  icon: ReactNode
  tone?: 'gold' | 'blue' | 'amber' | 'green'
}) {
  const toneClass = {
    gold: 'border-[#C5A04B]/25 bg-[#FBF5E8] text-[#A77A25]',
    blue: 'border-sky-100 bg-sky-50 text-sky-700',
    amber: 'border-amber-100 bg-amber-50 text-amber-700',
    green: 'border-emerald-100 bg-emerald-50 text-emerald-700',
  }[tone]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,39,62,.04)] transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold text-slate-500">{title}</p>
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl border ${toneClass}`}>{icon}</span>
      </div>
      <p className="mt-4 text-3xl font-black text-[#0D273E]">{value.toLocaleString('en-IN')}</p>
    </div>
  )
}

export default FAQQuestionsPage
