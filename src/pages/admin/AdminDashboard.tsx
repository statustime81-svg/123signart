import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import {
  LogOut,
  LayoutDashboard,
  AlertCircle,
  RefreshCw,
  Inbox,
  CalendarDays,
  CalendarRange,
  CalendarCheck,
  Clock3,
  TrendingUp,
  ArrowUpRight,
  Activity,
  MessageCircleQuestion,
} from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'

import { adminLogout } from '../../services/authService'
import { getAllEnquiries, updateEnquiryStatus } from '../../services/enquiryAdminService'
import EnquiryTable from '../../components/admin/EnquiryTable'
import type { Enquiry, EnquiryStatus } from '../../types/enquiry'


type ChartPeriod = 'week' | 'sixMonths' | 'year'

interface ChartPoint {
  label: string
  value: number
  tooltip: string
}

function getEnquiryDate(enquiry: Enquiry): Date | null {
  const date = new Date(enquiry.created_at)
  return Number.isNaN(date.getTime()) ? null : date
}

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

function isSameMonth(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
}

function isSameYear(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear()
}

function isThisWeek(date: Date, today: Date) {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const day = (start.getDay() + 6) % 7
  start.setDate(start.getDate() - day)
  return date >= start && date <= today
}

function AnimatedNumber({ value }: { value: number }) {
  const [count, setCount] = useState(0)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reducedMotion) return
    let frame = 0
    let startTime = 0
    const duration = 800
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setCount(Math.round(value * eased))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame((timestamp) => {
      setCount(0)
      startTime = timestamp
      animate(timestamp)
    })
    return () => cancelAnimationFrame(frame)
  }, [value, reducedMotion])

  return <span className="tabular-nums">{(reducedMotion ? value : count).toLocaleString('en-IN')}</span>
}

function buildChartData(enquiries: Enquiry[], period: ChartPeriod, today: Date): ChartPoint[] {
  if (period === 'week') {
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6 + index)
      const value = enquiries.filter((item) => {
        const created = getEnquiryDate(item)
        return created ? isSameDay(created, date) : false
      }).length
      return {
        label: date.toLocaleDateString('en-IN', { weekday: 'short' }),
        value,
        tooltip: `${date.toLocaleDateString('en-IN')} · ${value} enquiries`,
      }
    })
  }

  const months = period === 'sixMonths' ? 6 : 12
  return Array.from({ length: months }, (_, index) => {
    const offset = months - 1 - index
    const date = new Date(today.getFullYear(), today.getMonth() - offset, 1)
    const value = enquiries.filter((item) => {
      const created = getEnquiryDate(item)
      return created ? isSameMonth(created, date) : false
    }).length
    const label = date.toLocaleDateString('en-IN', { month: 'short' })
    return { label, value, tooltip: `${label} ${date.getFullYear()} · ${value} enquiries` }
  })
}

