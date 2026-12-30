import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { ArrowLeft, CalendarDays, LayoutDashboard, LogOut, RefreshCw, AlertCircle } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'

import { adminLogout } from '../../services/authService'
import { getAllEnquiries, updateEnquiryStatus } from '../../services/enquiryAdminService'
import EnquiryTable from '../../components/admin/EnquiryTable'
import type { Enquiry, EnquiryStatus } from '../../types/enquiry'

type FilterScope = 'all' | 'today' | 'week' | 'month' | 'year'

const periodLabels: Record<FilterScope, string> = {
  all: 'All Enquiries',
  today: "Today's Enquiries",
  week: 'This Week',
  month: 'This Month',
  year: 'This Year',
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
  const mondayOffset = (start.getDay() + 6) % 7
  start.setDate(start.getDate() - mondayOffset)
  return date >= start && date <= today
}

function isInPeriod(enquiry: Enquiry, period: FilterScope, today: Date) {
  if (period === 'all') return true
  const date = getEnquiryDate(enquiry)
  if (!date) return false
  if (period === 'today') return isSameDay(date, today)
  if (period === 'week') return isThisWeek(date, today)
  if (period === 'month') return isSameMonth(date, today)
  return isSameYear(date, today)
}

export default function EnquiryPeriodPage() {
  const navigate = useNavigate()
  const { period: rawPeriod } = useParams<{ period: string }>()
  const validPeriod = ['all', 'today', 'week', 'month', 'year'].includes(rawPeriod ?? '')
  const period = (validPeriod ? rawPeriod : 'all') as FilterScope

  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [today] = useState(() => new Date())

  useEffect(() => {
    if (!validPeriod) navigate('/admin/dashboard', { replace: true })
  }, [validPeriod, navigate])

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
    void fetchEnquiries()
  }, [fetchEnquiries])

  const filteredEnquiries = useMemo(
    () => enquiries.filter((item) => isInPeriod(item, period, today)),
    [enquiries, period, today],
  )

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    const previous = enquiries
    setUpdatingId(id)
    setEnquiries((current) => current.map((item) => item.id === id ? { ...item, status } : item))
    try {
      await updateEnquiryStatus(id, status)
      toast.success('Enquiry status updated!')
    } catch (err) {
      console.error('Status update error:', err)
      setEnquiries(previous)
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

  return (
    <div className="min-h-screen w-full bg-[#F5F7FA] text-[#17283A]">
      <Toaster position="top-right" toastOptions={{ duration: 3000, style: { borderRadius: '12px', fontSize: '13px' } }} />

      <header className="sticky top-0 z-40 border-b border-[#C5A04B]/25 bg-[#0D273E] text-white shadow-[0_6px_24px_rgba(13,39,62,.15)]">
        <div className="flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF65]/35 bg-white/5 text-[#D4AF65]"><LayoutDashboard size={20} /></div>
            <div><p className="text-lg font-black tracking-[0.13em]">123<span className="text-[#D4AF65]">SIGNART</span></p><p className="text-[9px] font-semibold tracking-[0.2em] text-white/55">ADMINISTRATION PANEL</p></div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => void fetchEnquiries()} disabled={loading} className="flex h-10 items-center gap-2 rounded-lg border border-white/25 px-3 text-xs font-semibold text-white/90 transition hover:border-[#D4AF65] hover:bg-white/10 disabled:opacity-50"><RefreshCw size={15} className={loading ? 'animate-spin' : ''} /><span className="hidden sm:inline">Refresh</span></button>
            <button type="button" onClick={() => void handleLogout()} className="flex h-10 items-center gap-2 rounded-lg bg-gradient-to-b from-[#F0D27C] to-[#B88E39] px-3 text-xs font-bold text-[#101D2B] transition hover:brightness-105 sm:px-4"><LogOut size={15} />Logout</button>
          </div>
        </div>
      </header>

      <main className="w-full px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
        <button type="button" onClick={() => navigate('/admin/dashboard')} className="mb-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#0D273E] shadow-sm transition hover:-translate-y-0.5 hover:border-[#C5A04B]/50 hover:text-[#9A7226]"><ArrowLeft size={15} />Back to Dashboard</button>

        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[#A77A25]"><span className="h-2 w-2 rounded-full bg-[#C5A04B]" />CUSTOMER MANAGEMENT / ENQUIRIES</div>
            <h1 className="text-3xl font-black tracking-tight text-[#0D273E] sm:text-4xl">{periodLabels[period]}<span className="text-[#B88E39]">.</span></h1>
            <p className="mt-2 text-sm text-slate-500">Customer records for the selected dashboard period.</p>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <CalendarDays size={18} className="text-[#B88E39]" />
            <div><p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">MATCHING RECORDS</p><p className="mt-0.5 text-sm font-bold text-[#0D273E]">{filteredEnquiries.length.toLocaleString('en-IN')} enquiries</p></div>
          </div>
        </div>

        {error && <div className="mb-6 flex flex-col gap-4 rounded-xl border border-red-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-3"><AlertCircle size={20} className="mt-0.5 text-red-500" /><div><p className="font-bold text-[#0D273E]">Unable to load enquiries</p><p className="mt-1 text-sm text-red-600">{error}</p></div></div><button type="button" onClick={() => void fetchEnquiries()} className="rounded-lg bg-[#0D273E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#B88E39]">Try Again</button></div>}

        {loading ? (
          <div className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        ) : !error && (
          <EnquiryTable enquiries={filteredEnquiries} updatingId={updatingId} onStatusChange={handleStatusChange} onRefresh={() => void fetchEnquiries()} />
        )}

        <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-slate-200 py-6 sm:flex-row sm:items-center"><p className="text-[10px] font-bold tracking-[0.2em] text-[#0D273E]">123<span className="text-[#B88E39]">SIGNART</span></p><p className="text-[10px] text-slate-400">Administration Panel · All Work Advance Solution</p></footer>
      </main>
    </div>
  )
}
