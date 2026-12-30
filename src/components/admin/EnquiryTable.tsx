import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { Enquiry, EnquiryStatus } from '../../types/enquiry'
import {
  Search,
  RefreshCw,
  Eye,
  X,
  Phone,
  MessageCircle,
  CalendarDays,
  Clock3,
  UserRound,
  BriefcaseBusiness,
  Ruler,
  FileText,
  ArrowUpDown,
  ChevronDown,
  Sparkles,
} from 'lucide-react'

interface EnquiryTableProps {
  enquiries: Enquiry[]
  updatingId: string | null
  onStatusChange: (id: string, status: EnquiryStatus) => void
  onRefresh: () => void
}

type DateFilter = 'all' | 'today' | 'week' | 'month' | 'year'
type SortOrder = 'newest' | 'oldest'

const statusStyles: Record<EnquiryStatus, string> = {
  new: 'border-sky-200 bg-sky-50 text-sky-700',
  contacted: 'border-amber-200 bg-amber-50 text-amber-700',
  completed: 'border-emerald-200 bg-emerald-50 text-emerald-700',
}

const statusDots: Record<EnquiryStatus, string> = {
  new: 'bg-sky-500',
  contacted: 'bg-amber-500',
  completed: 'bg-emerald-500',
}

function formatDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Invalid date'
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

function formatTime(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
}

function getInitials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] ?? '').join('').toUpperCase()
}

function getWhatsAppNumber(phone: string) {
  const digits = phone.replace(/\D/g, '')
  return digits.length === 10 ? `91${digits}` : digits
}

function isWithinDateFilter(value: string, filter: DateFilter) {
  if (filter === 'all') return true
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return false
  const now = new Date()

  if (filter === 'today') return date.toDateString() === now.toDateString()

  if (filter === 'week') {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const mondayOffset = (start.getDay() + 6) % 7
    start.setDate(start.getDate() - mondayOffset)
    return date >= start && date <= now
  }

  if (filter === 'month') {
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
  }

  return date.getFullYear() === now.getFullYear()
}

