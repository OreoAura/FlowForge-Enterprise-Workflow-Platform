'use client'

import { useEffect, useMemo, useState } from 'react'
import api from '@/lib/api'

import {
  Activity,
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  FileText,
  Filter,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react'

type AnalyticsData = {
  total_requests: number
  pending_requests: number
  approved_requests: number
  rejected_requests: number
  total_approvals: number
  approval_rate: number
}

type RequestData = {
  id: string
  title: string
  description?: string
  status: string
  user_id: string
  created_at: string
  updated_at: string
}

const navItems = [
  { label: 'Overview', icon: LayoutDashboard, key: 'dashboard' },
  { label: 'My requests', icon: FileText, key: 'tracking' },
  { label: 'Submit request', icon: Plus, key: 'submit' },
  { label: 'Analytics', icon: BarChart3, key: 'analytics' },
]

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Pending: 'bg-amber-50 text-amber-700 ring-amber-200',
    'In review': 'bg-blue-50 text-blue-700 ring-blue-200',
    Approved: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    Rejected: 'bg-rose-50 text-rose-700 ring-rose-200',
  }
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1
     ${styles[status] ?? 'bg-slate-50 text-slate-600 ring-slate-200'}`}>
     <span className="size-1.5 rounded-full bg-current" />{status}</span>
}

function MetricCard({ label, value, change, icon: Icon, tone = 'blue' }: { label: string; value: string; change: string; icon: typeof Activity; tone?: string }) {
  return <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
    <div className="flex items-start justify-between">
    <div className={`flex size-10 items-center justify-center rounded-lg ${tone === 'green' ? 'bg-emerald-50 text-emerald-600' : tone === 'amber' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}><Icon size={19} /></div>
    <button className="text-slate-300 hover:text-slate-500" aria-label="Metric options"><MoreHorizontal size={18} /></button>
    </div>
    <p className="mt-4 text-sm text-slate-500">{label}</p>
    <div className="mt-1 flex items-end gap-2">
    <p className="text-2xl font-semibold tracking-tight text-slate-950">{value}</p>
    <span className="mb-1 flex items-center text-xs font-medium text-emerald-600">
    <ArrowUpRight size={13} /> {change}</span></div>
  </div>
}