function EnquiryActivityChart({
  data,
  period,
  onPeriodChange,
}: {
  data: ChartPoint[]
  period: ChartPeriod
  onPeriodChange: (period: ChartPeriod) => void
}) {
  const width = 1000
  const height = 310
  const left = 48
  const right = 22
  const top = 25
  const bottom = 252
  const chartWidth = width - left - right
  const chartHeight = bottom - top
  const maxValue = Math.max(...data.map((point) => point.value), 1)
  const points = data.map((item, index) => ({
    ...item,
    x: left + (index / Math.max(data.length - 1, 1)) * chartWidth,
    y: bottom - (item.value / maxValue) * chartHeight,
  }))

  let linePath = ''
  if (points.length) {
    linePath = `M ${points[0].x} ${points[0].y}`
    for (let index = 1; index < points.length; index += 1) {
      const previous = points[index - 1]
      const current = points[index]
      const controlX = (previous.x + current.x) / 2
      linePath += ` C ${controlX} ${previous.y}, ${controlX} ${current.y}, ${current.x} ${current.y}`
    }
  }

  const areaPath = points.length
    ? `${linePath} L ${points[points.length - 1].x} ${bottom} L ${left} ${bottom} Z`
    : ''
  const total = data.reduce((sum, point) => sum + point.value, 0)
  const peak = data.reduce<ChartPoint | null>((highest, point) => {
    if (!highest || point.value > highest.value) return point
    return highest
  }, null)
  const labels: Record<ChartPeriod, string> = {
    week: 'Last 7 days',
    sixMonths: 'Last 6 months',
    year: 'Last 12 months',
  }
  const yTicks = [maxValue, Math.ceil(maxValue / 2), 0]

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_38px_rgba(15,39,62,.07)]">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-7">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C5A04B]/25 bg-[#F8F2E4] text-[#A77A25]"><Activity size={21} /></span>
          <div>
            <h2 className="text-lg font-bold text-[#0D273E]">Enquiry Activity</h2>
            <p className="mt-1 text-xs text-slate-500">Track your incoming customer enquiries</p>
          </div>
        </div>
        <div className="flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
          {([['week', '7 Days'], ['sixMonths', '6 Months'], ['year', '12 Months']] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => onPeriodChange(key)}
              aria-pressed={period === key}
              className={`rounded-lg px-3 py-2 text-[11px] font-bold transition-all duration-200 sm:px-4 ${
                period === key
                  ? 'bg-gradient-to-b from-[#F0D27C] to-[#B88E39] text-[#17283A] shadow-sm'
                  : 'text-slate-500 hover:bg-white hover:text-[#0D273E]'
              }`}
            >{label}</button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4 px-5 pt-6 sm:px-7">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Total enquiries · {labels[period]}</p>
          <h3 className="mt-2 text-4xl font-black tracking-tight text-[#0D273E]"><AnimatedNumber value={total} /></h3>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#C5A04B]/25 bg-[#FBF7EC] px-3 py-2 text-[10px] font-bold text-[#967022]">
          <TrendingUp size={14} /> Peak: {peak?.label ?? '—'} ({peak?.value ?? 0})
        </div>
      </div>

      <div className="px-2 pb-2 pt-5 sm:px-6">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full overflow-visible" role="img" aria-label={`Enquiry activity chart for ${labels[period]}`}>
          <defs>
            <linearGradient id="enquiryAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C5A04B" stopOpacity=".25" />
              <stop offset="100%" stopColor="#C5A04B" stopOpacity="0" />
            </linearGradient>
          </defs>
          {yTicks.map((tick, index) => {
            const y = top + (index / 2) * chartHeight
            return (
              <g key={`${tick}-${index}`}>
                <line x1={left} y1={y} x2={width - right} y2={y} stroke="#E8EDF2" strokeDasharray="5 7" />
                <text x={left - 13} y={y + 4} textAnchor="end" fill="#8996A5" fontSize="12">{tick}</text>
              </g>
            )
          })}
          {points.length > 0 && <path d={areaPath} fill="url(#enquiryAreaFill)" />}
          {points.length > 0 && <path d={linePath} fill="none" stroke="#B88E39" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength="100" className="enquiry-chart-line" />}
          {points.map((point, index) => (
            <g key={`${point.label}-${index}`}>
              <circle cx={point.x} cy={point.y} r="11" fill="#C5A04B" opacity=".12" />
              <circle cx={point.x} cy={point.y} r="5" fill="#FFFFFF" stroke="#B88E39" strokeWidth="3" className="enquiry-chart-dot" style={{ animationDelay: `${index * 65}ms` }}>
                <title>{point.tooltip}</title>
              </circle>
              <text x={point.x} y="282" textAnchor="middle" fill="#748294" fontSize="12">{point.label}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:px-7">
        <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#B88E39]" /><span className="text-[10px] font-semibold text-slate-500">Incoming enquiries</span></div>
        <p className="text-[10px] font-semibold text-slate-400">{labels[period]} · Actual records</p>
      </div>
    </section>
  )
}

function AdminDashboard() {
  const navigate = useNavigate()
  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [chartPeriod, setChartPeriod] = useState<ChartPeriod>('sixMonths')
  const [today] = useState(() => new Date())

  const fetchEnquiries = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getAllEnquiries()
      setEnquiries(data)
    } catch (err) {
      console.error('Fetch enquiries error:', err)
      setError(err instanceof Error ? err.message : 'Unable to load enquiries.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchEnquiries()
    }, 0)
    return () => window.clearTimeout(timer)
  }, [fetchEnquiries])

  const stats = useMemo(() => {
    const countBy = (matcher: (date: Date) => boolean) => enquiries.filter((item) => {
      const date = getEnquiryDate(item)
      return date ? matcher(date) : false
    }).length
    return {
      all: enquiries.length,
      today: countBy((date) => isSameDay(date, today)),
      week: countBy((date) => isThisWeek(date, today)),
      month: countBy((date) => isSameMonth(date, today)),
      year: countBy((date) => isSameYear(date, today)),
    }
  }, [enquiries, today])

  const chartData = useMemo(() => buildChartData(enquiries, chartPeriod, today), [enquiries, chartPeriod, today])

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    const previousEnquiries = enquiries
    setUpdatingId(id)
    setEnquiries((current) => current.map((item) => (item.id === id ? { ...item, status } : item)))
    try {
      await updateEnquiryStatus(id, status)
      toast.success('Enquiry status updated!')
    } catch (err) {
      console.error('Status update error:', err)
      setEnquiries(previousEnquiries)
      toast.error(err instanceof Error ? err.message : 'Unable to update status.')
    } finally {
      setUpdatingId(null)
    }
  }

  const handleLogout = async () => {
    try {
      await adminLogout()
      navigate('/admin/login', { replace: true })
    } catch (err) {
      console.error('Logout error:', err)
      toast.error('Logout failed. Please try again.')
    }
  }

  const cards = [
    { key: 'all' as const, title: 'All Enquiries', value: stats.all, description: 'Total received', icon: Inbox, iconClass: 'bg-[#FBF5E8] text-[#A77A25]' },
    { key: 'today' as const, title: 'Today', value: stats.today, description: 'Received today', icon: Clock3, iconClass: 'bg-sky-50 text-sky-600' },
    { key: 'week' as const, title: 'This Week', value: stats.week, description: 'Current week', icon: CalendarCheck, iconClass: 'bg-emerald-50 text-emerald-600' },
    { key: 'month' as const, title: 'This Month', value: stats.month, description: 'Current month', icon: CalendarDays, iconClass: 'bg-amber-50 text-amber-700' },
    { key: 'year' as const, title: 'This Year', value: stats.year, description: 'Current year', icon: CalendarRange, iconClass: 'bg-slate-100 text-slate-600' },
  ]

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F5F7FA] text-[#17283A]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500;6..96,600&display=swap');

        @keyframes dashboardFadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes chartLineDraw { from { stroke-dasharray: 100; stroke-dashoffset: 100; } to { stroke-dasharray: 100; stroke-dashoffset: 0; } }
        @keyframes chartDotReveal { from { opacity: 0; transform: scale(.5); } to { opacity: 1; transform: scale(1); } }
        .dashboard-enter { animation: dashboardFadeUp .5s cubic-bezier(.2,.8,.2,1) both; }
        .dashboard-delay-1 { animation-delay: .04s; }
        .dashboard-delay-2 { animation-delay: .08s; }
        .dashboard-delay-3 { animation-delay: .12s; }
        .dashboard-delay-4 { animation-delay: .16s; }
        .dashboard-delay-5 { animation-delay: .20s; }
        .enquiry-chart-line { stroke-dasharray: 100; stroke-dashoffset: 100; animation: chartLineDraw 1.2s ease-out forwards; }
        .enquiry-chart-dot { opacity: 0; transform-box: fill-box; transform-origin: center; animation: chartDotReveal .4s ease forwards; }
        @media (prefers-reduced-motion: reduce) { .dashboard-enter, .enquiry-chart-line, .enquiry-chart-dot { animation: none !important; opacity: 1; transform: none; stroke-dashoffset: 0; } }
      `}</style>

      <Toaster position="top-right" toastOptions={{ duration: 3000, style: { borderRadius: '12px', fontSize: '13px' } }} />

      {/* Fixed navbar: stays pinned even when an outer layout uses overflow-x-hidden */}
      <header className="fixed inset-x-0 top-0 z-[1000] w-full border-b border-[#C5A04B]/30 bg-[#0D273E]/95 text-white shadow-[0_8px_28px_rgba(13,39,62,.16)] backdrop-blur-xl">
        <div className="flex w-full items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF65]/35 bg-white/5 text-[#D4AF65]"><LayoutDashboard size={21} /></div>
            <div>
              <p
                className="text-[23px] font-semibold leading-none tracking-[0.035em] sm:text-[26px]"
                style={{ fontFamily: "'Bodoni Moda', 'Didot', 'Bodoni MT', serif" }}
              >
                123<span className="text-[#D4AF65]">SIGNART</span>
              </p>
              <p className="mt-0.5 text-[9px] font-semibold tracking-[0.2em] text-white/55">ADMINISTRATION PANEL</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => navigate('/admin/faq-questions')}
              className="flex h-10 items-center gap-2 rounded-lg border border-[#D4AF65]/45 bg-white/5 px-3 text-xs font-semibold text-[#F0D27C] transition hover:border-[#D4AF65] hover:bg-[#D4AF65]/10 sm:px-4"
            >
              <MessageCircleQuestion size={15} />
              <span className="hidden sm:inline">FAQ Questions</span>
            </button>
            <button type="button" onClick={() => void fetchEnquiries()} disabled={loading} className="flex h-10 items-center gap-2 rounded-lg border border-white/25 px-3 text-xs font-semibold text-white/90 transition hover:border-[#D4AF65] hover:bg-white/10 disabled:opacity-50 sm:px-4">
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /><span className="hidden sm:inline">Refresh</span>
            </button>
            <button type="button" onClick={() => void handleLogout()} className="flex h-10 items-center gap-2 rounded-lg bg-gradient-to-b from-[#F0D27C] to-[#B88E39] px-3 text-xs font-bold text-[#101D2B] shadow-sm transition hover:brightness-105 sm:px-5"><LogOut size={16} />Logout</button>
          </div>
        </div>
      </header>

      {/* Top padding compensates for the fixed 68px navbar */}
      <main className="w-full px-4 pb-7 pt-[92px] sm:px-6 sm:pt-[96px] lg:px-8 lg:pb-9 lg:pt-[104px]">
        <div className="dashboard-enter mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[#A77A25]"><span className="h-2 w-2 rounded-full bg-[#C5A04B]" />OVERVIEW / ANALYTICS</div>
            <h1 className="text-3xl font-black tracking-tight text-[#0D273E] sm:text-4xl">Dashboard<span className="text-[#B88E39]">.</span></h1>
            <p className="mt-2 text-sm text-slate-500">Monitor and manage your customer enquiries.</p>
          </div>
          <div className="flex items-center gap-3 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:self-auto">
            <CalendarDays size={19} className="text-[#B88E39]" />
            <div>
              <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">TODAY</p>
              <p className="mt-0.5 text-xs font-bold text-[#0D273E]">{today.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-7 flex flex-col gap-4 rounded-2xl border border-red-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3"><AlertCircle size={22} className="mt-0.5 shrink-0 text-red-500" /><div><h2 className="font-bold text-[#0D273E]">Unable to load enquiries</h2><p className="mt-1 text-sm text-red-600">{error}</p></div></div>
            <button type="button" onClick={() => void fetchEnquiries()} className="rounded-lg bg-[#0D273E] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#B88E39]">TRY AGAIN</button>
          </div>
        )}

        {loading ? (
          <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {[1, 2, 3, 4, 5].map((item) => <div key={item} className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white" />)}
            <div className="h-[350px] animate-pulse rounded-2xl border border-slate-200 bg-white sm:col-span-2 lg:col-span-3 xl:col-span-5" />
          </div>
        ) : !error && (
          <div className="w-full space-y-7">
            <section className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {cards.map((card, index) => {
                const Icon = card.icon
                return (
                  <button
                    key={card.key}
                    type="button"
                    onClick={() => navigate(`/admin/enquiries/${card.key}`)}
                    aria-label={`Open ${card.title} records`}
                    className={`dashboard-enter dashboard-delay-${index + 1} group relative min-h-[150px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-[0_8px_25px_rgba(15,39,62,.045)] transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.015] hover:border-[#C5A04B]/65 hover:shadow-[0_18px_38px_rgba(15,39,62,.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04B] focus-visible:ring-offset-2 active:scale-[.99]`}
                  >
                    <div className="flex items-start justify-between">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl border border-transparent transition-all duration-300 group-hover:scale-110 group-hover:border-[#C5A04B]/25 group-hover:shadow-[0_5px_18px_rgba(197,160,75,.18)] ${card.iconClass}`}><Icon size={21} /></div>
                      <ArrowUpRight size={17} className="text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#A77A25]" />
                    </div>
                    <div className="mt-4">
                      <p className="text-xs font-semibold text-slate-600 transition group-hover:text-[#A77A25]">{card.title}</p>
                      <h2 className="mt-1 text-3xl font-black tracking-tight text-[#0D273E]"><AnimatedNumber value={card.value} /></h2>
                      <p className="mt-1.5 text-[10px] text-slate-400">{card.description}</p>
                    </div>
                    <div className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#F0D27C] to-[#A87B2C] transition-transform duration-300 group-hover:scale-x-100" />
                  </button>
                )
              })}
            </section>

            <EnquiryActivityChart data={chartData} period={chartPeriod} onPeriodChange={setChartPeriod} />

            <section className="dashboard-enter w-full space-y-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="mb-2 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[#A77A25]"><Inbox size={15} />CUSTOMER MANAGEMENT</div>
                  <h2 className="text-2xl font-black text-[#0D273E] sm:text-3xl">Enquiry Management<span className="text-[#B88E39]">.</span></h2>
                  <p className="mt-2 text-xs text-slate-500">Showing all enquiries. Select a customer to view complete details.</p>
                </div>
                <div className="flex items-center gap-2 self-start rounded-xl border border-[#C5A04B]/30 bg-white px-4 py-3 shadow-sm sm:self-auto"><span className="h-2 w-2 rounded-full bg-[#C5A04B]" /><span className="text-xs font-bold text-[#0D273E]">{enquiries.length.toLocaleString('en-IN')}</span><span className="text-xs text-slate-500">records</span></div>
              </div>
              <EnquiryTable enquiries={enquiries} updatingId={updatingId} onStatusChange={handleStatusChange} onRefresh={() => void fetchEnquiries()} />
            </section>
          </div>
        )}

        <footer className="mt-10 flex w-full flex-col justify-between gap-3 border-t border-slate-200 py-6 sm:flex-row sm:items-center">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#0D273E]">123<span className="text-[#B88E39]">SIGNART</span></p>
          <p className="text-[10px] text-slate-400">Administration Panel · All Work Advance Solution</p>
        </footer>
      </main>
    </div>
  )
}

export default AdminDashboard