function EnquiryDetailsDrawer({
  enquiry,
  onClose,
  onStatusChange,
  updating,
}: {
  enquiry: Enquiry
  onClose: () => void
  onStatusChange: (status: EnquiryStatus) => void
  updating: boolean
}) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleEscape)
    }
  }, [onClose])

  const whatsappNumber = getWhatsAppNumber(enquiry.phone)

  return createPortal(
    <div className="fixed inset-0 z-[99999]">
      <button type="button" aria-label="Close customer details" onClick={onClose} className="absolute inset-0 h-full w-full cursor-default bg-[#0D273E]/45 backdrop-blur-[3px] animate-[drawerFade_.22s_ease_both]" />
      <style>{`
        @keyframes drawerFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes drawerSlide { from { transform: translateX(100%); } to { transform: translateX(0); } }
        .customer-drawer { animation: drawerSlide .34s cubic-bezier(.22,.8,.25,1) both; }
        .customer-drawer-scroll::-webkit-scrollbar { width: 5px; }
        .customer-drawer-scroll::-webkit-scrollbar-thumb { background: rgba(184,142,57,.38); border-radius: 20px; }
      `}</style>

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Customer enquiry details"
        className="customer-drawer customer-drawer-scroll absolute right-0 top-0 flex h-[100dvh] w-full flex-col overflow-y-auto border-l border-[#C5A04B]/45 bg-[#FFFFFF] shadow-[-20px_0_65px_rgba(13,39,62,.20)] sm:w-[40vw] sm:min-w-[420px] sm:max-w-[620px] lg:w-[38vw]"
      >
        <div className="sticky top-0 z-20 flex shrink-0 items-center justify-between border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C5A04B]/30 bg-[#FBF6EA] text-[#A77A25]"><UserRound size={20} /></div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[1.8px] text-[#A77A25]">Customer Information</p>
              <h2 className="mt-1 text-base font-bold text-[#0D273E]">Enquiry Details</h2>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close details" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"><X size={19} /></button>
        </div>

        <div className="flex-1 space-y-5 p-4 sm:p-6">
          <div className="rounded-2xl border border-[#C5A04B]/30 bg-[radial-gradient(circle_at_95%_0%,rgba(212,175,101,.16),transparent_38%),linear-gradient(135deg,#FFFFFF_0%,#FBFAF6_100%)] p-5 shadow-[0_8px_25px_rgba(13,39,62,.05)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#C5A04B]/45 bg-gradient-to-br from-[#F1D98F] to-[#B88E39] text-xl font-black text-[#0D273E]">{getInitials(enquiry.name || 'C')}</div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A77A25]">Customer</p>
                  <h3 className="mt-1 truncate text-lg font-bold text-[#0D273E]">{enquiry.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{enquiry.phone}</p>
                </div>
              </div>
              <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-bold capitalize ${statusStyles[enquiry.status]}`}><span className={`h-2 w-2 rounded-full ${statusDots[enquiry.status]}`} />{enquiry.status}</span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <a href={`tel:${enquiry.phone}`} className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#F0D27C] to-[#B88E39] px-3 py-2.5 text-xs font-bold text-[#13283A] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><Phone size={15} />Call Customer</a>
              <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#000000" }}
                  className="!text-black flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold transition hover:-translate-y-0.5 hover:bg-emerald-100"
                >
                  <MessageCircle
                    size={15}
                    style={{ color: "#000000" }}
                  />
                  <span style={{ color: "#000000" }}>
                    WhatsApp
                  </span>
                </a>
            </div>
          </div>

          <section>
            <SectionHeading icon={<UserRound size={16} />} title="Contact Information" />
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <InfoCard label="Full Name" value={enquiry.name} />
              <InfoCard label="Phone Number" value={enquiry.phone} />
            </div>
          </section>

          <section>
            <SectionHeading icon={<BriefcaseBusiness size={16} />} title="Project Information" />
            <div className="space-y-2">
              <InfoRow icon={<BriefcaseBusiness size={17} />} label="Selected Service" value={enquiry.service} />
              <InfoRow icon={<Ruler size={17} />} label="Project Size" value={enquiry.size || 'Not specified'} />
            </div>
          </section>

          <section>
            <SectionHeading icon={<FileText size={16} />} title="Customer Message / Query" />
            <div className="min-h-24 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="whitespace-pre-wrap text-sm leading-6 text-slate-600">{enquiry.message || 'No message provided.'}</p>
            </div>
          </section>

          <section>
            <SectionHeading icon={<CalendarDays size={16} />} title="Submission Information" />
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <InfoRow icon={<CalendarDays size={16} />} label="Submitted Date" value={formatDate(enquiry.created_at)} />
              <InfoRow icon={<Clock3 size={16} />} label="Submitted Time" value={formatTime(enquiry.created_at)} />
            </div>
          </section>

          <section className="rounded-xl border border-[#C5A04B]/30 bg-[#FFFCF5] p-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#0D273E]"><Sparkles size={16} className="text-[#A77A25]" />Manage Enquiry Status</h3>
            <p className="mt-1.5 text-xs leading-5 text-slate-500">Update the current progress of this customer enquiry.</p>
            <div className="relative mt-3">
              <select value={enquiry.status} disabled={updating} onChange={(event) => onStatusChange(event.target.value as EnquiryStatus)} className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-10 text-sm font-semibold capitalize text-[#0D273E] outline-none transition focus:border-[#B88E39] focus:ring-2 focus:ring-[#C5A04B]/15 disabled:opacity-50">
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="completed">Completed</option>
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#A77A25]" />
            </div>
            {updating && <p className="mt-2 flex items-center gap-2 text-xs text-[#A77A25]"><RefreshCw size={13} className="animate-spin" />Updating status...</p>}
          </section>

          <p className="border-t border-slate-100 pt-4 text-[11px] leading-5 text-slate-400">Customer information is displayed from the submitted enquiry record.</p>
        </div>

        <div className="sticky bottom-0 flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 bg-white/95 px-5 py-3.5 backdrop-blur-xl sm:px-6">
          <p className="text-[10px] font-bold tracking-wide text-[#A77A25]">123SIGNART · ADMIN PANEL</p>
          <button type="button" onClick={onClose} className="rounded-lg border border-[#C5A04B]/50 px-4 py-2 text-xs font-semibold text-[#8E6924] transition hover:bg-[#FBF4E5]">Close Details</button>
        </div>
      </aside>
    </div>,
    document.body,
  )
}

function SectionHeading({ icon, title }: { icon: ReactNode; title: string }) {
  return <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#0D273E]"><span className="text-[#A77A25]">{icon}</span>{title}</h3>
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl border border-slate-200 bg-white p-3.5"><p className="text-[11px] text-slate-400">{label}</p><p className="mt-1.5 break-words text-sm font-semibold text-[#0D273E]">{value || '—'}</p></div>
}

function InfoRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FBF5E8] text-[#A77A25]">{icon}</div>
    <div className="min-w-0"><p className="text-[11px] text-slate-400">{label}</p><p className="mt-1 break-words text-sm font-semibold text-[#0D273E]">{value || '—'}</p></div>
  </div>
}

export default function EnquiryTable({ enquiries, updatingId, onStatusChange, onRefresh }: EnquiryTableProps) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState<DateFilter>('all')
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest')
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null)

  useEffect(() => {
    if (!selectedEnquiry) return
    const latest = enquiries.find((item) => item.id === selectedEnquiry.id)
    if (latest && latest !== selectedEnquiry) setSelectedEnquiry(latest)
  }, [enquiries, selectedEnquiry])

  const filteredEnquiries = useMemo(() => {
    const query = search.toLowerCase().trim()
    return [...enquiries]
      .filter((item) => {
        const matchesSearch = !query ||
          item.name?.toLowerCase().includes(query) ||
          item.phone?.toLowerCase().includes(query) ||
          item.service?.toLowerCase().includes(query) ||
          item.message?.toLowerCase().includes(query) ||
          item.size?.toLowerCase().includes(query)
        const matchesStatus = statusFilter === 'all' || item.status === statusFilter
        const matchesDate = isWithinDateFilter(item.created_at, dateFilter)
        return matchesSearch && matchesStatus && matchesDate
      })
      .sort((a, b) => {
        const dateA = new Date(a.created_at).getTime()
        const dateB = new Date(b.created_at).getTime()
        return sortOrder === 'newest' ? dateB - dateA : dateA - dateB
      })
  }, [enquiries, search, statusFilter, dateFilter, sortOrder])

  return (
    <>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_38px_rgba(15,39,62,.07)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-white to-[#FCFAF5] px-5 py-5 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C5A04B]/25 bg-[#FBF5E8] text-[#A77A25]"><FileText size={21} /></div>
            <div><h2 className="text-lg font-bold text-[#0D273E]">Customer Enquiries</h2><p className="mt-1 text-xs text-slate-500">View customer requests and manage their status.</p></div>
          </div>
          <button type="button" onClick={onRefresh} className="flex items-center gap-2 rounded-lg border border-[#C5A04B]/45 bg-white px-4 py-2.5 text-xs font-bold text-[#8E6924] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#FBF5E8] hover:shadow-md"><RefreshCw size={15} />Refresh Data</button>
        </div>

        <div className="space-y-4 px-5 py-5 sm:px-7">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[1.5fr_.85fr_.85fr_.9fr]">
            <div className="relative"><Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input type="text" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, phone, service or message..." className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-sm text-[#0D273E] outline-none transition placeholder:text-slate-400 focus:border-[#C5A04B] focus:ring-2 focus:ring-[#C5A04B]/15" /></div>
            <div className="relative"><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-white px-4 pr-10 text-sm text-[#334155] outline-none focus:border-[#C5A04B]"><option value="all">All Statuses</option><option value="new">New</option><option value="contacted">Contacted</option><option value="completed">Completed</option></select><ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" /></div>
            <div className="relative"><select value={dateFilter} onChange={(event) => setDateFilter(event.target.value as DateFilter)} className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-white px-4 pr-10 text-sm text-[#334155] outline-none focus:border-[#C5A04B]"><option value="all">All Dates</option><option value="today">Today</option><option value="week">This Week</option><option value="month">This Month</option><option value="year">This Year</option></select><ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" /></div>
            <div className="relative"><select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as SortOrder)} className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-white px-4 pr-10 text-sm text-[#334155] outline-none focus:border-[#C5A04B]"><option value="newest">Newest First</option><option value="oldest">Oldest First</option></select><ArrowUpDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" /></div>
          </div>

          <div className="flex items-center justify-between gap-3"><p className="text-xs text-slate-500">Showing <span className="font-bold text-[#A77A25]">{filteredEnquiries.length}</span> of {enquiries.length} enquiries</p><span className="flex items-center gap-2 text-xs text-slate-400"><span className="h-2 w-2 rounded-full bg-[#C5A04B]" />Live Records</span></div>
        </div>

        <div className="mx-3 mb-4 overflow-hidden rounded-xl border border-slate-200 sm:mx-5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">
              <thead><tr className="border-b border-[#C5A04B]/20 bg-[#F8F7F3]">{['Customer', 'Service', 'Message / Query', 'Submitted', 'Status', 'Details'].map((heading) => <th key={heading} className={`px-4 py-3 text-[10px] font-bold uppercase tracking-wide text-[#8E6924] ${heading === 'Details' ? 'text-center' : ''}`}>{heading}</th>)}</tr></thead>
              <tbody>
                {filteredEnquiries.map((item) => (
                  <tr key={item.id} onClick={() => setSelectedEnquiry(item)} className="group cursor-pointer border-b border-slate-100 transition-all duration-200 last:border-0 hover:bg-[#FFFCF5] hover:shadow-[inset_3px_0_0_#C5A04B]">
                    <td className="px-4 py-4"><div className="flex items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A04B]/35 bg-gradient-to-br from-[#F8E8B8] to-[#E8D5A1] text-sm font-bold text-[#69501D]">{getInitials(item.name || 'C')}</div><div><p className="font-semibold text-[#0D273E] transition group-hover:text-[#9A7226]">{item.name}</p><p className="mt-1 text-xs text-slate-400">{item.phone}</p></div></div></td>
                    <td className="px-4 py-4"><p className="max-w-[210px] text-sm font-semibold text-[#334155]">{item.service}</p>{item.size && <p className="mt-1 text-xs text-slate-400">Size: {item.size}</p>}</td>
                    <td className="px-4 py-4"><p className="max-w-[180px] truncate text-sm text-slate-500">{item.message || 'No message provided'}</p></td>
                    <td className="px-4 py-4"><p className="text-sm font-semibold text-[#334155]">{formatDate(item.created_at)}</p><p className="mt-1 text-xs text-slate-400">{formatTime(item.created_at)}</p></td>
                    <td className="px-4 py-4" onClick={(event) => event.stopPropagation()}><select value={item.status} disabled={updatingId === item.id} onChange={(event) => onStatusChange(item.id, event.target.value as EnquiryStatus)} className={`min-w-[125px] cursor-pointer rounded-lg border px-3 py-2 text-xs font-bold capitalize outline-none disabled:opacity-50 ${statusStyles[item.status]}`}><option value="new">New</option><option value="contacted">Contacted</option><option value="completed">Completed</option></select></td>
                    <td className="px-4 py-4 text-center"><button type="button" onClick={(event) => { event.stopPropagation(); setSelectedEnquiry(item) }} title="View enquiry details" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C5A04B]/30 bg-[#FBF5E8] text-[#9B7428] transition hover:-translate-y-0.5 hover:border-[#B88E39] hover:bg-[#EFD995] hover:shadow-md"><Eye size={16} /></button></td>
                  </tr>
                ))}
                {filteredEnquiries.length === 0 && <tr><td colSpan={6} className="px-5 py-16 text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 text-slate-400"><Search size={23} /></div><p className="mt-4 font-semibold text-[#0D273E]">No enquiries found</p><p className="mt-1 text-sm text-slate-400">Try changing your search or filters.</p></td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-5 pb-5 text-xs text-slate-400 sm:px-7"><p>Showing {filteredEnquiries.length} of {enquiries.length} records</p><p className="font-bold tracking-wide text-[#A77A25]">123SIGNART - CUSTOMER ENQUIRIES</p></div>
      </section>

      {selectedEnquiry && <EnquiryDetailsDrawer enquiry={selectedEnquiry} onClose={() => setSelectedEnquiry(null)} onStatusChange={(status) => onStatusChange(selectedEnquiry.id, status)} updating={updatingId === selectedEnquiry.id} />}
    </>
  )
}