function Dashboard({ role, setPage }: { role: string; setPage: (page: string) => void }) {
  const isEmployee = role === 'Employee'
  const isAdmin = role === 'Admin'

  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [requestsData, setRequestsData] = useState<RequestData[]>([])

useEffect(() => {
  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/analytics')
      setAnalytics(response.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchRequests = async () => {
    try {
      const response = await api.get('/requests')
      setRequestsData(response.data.requests)
    } catch (err) {
      console.error(err)
    }
  }

  fetchAnalytics()
  fetchRequests()
}, [])
  return <div className="flex flex-col gap-7">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div>
    <p className="text-sm font-medium text-blue-600">Tuesday, September 10, 2026</p>
    <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">
    Good morning, {isEmployee ? 'Taylor' : isAdmin ? 'Avery' : 'Morgan'}</h1>
    <p className="mt-1 text-sm text-slate-500">Here&apos;s what&apos;s happening across your workflows today.</p>
    </div>
    <button onClick={() => setPage('submit')} 
    className="flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700">
    <Plus size={16} /> New request</button>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <MetricCard label={isEmployee ? 'Requests submitted' : 'Total requests'} 
    value={analytics ? analytics.total_requests.toString() : 'Loading...'} 
    change={isAdmin ? '12.8%' : '8.4%'} icon={ClipboardCheck} />
    <MetricCard label={isEmployee ? 'Awaiting approval' : 'Pending approvals'} 
    value={analytics ? analytics.pending_requests.toString() : 'Loading...'} change="4.6%" icon={Clock3} tone="amber" />
    <MetricCard label="Avg. turnaround" value="1.8 days" change="16.2%" icon={Zap} tone="green" />
    <MetricCard label={isAdmin ? 'Active workflows' : 'SLA health'} value={isAdmin ? '36' : '96.4%'} 
    change="2.1%" icon={ShieldCheck} /> 
    </div>
    <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
      <div className="rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div>
      <h2 className="font-semibold text-slate-950">Request volume</h2>
      <p className="mt-0.5 text-xs text-slate-500">Requests processed over the last 30 days</p>
      </div>
      <button className="flex items-center gap-1 text-xs font-medium text-slate-500">
      Last 30 days 
      <ChevronDown size={14} />
      </button>
      </div>
      <div className="px-5 pb-5 pt-7">
      <div className="flex h-44 items-end gap-2 sm:gap-3">
      {[35, 45, 38, 58, 52, 70, 62, 77, 68, 86, 72, 92, 78, 88, 74, 96, 83, 91, 79, 87, 72, 80, 67, 84, 76, 90, 82, 95, 87, 100].map((height, i) => <div key={i} className="group relative flex h-full flex-1 items-end"><div className={`w-full rounded-t-sm transition group-hover:bg-blue-500 ${i > 24 ? 'bg-blue-600' : 'bg-blue-100'}`} style={{ height: `${height}%` }} /></div>)}</div><div className="mt-3 flex justify-between text-[11px] text-slate-400"><span>Aug 12</span><span>Aug 19</span><span>Aug 26</span><span>Sep 2</span><span>Sep 10</span></div></div></div>
      <div className="rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div className="border-b border-slate-100 px-5 py-4">
      <h2 className="font-semibold text-slate-950">Workflow health</h2>
      <p className="mt-0.5 text-xs text-slate-500">Current status across all requests</p>
      </div>
      <div className="flex flex-col gap-5 p-5"><div>
      <div className="mb-2 flex justify-between text-sm">
      <span className="text-slate-600">Approved</span>
      <span className="font-medium text-slate-900">68%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100">
      <div className="h-2 w-[68%] rounded-full bg-emerald-500" />
      </div>
      </div>
      <div><div className="mb-2 flex justify-between text-sm">
      <span className="text-slate-600">In review</span>
      <span className="font-medium text-slate-900">18%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100">
      <div className="h-2 w-[18%] rounded-full bg-blue-500" />
      </div>
      </div>
      <div>
      <div className="mb-2 flex justify-between text-sm">
      <span className="text-slate-600">Pending</span>
      <span className="font-medium text-slate-900">10%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100">
      <div className="h-2 w-[10%] rounded-full bg-amber-400" /></div>
      </div>
      <div>
      <div className="mb-2 flex justify-between text-sm">
      <span className="text-slate-600">Rejected</span>
      <span className="font-medium text-slate-900">4%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100">
      <div className="h-2 w-[4%] rounded-full bg-rose-400" /></div>
      </div>
      </div>
      </div>
    </div>
    <div className="rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
    <div><h2 className="font-semibold text-slate-950">{isEmployee ? 'Your recent requests' : 'Recent requests'}</h2>
    <p className="mt-0.5 text-xs text-slate-500">Stay on top of the latest workflow activity</p>
    </div>
    <button onClick={() => setPage('tracking')} 
    className="text-sm font-medium text-blue-600 hover:text-blue-700">View all
    </button>
    </div>
    <div className="overflow-x-auto">
    <table className="w-full min-w-[680px] text-left text-sm">
    <thead className="bg-slate-50/70 text-xs uppercase tracking-wide text-slate-400">
    <tr>
    <th className="px-5 py-3 font-medium">Request</th>
    <th className="px-5 py-3 font-medium">Requester</th>
    <th className="px-5 py-3 font-medium">Type</th>
    <th className="px-5 py-3 font-medium">Status</th>
    <th className="px-5 py-3 font-medium">Updated</th>
    </tr>
    </thead>
    <tbody className="divide-y divide-slate-100">{requestsData.slice(0, 4).map((request) => 
    <tr key={request.id} className="transition hover:bg-slate-50/60">
    <td className="px-5 py-3.5">
    <p className="font-medium text-slate-800">{request.title}</p>
    <p className="mt-0.5 text-xs text-slate-400">{request.id}</p>
    </td>
    <td className="px-5 py-3.5 text-slate-600">
  {request.user_id}
</td>

<td className="px-5 py-3.5 text-slate-500">
  Request
</td>

<td className="px-5 py-3.5">
  <StatusBadge
    status={
      request.status.charAt(0).toUpperCase() +
      request.status.slice(1)
    }
  />
</td>

<td className="px-5 py-3.5 text-slate-400">
  {new Date(request.created_at).toLocaleDateString()}
</td></tr>)}</tbody></table></div></div>
  </div>
}

function Tracking() {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [requestsData, setRequestsData] = useState<RequestData[]>([]);
  const filtered = useMemo(() => {
  return requestsData.filter((r) => {
    const status =
      r.status.charAt(0).toUpperCase() +
      r.status.slice(1);

    return (
      (filter === 'All' || status === filter) &&
      `${r.title} ${r.id}`
        .toLowerCase()
        .includes(query.toLowerCase())
    );
  });
}, [requestsData, filter, query]);
  useEffect(() => {
  const fetchRequests = async () => {
    try {
      const response = await api.get('/requests');
      setRequestsData(response.data.requests);
    } catch (err) {
      console.error(err);
    }
  };

  fetchRequests();
}, []);
  return <div className="flex flex-col gap-6"><div>
  <p className="text-sm font-medium text-blue-600">Request center</p>
  <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Request tracking</h1>
  <p className="mt-1 text-sm text-slate-500">Monitor progress and manage all workflow requests.</p>
  </div>
  <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
    <div className="relative w-full sm:max-w-xs">
      <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search requests..." className="h-9 w-full rounded-md border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100" /></div>
      <div className="flex items-center gap-2 overflow-x-auto">
        <Filter size={15} className="text-slate-400" />{['All', 'Pending', 'In review', 'Approved'].map((item) => 
        <button key={item} onClick={() => setFilter(item)} className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition ${filter === item ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100'}`}>{item}
        </button>)}
        </div>
        </div>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-950">All requests 
              <span className="ml-1 text-sm font-normal text-slate-400">({filtered.length})</span>
              </h2>
              <button className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <SlidersHorizontal size={14} /> Customize
                </button>
                </div>
                <div className="overflow-x-auto">
  <table className="w-full min-w-[820px] text-left text-sm">
  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
  <tr>
  <th>ID / Request</th>
<th>Description</th>
<th>Status</th>
<th>Created</th>
  </tr>
  </thead>
  <tbody className="divide-y divide-slate-100">{filtered.map((r) => 
    <tr key={r.id} className="hover:bg-slate-50/60">
  <td className="px-5 py-4">
    <p className="text-xs font-medium text-blue-600">
      {r.id}
    </p>

    <p className="mt-1 font-medium text-slate-800">
      {r.title}
    </p>
  </td>

  <td className="px-5 py-4 text-slate-600">
    {r.description}
  </td>

  <td className="px-5 py-4">
    <StatusBadge
      status={
        r.status.charAt(0).toUpperCase() +
        r.status.slice(1)
      }
    />
  </td>

  <td className="px-5 py-4 text-slate-400">
    {new Date(r.created_at).toLocaleDateString()}
  </td>
</tr>)}
      </tbody>
      </table>
      </div>
      </div>
      </div>
}

function SubmitRequest({ onSubmitted }: { onSubmitted: () => void }) {
  const [submitted, setSubmitted] = useState(false)
  const submit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); setTimeout(onSubmitted, 900) }
  if (submitted) return <div className="flex min-h-[520px] items-center justify-center"><div className="max-w-sm text-center"><div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 size={28} /></div><h1 className="mt-5 text-xl font-semibold text-slate-950">Request submitted</h1><p className="mt-2 text-sm leading-6 text-slate-500">Your request has been sent to the right approver. You&apos;ll receive updates as it moves through the workflow.</p></div></div>
  return <div className="flex flex-col gap-6"><div><p className="text-sm font-medium text-blue-600">Workflow intake</p><h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Submit a new request</h1><p className="mt-1 text-sm text-slate-500">Provide the details below and we&apos;ll route it to the right team.</p></div><form onSubmit={submit} className="max-w-3xl rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]"><div className="grid gap-5 p-6 sm:grid-cols-2"><label className="flex flex-col gap-2 sm:col-span-2"><span className="text-sm font-medium text-slate-700">Request title</span><input required placeholder="e.g. Q4 conference travel approval" className="h-10 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100" /></label><label className="flex flex-col gap-2"><span className="text-sm font-medium text-slate-700">Request type</span><select className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none focus:border-blue-400"><option>Travel</option><option>Procurement</option><option>People</option><option>IT & Access</option><option>Finance</option></select></label><label className="flex flex-col gap-2"><span className="text-sm font-medium text-slate-700">Estimated amount</span><input placeholder="$0.00" className="h-10 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100" /></label><label className="flex flex-col gap-2 sm:col-span-2"><span className="text-sm font-medium text-slate-700">Business justification</span><textarea required rows={5} placeholder="Tell us why this request is needed..." className="resize-none rounded-md border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100" /></label></div><div className="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-4"><button type="button" className="rounded-md px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">Save draft</button><button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Submit request</button></div></form></div>
}

function Analytics() { return <div className="flex flex-col gap-7"><div><p className="text-sm font-medium text-blue-600">Insights</p><h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Analytics dashboard</h1><p className="mt-1 text-sm text-slate-500">Understand performance and find opportunities to improve your workflows.</p></div><div className="grid gap-4 sm:grid-cols-3"><MetricCard label="Requests completed" value="1,842" change="18.2%" icon={CheckCircle2} tone="green" /><MetricCard label="Average cycle time" value="1.8 days" change="16.2%" icon={Clock3} /><MetricCard label="SLA compliance" value="96.4%" change="2.1%" icon={ShieldCheck} tone="green" /></div><div className="grid gap-5 lg:grid-cols-2"><div className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-semibold text-slate-950">Requests by department</h2><p className="mt-1 text-xs text-slate-500">Volume of requests submitted this quarter</p><div className="mt-7 flex h-48 items-end gap-5 border-b border-l border-slate-100 px-4">{[['Engineering', 88], ['Sales', 65], ['Product', 74], ['Finance', 48], ['People', 38], ['Design', 57]].map(([label, value]) => <div key={label as string} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><div className="w-full rounded-t bg-blue-500" style={{ height: `${value}%` }} /><span className="-rotate-45 translate-y-2 whitespace-nowrap text-[10px] text-slate-400">{label}</span></div>)}</div></div><div className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-semibold text-slate-950">Top request categories</h2><p className="mt-1 text-xs text-slate-500">Share of all workflow activity</p><div className="mt-6 flex flex-col gap-4">{[['Procurement', '34%', 'bg-blue-500'], ['Travel & expenses', '26%', 'bg-indigo-400'], ['IT & access', '18%', 'bg-cyan-400'], ['People operations', '14%', 'bg-emerald-400'], ['Other', '8%', 'bg-slate-300']].map(([label, value, color]) => <div key={label}><div className="mb-1.5 flex justify-between text-sm"><span className="text-slate-600">{label}</span><span className="font-medium text-slate-800">{value}</span></div><div className="h-2 rounded-full bg-slate-100"><div className={`h-2 rounded-full ${color}`} style={{ width: value }} /></div></div>)}</div></div></div></div> }

export default function Page() {
  const [role, setRole] = useState('Manager')
  const [page, setPage] = useState('dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)
  const pageTitle = page === 'dashboard' ? 'Overview' : page === 'tracking' ? 'My requests' : page === 'submit' ? 'Submit request' : 'Analytics'
  const changePage = (key: string) => { setPage(key); setMobileOpen(false) }
  return <div className="min-h-screen bg-[#f7f8fa] text-slate-900"><aside className={`fixed inset-y-0 left-0 z-30 flex w-[252px] flex-col bg-[#101d35] text-slate-300 transition-transform lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}><div className="flex h-[72px] items-center gap-3 border-b border-white/10 px-6"><div className="flex size-8 items-center justify-center rounded-lg bg-blue-500 text-white"><Zap size={17} fill="currentColor" /></div><span className="font-semibold tracking-tight text-white">Flowstate<span className="text-blue-400">.</span></span></div><div className="px-4 pt-6"><div className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2.5"><div className="flex size-8 items-center justify-center rounded-md bg-blue-400/20 text-xs font-semibold text-blue-300">AC</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-medium text-white">Acme Corporation</p><p className="mt-0.5 text-[11px] text-slate-400">Enterprise workspace</p></div><ChevronDown size={15} className="text-slate-500" /></div></div><nav className="flex flex-1 flex-col px-4 pt-8"><p className="px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Workspace</p><div className="mt-3 flex flex-col gap-1">{navItems.map(({ label, icon: Icon, key }) => <button key={key} onClick={() => changePage(key)} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${page === key ? 'bg-blue-500/15 text-blue-300' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'}`}><Icon size={17} />{label}{key === 'tracking' && <span className="ml-auto rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">4</span>}</button>)}</div><p className="mt-8 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Manage</p><div className="mt-3 flex flex-col gap-1"><button onClick={() => changePage('analytics')} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-slate-200"><Users size={17} />Team directory</button><button className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-slate-200"><Settings2 size={17} />Settings</button></div></nav><div className="border-t border-white/10 p-4"><div className="flex items-center gap-3 rounded-lg px-2 py-2"><div className="flex size-8 items-center justify-center rounded-full bg-slate-600 text-xs font-semibold text-white">{role === 'Admin' ? 'AV' : role === 'Employee' ? 'TS' : 'MO'}</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-medium text-white">{role === 'Admin' ? 'Avery Wilson' : role === 'Employee' ? 'Taylor Smith' : 'Morgan Ortiz'}</p><p className="text-[11px] text-slate-500">{role}</p></div><LogOut size={15} className="text-slate-500" /></div></div></aside>{mobileOpen && <button aria-label="Close navigation" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-20 bg-slate-950/40 lg:hidden" />}
    <div className="lg:pl-[252px]"><header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-7"><div className="flex items-center gap-3"><button aria-label="Open navigation" onClick={() => setMobileOpen(true)} className="rounded-md p-2 text-slate-500 hover:bg-slate-100 lg:hidden"><Menu size={20} /></button><div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex"><span>Workspace</span><span>/</span><span className="font-medium text-slate-700">{pageTitle}</span></div><span className="font-semibold text-slate-900 sm:hidden">{pageTitle}</span></div><div className="flex items-center gap-2 sm:gap-4"><div className="hidden h-9 w-52 items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 md:flex"><Search size={15} className="text-slate-400" /><span className="text-xs text-slate-400">Search anything...</span><kbd className="ml-auto rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400">⌘ K</kbd></div><button aria-label="Notifications" className="relative rounded-md p-2 text-slate-500 hover:bg-slate-100"><Bell size={18} /><span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-blue-600 ring-2 ring-white" /></button><div className="h-6 w-px bg-slate-200" /><div className="flex items-center gap-2"><div className="flex size-8 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">{role === 'Admin' ? 'AV' : role === 'Employee' ? 'TS' : 'MO'}</div><div className="hidden text-left sm:block"><p className="text-xs font-semibold text-slate-700">{role === 'Admin' ? 'Avery Wilson' : role === 'Employee' ? 'Taylor Smith' : 'Morgan Ortiz'}</p><p className="text-[11px] text-slate-400">{role}</p></div><ChevronDown size={14} className="text-slate-400" /></div></div></header><main className="mx-auto max-w-[1440px] p-4 sm:p-7"><div className="mb-6 flex items-center justify-between rounded-lg border border-blue-100 bg-blue-50/70 px-4 py-3"><div className="flex items-center gap-3"><div className="hidden size-8 items-center justify-center rounded-md bg-blue-100 text-blue-600 sm:flex"><Sparkles size={16} /></div><p className="text-xs text-blue-800"><span className="font-semibold">Demo workspace</span> — explore the platform from different roles.</p></div><div className="flex items-center gap-1 rounded-md border border-blue-200 bg-white p-1"><span className="hidden px-2 text-[11px] font-medium text-slate-500 sm:block">View as</span>{['Employee', 'Manager', 'Admin'].map((item) => <button key={item} onClick={() => setRole(item)} className={`rounded px-2 py-1 text-[11px] font-semibold transition ${role === item ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-slate-800'}`}>{item}</button>)}</div></div>{page === 'dashboard' && <Dashboard role={role} setPage={changePage} />}{page === 'tracking' && <Tracking />}{page === 'submit' && <SubmitRequest onSubmitted={() => changePage('tracking')} />}{page === 'analytics' && <Analytics />}</main></div></div>
}
