import { useState, useMemo } from 'react';
import {
  Upload, Star, MapPin, DollarSign, Package, Clock, Mail, X, ChevronRight,
  Users, Award, Sparkles, Phone, MessageSquare, ChevronDown, ChevronUp,
  Download, Shield, FileText, Search
} from 'lucide-react';
import { useToast } from '@/contexts/ToastContext';
import { useTheme } from '@/contexts/ThemeContext';
import { featuredVendors } from '@/data/mock';
import type { Vendor } from '@/types';

type VendorStatus = 'green' | 'yellow' | 'red';

interface VendorWithStatus extends Vendor {
  status: VendorStatus;
  requestedBy?: string;
  requestDate?: string;
  approvalTracker?: number;
  contactList?: { name: string; role: string; phone: string; email: string }[];
  documents?: string[];
}

/* ═══════════════════════════════════════════════════════════
   CLIENT'S 17 FEATURED VENDORS — all ACTIVE (green) partners
   These come from featuredVendors in mock.ts
   ═══════════════════════════════════════════════════════════ */
const clientVendors: VendorWithStatus[] = featuredVendors.map(v => ({
  ...v,
  status: 'green' as const,
  contactList: v.contact ? [{ name: v.name + ' Sales', role: 'Partner Rep', phone: '(800) 555-0100', email: v.contact }] : [],
  documents: ['Full Catalog', 'Price List', 'Warranty Guide'],
}));

/* ═══════════════════════════════════════════════════════════
   EXTRA VENDORS — not in client's original list.
   Placed AFTER client vendors. Yellow = pending setup, Red = not connected.
   ═══════════════════════════════════════════════════════════ */
const extraVendors: VendorWithStatus[] = [
  {
    id: 'vx1', name: 'Hendrickson', initials: 'HK', logo: '/vendors/1_Hendrickson_Brand_Guidelines_Corporate.png',
    tagline: 'Suspension systems, springs & air ride components', status: 'yellow',
    healthScore: 94, partCount: 623, location: 'Woodridge, IL',
    ordersThisMonth: 0, revenueYTD: '$0', rating: 4.8, responseTime: '< 4 hrs',
    partnershipSince: 'Pending', topCategory: 'Suspension',
    requestedBy: 'C.J. Parsneau (Owner)', requestDate: '2026-05-01', approvalTracker: 45,
    contactList: [{ name: 'Sarah Chen', role: 'National Accounts', phone: '(630) 555-0198', email: 'sarah@hendrickson-intl.com' }],
    documents: ['Pending Catalog'],
    gradient: 'from-slate-500 to-slate-700', missingWeight: 0, missingDimensions: 0, missingCrossRef: 0,
  },
  {
    id: 'vx2', name: 'Haldex', initials: 'HL', logo: '',
    tagline: 'Brake & suspension systems for commercial vehicles', status: 'red',
    healthScore: 86, partCount: 4100, location: 'Stockholm, Sweden',
    ordersThisMonth: 0, revenueYTD: '$0', rating: 4.4, responseTime: '< 12 hrs',
    partnershipSince: 'N/A', topCategory: 'Brake System',
    contactList: [{ name: 'Erik Johansson', role: 'Export Sales', phone: '+46-8-555-0600', email: 'export@haldex.com' }],
    documents: [],
    gradient: 'from-gray-500 to-gray-700', missingWeight: 0, missingDimensions: 0, missingCrossRef: 0,
  },
  {
    id: 'vx3', name: 'TRW', initials: 'TW', logo: '',
    tagline: 'Commercial vehicle steering & suspension', status: 'red',
    healthScore: 84, partCount: 3800, location: 'Livonia, MI',
    ordersThisMonth: 0, revenueYTD: '$0', rating: 4.3, responseTime: '< 24 hrs',
    partnershipSince: 'N/A', topCategory: 'Steering',
    contactList: [{ name: 'Mike Ross', role: 'Fleet Sales', phone: '(734) 555-0400', email: 'fleet@trw.com' }],
    documents: [],
    gradient: 'from-zinc-500 to-zinc-700', missingWeight: 0, missingDimensions: 0, missingCrossRef: 0,
  },
];

/* Combined list — CLIENT vendors first, then extras */
const allVendors: VendorWithStatus[] = [...clientVendors, ...extraVendors];

const statusConfig = {
  green:  { label: 'APPROVED',   dot: 'bg-emerald-500', bg: 'bg-emerald-500/10 text-emerald-600 border-emerald-200',     bar: 'bg-emerald-500' },
  yellow: { label: 'PENDING',    dot: 'bg-amber-400',   bg: 'bg-amber-500/10 text-amber-600 border-amber-200',       bar: 'bg-amber-400' },
  red:    { label: 'UNAPPROVED', dot: 'bg-red-500',     bg: 'bg-red-500/10 text-red-600 border-red-200',         bar: 'bg-red-500' },
};

const landingTabs = ['Line Card', 'Contacts', 'Warranty', 'Shipping', 'Promos', 'Documents'];

const recentUploads = [
  { vendor: 'Cummins', date: 'Today', skus: 234, status: 'Approved' as const },
  { vendor: 'Bendix', date: 'Yesterday', skus: 89, status: 'Pending Review' as const },
  { vendor: 'Fleetguard', date: 'May 3', skus: 156, status: 'Approved' as const },
  { vendor: 'Meritor', date: 'May 1', skus: 67, status: 'Approved' as const },
];

function generateAINotes(vendor: VendorWithStatus): string {
  return [
    `=== ORKA AI LABS — MANUFACTURER RELATIONSHIP SUMMARY ===`,
    `Generated: ${new Date().toLocaleDateString()}`,
    `Dealer: Tom's Diesel Repair — Phoenix, AZ`,
    `Manufacturer: ${vendor.name}`,
    ``,
    `RELATIONSHIP STATUS: ${vendor.status.toUpperCase()}`,
    vendor.status === 'green'
      ? `Connection established ${vendor.partnershipSince}. Both sides approved.`
      : vendor.status === 'yellow'
        ? `Access requested ${vendor.requestDate}. Setup in progress. Approval tracker: ${vendor.approvalTracker}%.`
        : `No relationship established. Dealer can request access.`,
    ``,
    `COVERAGE: ${vendor.partCount.toLocaleString()} parts`,
    `TOP CATEGORY: ${vendor.topCategory}`,
    `HEALTH SCORE: ${vendor.healthScore}/100`,
    ``,
    vendor.status === 'green'
      ? `ORDER ACTIVITY: ${vendor.ordersThisMonth} orders this month | ${vendor.revenueYTD} YTD revenue`
      : ``,
    ``,
    `DOCUMENTS: ${(vendor.documents || []).length > 0 ? (vendor.documents || []).join(', ') : 'None'}`,
    ``,
    `=== END OF SUMMARY ===`,
  ].filter(Boolean).join('\n');
}

export default function Vault() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const { showToast } = useToast();

  /* ─── State ─── */
  const [statusFilter, setStatusFilter] = useState<'all' | 'green' | 'yellow' | 'red'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'health' | 'parts' | 'rating' | null>('name');
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedVendor, setSelectedVendor] = useState<VendorWithStatus | null>(null);
  const [landingTab, setLandingTab] = useState(0);
  const [showChat, setShowChat] = useState(false);
  const [showAINotes, setShowAINotes] = useState(false);
  const [aiNotesContent, setAiNotesContent] = useState('');
  const [isGeneratingNotes, setIsGeneratingNotes] = useState(false);

  /* ─── Design Tokens ─── */
  const headingColor   = isLight ? 'text-[#0F172A]' : 'text-white';
  const bodyColor      = isLight ? 'text-[#334155]' : 'text-slate-300';
  const bodyColorLight = isLight ? 'text-[#94A3B8]' : 'text-slate-400';
  const cardBg         = isLight ? 'bg-white' : 'bg-[#0F172A]/60';
  const cardBorder     = isLight ? 'border-[#E2E8F0]' : 'border-white/10';
  const accentText     = isLight ? 'text-blue-600' : 'text-cyan-400';
  const btnPrimary     = isLight ? 'bg-[#0F172A] text-white hover:bg-[#1E293B]' : 'bg-cyan-500 text-black hover:bg-cyan-400';
  const btnSecondary   = isLight ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' : 'bg-white/10 text-slate-300 hover:bg-white/20';
  const inputBg        = isLight ? 'bg-white border-[#CBD5E1] text-[#0F172A] focus:border-blue-400' : 'bg-white/5 border-white/10 text-white focus:border-cyan-500/50';
  const tableHeaderBg  = isLight ? 'bg-[#F8FAFC]' : 'bg-white/5';
  const tableRowHover  = isLight ? 'hover:bg-blue-50/50' : 'hover:bg-white/5';
  const tabActive      = isLight ? 'bg-blue-600 text-white border-blue-600' : 'bg-cyan-500 text-black border-cyan-500';
  const tabInactive    = isLight ? 'bg-white text-[#64748B] border-[#E2E8F0] hover:bg-gray-50 hover:border-[#CBD5E1]' : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:border-white/20';

  /* ─── Derived Data ─── */
  const greenCount   = allVendors.filter(v => v.status === 'green').length;
  const yellowCount  = allVendors.filter(v => v.status === 'yellow').length;
  const redCount     = allVendors.filter(v => v.status === 'red').length;
  const totalOrders  = allVendors.reduce((sum, v) => sum + (v.ordersThisMonth || 0), 0);
  const totalRevenue = allVendors.reduce((sum, v) => sum + (parseInt((v.revenueYTD || '$0').replace(/[$K]/g, '')) || 0), 0);
  const avgRating    = (allVendors.filter(v => v.status === 'green').reduce((sum, v) => sum + (v.rating || 0), 0) / Math.max(1, allVendors.filter(v => v.status === 'green').length)).toFixed(1);

  const filtered = useMemo(() => {
    let data = [...allVendors];
    if (statusFilter !== 'all') data = data.filter(v => v.status === statusFilter);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      data = data.filter(v =>
        v.name.toLowerCase().includes(q) ||
        (v.tagline || '').toLowerCase().includes(q) ||
        (v.location || '').toLowerCase().includes(q)
      );
    }
    if (sortBy) {
      data.sort((a, b) => {
        let cmp = 0;
        switch (sortBy) {
          case 'name':    cmp = a.name.localeCompare(b.name); break;
          case 'health':  cmp = (a.healthScore || 0) - (b.healthScore || 0); break;
          case 'parts':   cmp = (a.partCount || 0) - (b.partCount || 0); break;
          case 'rating':  cmp = (a.rating || 0) - (b.rating || 0); break;
        }
        return sortAsc ? cmp : -cmp;
      });
    }
    return data;
  }, [statusFilter, searchQuery, sortBy, sortAsc]);

  /* ─── Handlers ─── */
  const handleRequestAccess = (vendor: VendorWithStatus) => {
    showToast(`Access request submitted to ${vendor.name}`, 'success');
  };

  const handleGenerateNotes = (vendor: VendorWithStatus) => {
    setIsGeneratingNotes(true);
    setShowAINotes(true);
    setAiNotesContent('');
    setTimeout(() => {
      setAiNotesContent(generateAINotes(vendor));
      setIsGeneratingNotes(false);
    }, 1800);
  };

  const handleDownload = () => {
    if (!aiNotesContent) return;
    const blob = new Blob([aiNotesContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AI_Notes_${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Notes downloaded!', 'success');
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* ═══ ANIMATED DATA LINES (SVG) ═══ */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gl" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor={isLight ? '#3B82F6' : '#06B6D4'} stopOpacity="0.4"/><stop offset="100%" stopColor={isLight ? '#3B82F6' : '#06B6D4'} stopOpacity="0"/></linearGradient>
          <linearGradient id="yl" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor={isLight ? '#F59E0B' : '#FBBF24'} stopOpacity="0.3"/><stop offset="100%" stopColor={isLight ? '#F59E0B' : '#FBBF24'} stopOpacity="0"/></linearGradient>
          <linearGradient id="rl" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor={isLight ? '#EF4444' : '#F87171'} stopOpacity="0.3"/><stop offset="100%" stopColor={isLight ? '#EF4444' : '#F87171'} stopOpacity="0"/></linearGradient>
        </defs>
        {allVendors.filter(v => v.status === 'green').slice(0, 8).map((_v, i) => (
          <line key={`g-${i}`} x1={`${10 + (i % 7) * 12}%`} y1={`${10 + (i % 5) * 15}%`} x2="50%" y2="50%" stroke="url(#gl)" strokeWidth="1" strokeDasharray="6 14" opacity="0.4">
            <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="4s" repeatCount="indefinite" />
          </line>
        ))}
        {allVendors.filter(v => v.status === 'yellow').map((_v, i) => (
          <line key={`y-${i}`} x1={`${65 + (i % 3) * 10}%`} y1="25%" x2="50%" y2="50%" stroke="url(#yl)" strokeWidth="0.8" strokeDasharray="4 18" opacity="0.3">
            <animate attributeName="stroke-dashoffset" from="0" to="-22" dur="7s" repeatCount="indefinite" />
          </line>
        ))}
        {allVendors.filter(v => v.status === 'red').slice(0, 4).map((_v, i) => (
          <line key={`r-${i}`} x1={`${75 + (i % 2) * 15}%`} y1="75%" x2="50%" y2="50%" stroke="url(#rl)" strokeWidth="0.8" strokeDasharray="5 16" opacity="0.25">
            <animate attributeName="stroke-dashoffset" from="0" to="-21" dur="6s" repeatCount="indefinite" />
          </line>
        ))}
      </svg>

      <div className="relative z-10 p-4 lg:p-6 max-w-7xl mx-auto space-y-5">

        {/* ─── HEADER ─── */}
        <div className="text-center py-2">
          <h1 className={`text-2xl sm:text-3xl font-black tracking-tight ${headingColor}`}>THE PARTS HERO APPROVED VENDOR VAULT</h1>
          <p className={`text-[11px] sm:text-xs mt-1 ${bodyColorLight} tracking-[0.2em] uppercase`}>Vendor Requests & Certifications — Powered by OrKa AI Labs</p>
        </div>

        {/* ─── STATS ROW ─── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: Users, label: 'Partner Vendors', value: allVendors.length, change: '+3 this quarter', accent: 'cyan' },
            { icon: Package, label: 'Orders This Month', value: totalOrders, change: '+12% vs last month', accent: 'emerald' },
            { icon: DollarSign, label: 'YTD Revenue', value: `$${totalRevenue}K`, change: '+18% vs last year', accent: 'amber' },
            { icon: Star, label: 'Avg Rating', value: avgRating, change: 'out of 5.0', accent: 'purple' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className={`${cardBg} border ${cardBorder} rounded-xl p-4`}>
                <div className="flex items-center gap-2 mb-1.5">
                  <Icon className={`w-4 h-4 ${bodyColorLight}`} />
                  <span className={`text-[10px] ${bodyColorLight} uppercase tracking-wider`}>{stat.label}</span>
                </div>
                <div className={`text-xl font-bold ${headingColor} font-mono`}>{stat.value}</div>
                <div className={`text-[10px] ${isLight ? 'text-emerald-600' : 'text-emerald-400'} mt-0.5`}>{stat.change}</div>
              </div>
            );
          })}
        </div>

        {/* ─── RECENT UPLOADS + TOP PERFORMERS ─── */}
        <div className="flex gap-3 overflow-x-auto pb-1 items-stretch">
          {/* Top Performers */}
          <div className={`flex-shrink-0 ${isLight ? 'bg-gradient-to-br from-blue-50 to-indigo-50/50' : 'bg-gradient-to-br from-cyan-500/10 to-blue-500/5'} border ${isLight ? 'border-blue-200' : 'border-cyan-500/20'} rounded-xl p-3.5 min-w-[200px] flex flex-col`}>
            <h3 className={`text-xs font-bold ${headingColor} mb-3 flex items-center gap-1.5`}><Award className={`w-3.5 h-3.5 ${accentText}`} />Top Performers</h3>
            <div className="space-y-2 flex-1">
              {allVendors.filter(v => v.status === 'green').sort((a, b) => (b.ordersThisMonth || 0) - (a.ordersThisMonth || 0)).slice(0, 5).map((v, i) => (
                <button key={v.id} onClick={() => setSelectedVendor(v)} className={`flex items-center gap-2.5 w-full text-left ${isLight ? 'hover:bg-white/60' : 'hover:bg-white/5'} rounded-lg p-1.5 transition-colors`}>
                  <span className={`text-[10px] font-mono ${accentText} w-5 text-center`}>#{i + 1}</span>
                  <div className={`w-6 h-6 rounded flex items-center justify-center flex-shrink-0 overflow-hidden ${isLight ? 'bg-white border border-gray-200' : 'bg-white/10 border border-white/10'}`}>
                    {v.logo ? <img src={v.logo} alt={v.name} className="w-full h-full object-contain p-0.5" /> : <span className={`text-[7px] ${headingColor} font-bold`}>{v.initials}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`text-[11px] ${headingColor} truncate font-semibold leading-tight`}>{v.name}</div>
                    <div className={`text-[10px] ${bodyColorLight} leading-tight`}>{v.ordersThisMonth} orders</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
          {/* Recent Uploads */}
          {recentUploads.map((u, i) => (
            <div key={i} className={`flex-shrink-0 ${cardBg} border ${cardBorder} rounded-xl p-3.5 min-w-[190px] flex flex-col justify-between`}>
              <div className="flex items-center gap-2 mb-1.5">
                <div className={`w-7 h-7 rounded-lg ${isLight ? 'bg-blue-50' : 'bg-cyan-500/15'} flex items-center justify-center`}><Upload className={`w-3.5 h-3.5 ${accentText}`} /></div>
                <div>
                  <div className={`text-xs font-semibold ${headingColor}`}>{u.vendor}</div>
                  <div className={`text-[10px] ${bodyColorLight}`}>{u.date}</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-[10px] ${bodyColor}`}>{u.skus} SKUs</span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded border ${u.status === 'Approved' ? (isLight ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-emerald-500/15 text-emerald-400') : u.status === 'Pending Review' ? (isLight ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-amber-500/15 text-amber-400') : (isLight ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-blue-500/15 text-blue-400')}`}>{u.status}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ─── VENDOR TABLE SECTION ─── */}
        <div className={`${cardBg} border ${cardBorder} rounded-2xl overflow-hidden`}>
          {/* Toolbar */}
          <div className={`p-4 border-b ${cardBorder}`}>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h2 className={`text-sm font-bold ${headingColor} uppercase tracking-wider`}>Manufacturer Directory</h2>
                <p className={`text-[11px] ${bodyColorLight} mt-0.5`}>{filtered.length} of {allVendors.length} vendors</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                {/* Search */}
                <div className={`flex items-center gap-2 border rounded-lg px-3 py-2 transition-all ${inputBg}`}>
                  <Search className={`w-3.5 h-3.5 ${bodyColorLight}`} />
                  <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search vendors..." className="bg-transparent outline-none text-xs w-40 text-inherit placeholder:text-[#94A3B8]" />
                </div>
                {/* Status filters */}
                <div className="flex gap-1">
                  {(['all', 'green', 'yellow', 'red'] as const).map(f => (
                    <button key={f} onClick={() => setStatusFilter(f)}
                      className={`px-3 py-2 rounded-lg text-[11px] font-medium transition-all border ${statusFilter === f ? tabActive : tabInactive}`}>
                      {f === 'all' ? `All (${allVendors.length})` : f === 'green' ? `Approved (${greenCount})` : f === 'yellow' ? `Pending (${yellowCount})` : `Unapproved (${redCount})`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className={`${tableHeaderBg} border-b ${cardBorder} text-[10px] uppercase tracking-wider`}>
                  {[
                    { key: 'name' as const, label: 'Manufacturer', align: 'left' },
                    { key: null, label: 'Status', align: 'left' },
                    { key: 'health' as const, label: 'Health', align: 'center' },
                    { key: 'parts' as const, label: 'Parts / Location', align: 'left' },
                    { key: 'rating' as const, label: 'Rating', align: 'center' },
                    { key: null, label: 'Actions', align: 'right' },
                  ].map((col, i) => (
                    <th key={i} className={`py-3 px-4 ${col.align === 'center' ? 'text-center' : col.align === 'right' ? 'text-right' : 'text-left'} ${bodyColorLight} font-semibold`}>
                      {col.key ? (
                        <button onClick={() => { if (sortBy === col.key) setSortAsc(!sortAsc); else { setSortBy(col.key); setSortAsc(true); } }} className={`flex items-center gap-1 ${col.align === 'center' ? 'mx-auto' : col.align === 'right' ? 'ml-auto' : ''} ${headingColor} hover:${accentText} transition-colors`}>
                          {col.label}
                          {sortBy === col.key && (sortAsc ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                        </button>
                      ) : col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(vendor => {
                  const cfg = statusConfig[vendor.status];
                  return (
                    <tr key={vendor.id} className={`border-b ${cardBorder} ${tableRowHover} transition-colors cursor-pointer group`} onClick={() => setSelectedVendor(vendor)}>
                      {/* Logo + Name */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg ${isLight ? 'bg-gray-100' : 'bg-white/10'} flex items-center justify-center flex-shrink-0 border ${cardBorder}`}>
                            {vendor.logo ? <img src={vendor.logo} alt={vendor.name} className="w-full h-full object-contain p-1" /> : <span className={`${headingColor} font-bold text-sm`}>{vendor.initials}</span>}
                          </div>
                          <div>
                            <div className={`text-xs font-bold ${headingColor} group-hover:${accentText} transition-colors`}>{vendor.name}</div>
                            <div className={`text-[10px] ${bodyColorLight} line-clamp-1 max-w-[200px]`}>{vendor.tagline}</div>
                          </div>
                        </div>
                      </td>
                      {/* Status */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${cfg.dot} ${vendor.status === 'yellow' ? 'animate-pulse' : ''}`} />
                          <span className={`text-[10px] px-2 py-0.5 rounded-md border font-medium ${cfg.bg}`}>{cfg.label}</span>
                          {vendor.status === 'yellow' && vendor.approvalTracker !== undefined && (
                            <div className="hidden sm:flex items-center gap-1">
                              <div className={`w-16 h-1 rounded-full ${isLight ? 'bg-gray-100' : 'bg-white/10'}`}>
                                <div className={`h-1 rounded-full ${cfg.bar}`} style={{ width: `${vendor.approvalTracker}%` }} />
                              </div>
                              <span className={`text-[9px] ${bodyColorLight} font-mono`}>{vendor.approvalTracker}%</span>
                            </div>
                          )}
                        </div>
                      </td>
                      {/* Health */}
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center">
                          <div className={`w-8 h-8 rounded-full ${isLight ? 'bg-gray-50' : 'bg-white/5'} flex items-center justify-center border ${(vendor.healthScore || 0) > 90 ? (isLight ? 'border-emerald-300' : 'border-emerald-500/40') : (isLight ? 'border-amber-300' : 'border-amber-500/40')}`}>
                            <span className={`text-[10px] font-bold ${headingColor}`}>{vendor.healthScore}</span>
                          </div>
                        </div>
                      </td>
                      {/* Parts / Location */}
                      <td className="py-3 px-4">
                        <div className={`text-[11px] ${bodyColor}`}>{(vendor.partCount || 0).toLocaleString()} parts</div>
                        <div className={`text-[10px] ${bodyColorLight} flex items-center gap-1`}><MapPin className="w-2.5 h-2.5" />{vendor.location || '—'}</div>
                      </td>
                      {/* Rating */}
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Star className={`w-3 h-3 text-amber-400 fill-amber-400`} />
                          <span className={`text-[11px] ${headingColor} font-medium`}>{vendor.rating || '—'}</span>
                        </div>
                      </td>
                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {vendor.status === 'red' && (
                            <button onClick={e => { e.stopPropagation(); handleRequestAccess(vendor); }} className={`px-2.5 py-1.5 rounded-md text-[10px] font-semibold transition-all ${isLight ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-red-500 text-white hover:bg-red-600'}`}>Request</button>
                          )}
                          {vendor.status === 'green' && (
                            <button onClick={e => { e.stopPropagation(); showToast('Opening chat...', 'info'); }} className={`p-1.5 rounded-md transition-all ${isLight ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' : 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25'}`}>
                              <Phone className="w-3 h-3" />
                            </button>
                          )}
                          {vendor.status === 'yellow' && (
                            <button onClick={e => { e.stopPropagation(); showToast('VOIP chat...', 'info'); }} className={`p-1.5 rounded-md transition-all ${isLight ? 'bg-amber-50 text-amber-600 hover:bg-amber-100' : 'bg-amber-500/15 text-amber-400 hover:bg-amber-500/25'}`}>
                              <MessageSquare className="w-3 h-3" />
                            </button>
                          )}
                          <button onClick={e => { e.stopPropagation(); handleGenerateNotes(vendor); }} className={`p-1.5 rounded-md transition-all ${isLight ? 'bg-purple-50 text-purple-600 hover:bg-purple-100' : 'bg-purple-500/15 text-purple-400 hover:bg-purple-500/25'}`} title="AI Notes">
                            <Sparkles className="w-3 h-3" />
                          </button>
                          <button onClick={e => e.stopPropagation()} className={`p-1.5 rounded-md transition-all ${isLight ? 'text-gray-400 hover:bg-gray-100' : 'text-gray-500 hover:bg-white/5'}`}>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-12 text-center">
                      <Search className={`w-8 h-8 ${bodyColorLight} mx-auto mb-2`} />
                      <p className={`text-sm ${bodyColor}`}>No vendors match your search.</p>
                      <p className={`text-xs ${bodyColorLight} mt-1`}>Try adjusting filters or search terms.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ─── FOOTER STATS ─── */}
        <div className={`flex flex-wrap items-center justify-center gap-6 py-3 border-t ${cardBorder} text-[11px] font-semibold tracking-wide`}>
          <span className={`${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>{greenCount} APPROVED</span>
          <span className={bodyColorLight}>|</span>
          <span className={`${isLight ? 'text-amber-700' : 'text-amber-400'}`}>{yellowCount} PENDING</span>
          <span className={bodyColorLight}>|</span>
          <span className={`${isLight ? 'text-red-700' : 'text-red-400'}`}>{redCount} UNAPPROVED</span>
        </div>
      </div>

      {/* ═══ FLOATING CHAT BUTTON ═══ */}
      <button
        onClick={() => setShowChat(!showChat)}
        className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 ${isLight ? 'bg-[#0F172A] text-white hover:bg-[#1E293B]' : 'bg-cyan-500 text-black hover:bg-cyan-400'}`}
      >
        {showChat ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
      </button>

      {/* ═══ CHAT POPUP MODAL ═══ */}
      {showChat && (
        <div className={`fixed bottom-20 right-6 z-40 w-80 ${cardBg} border ${cardBorder} rounded-2xl shadow-2xl overflow-hidden`}>
          <div className={`flex items-center justify-between p-3 border-b ${cardBorder}`}>
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full ${isLight ? 'bg-blue-600' : 'bg-cyan-500'} flex items-center justify-center`}>
                <MessageSquare className="w-3.5 h-3.5 text-white" />
              </div>
              <span className={`text-xs font-bold ${headingColor}`}>OrKa Chat</span>
              <span className={`w-1.5 h-1.5 rounded-full ${isLight ? 'bg-emerald-500' : 'bg-emerald-400'}`} />
            </div>
            <button onClick={() => setShowChat(false)} className={`p-1 rounded ${isLight ? 'hover:bg-gray-100 text-gray-500' : 'hover:bg-white/5 text-gray-400'}`}>
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-3 space-y-3 h-72 overflow-y-auto">
            <div className="flex gap-2">
              <div className={`w-6 h-6 rounded-full ${isLight ? 'bg-blue-100' : 'bg-blue-500/20'} flex items-center justify-center flex-shrink-0`}>
                <span className={`text-[8px] font-bold ${isLight ? 'text-blue-700' : 'text-blue-400'}`}>M</span>
              </div>
              <div>
                <div className={`text-[10px] font-medium ${headingColor}`}>Moeed</div>
                <div className={`text-[10px] ${bodyColor} mt-0.5 p-2 rounded-lg ${isLight ? 'bg-gray-50' : 'bg-white/5'}`}>We need to populate the Yellow and Red sections with more data. Check the updated layout.</div>
              </div>
            </div>
            <div className="flex gap-2">
              <div className={`w-6 h-6 rounded-full ${isLight ? 'bg-purple-100' : 'bg-purple-500/20'} flex items-center justify-center flex-shrink-0`}>
                <span className={`text-[8px] font-bold ${isLight ? 'text-purple-700' : 'text-purple-400'}`}>CJ</span>
              </div>
              <div>
                <div className={`text-[10px] font-medium ${headingColor}`}>C.J. Parsneau</div>
                <div className={`text-[10px] ${bodyColor} mt-0.5 p-2 rounded-lg ${isLight ? 'bg-gray-50' : 'bg-white/5'}`}>Approved Vendor Vault design update. ✅</div>
              </div>
            </div>
            <div className={`text-center text-[9px] ${bodyColorLight} py-1`}>Today</div>
          </div>
          <div className={`p-2 border-t ${cardBorder}`}>
            <div className={`flex items-center gap-2 border rounded-lg px-2 py-1.5 ${isLight ? 'bg-gray-50 border-gray-200' : 'bg-white/5 border-white/10'}`}>
              <input placeholder="Type a message..." className="bg-transparent outline-none text-[10px] w-full text-inherit placeholder:text-[#94A3B8]" />
              <button className={`p-1 rounded ${isLight ? 'text-blue-600 hover:bg-blue-50' : 'text-cyan-400 hover:bg-cyan-500/10'}`}>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══ VENDOR LANDING PAGE MODAL ═══ */}
      {selectedVendor && (
        <div className={`fixed inset-0 z-[60] flex items-start justify-center p-4 overflow-y-auto ${isLight ? 'bg-black/40' : 'bg-black/60'} backdrop-blur-sm`} onClick={() => { setSelectedVendor(null); setLandingTab(0); }}>
          <div className={`${isLight ? 'bg-white border-gray-200' : 'bg-[#0F172A] border-white/10'} border rounded-2xl w-full max-w-4xl shadow-2xl my-6`} onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className={`relative p-5 border-b ${cardBorder}`}>
              <button onClick={() => { setSelectedVendor(null); setLandingTab(0); }} className={`absolute top-4 right-4 p-2 rounded-lg ${isLight ? 'hover:bg-gray-100 text-gray-500' : 'hover:bg-white/5 text-gray-400'}`}><X className="w-5 h-5" /></button>
              <div className="flex items-start gap-4">
                <div className={`w-16 h-16 rounded-xl ${isLight ? 'bg-gray-100' : 'bg-white/10'} flex items-center justify-center border ${cardBorder}`}>
                  {selectedVendor.logo ? <img src={selectedVendor.logo} alt={selectedVendor.name} className="w-full h-full object-contain p-1.5" /> : <span className={`${headingColor} font-black text-2xl`}>{selectedVendor.initials}</span>}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className={`text-lg font-bold ${headingColor}`}>{selectedVendor.name}</h2>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${statusConfig[selectedVendor.status].bg}`}>{statusConfig[selectedVendor.status].label}</span>
                  </div>
                  <p className={`text-xs ${bodyColor} mt-0.5`}>{selectedVendor.tagline}</p>
                  <div className="flex items-center gap-3 mt-2 text-[10px]">
                    <span className={bodyColorLight}><MapPin className="w-3 h-3 inline mr-0.5" />{selectedVendor.location || '—'}</span>
                    <span className={bodyColorLight}><Clock className="w-3 h-3 inline mr-0.5" />{selectedVendor.responseTime || '—'}</span>
                    <span className={bodyColorLight}><Star className="w-3 h-3 inline mr-0.5" />{selectedVendor.rating || '—'}</span>
                  </div>
                </div>
                <div className={`w-14 h-14 rounded-full ${isLight ? 'bg-gray-50' : 'bg-white/5'} flex items-center justify-center border-2 ${(selectedVendor.healthScore || 0) > 90 ? (isLight ? 'border-emerald-400' : 'border-emerald-500') : (isLight ? 'border-amber-400' : 'border-amber-500')}`}>
                  <div className="text-center"><div className={`text-lg font-bold ${headingColor}`}>{selectedVendor.healthScore}</div><div className={`text-[8px] ${bodyColorLight}`}>HEALTH</div></div>
                </div>
              </div>
              <div className="flex gap-2 mt-3 flex-wrap">
                {selectedVendor.status === 'red' && <button onClick={() => handleRequestAccess(selectedVendor)} className={`px-3 py-2 rounded-lg text-[11px] font-semibold transition-all ${isLight ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-red-500 text-white hover:bg-red-600'}`}>REQUEST ACCESS</button>}
                {selectedVendor.status === 'green' && <button onClick={() => showToast('Opening chat...', 'info')} className={`px-3 py-2 rounded-lg text-[11px] font-semibold transition-all ${btnPrimary} flex items-center gap-1`}><Phone className="w-3 h-3" />Chat with Rep</button>}
                {selectedVendor.status === 'yellow' && <button onClick={() => showToast('VOIP chat...', 'info')} className={`px-3 py-2 rounded-lg text-[11px] font-semibold transition-all flex items-center gap-1 ${isLight ? 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100' : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'}`}><Phone className="w-3 h-3" />VOIP Chat</button>}
                <button onClick={() => handleGenerateNotes(selectedVendor)} className={`px-3 py-2 rounded-lg text-[11px] font-semibold transition-all flex items-center gap-1 ${isLight ? 'bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100' : 'bg-purple-500/15 text-purple-400 border border-purple-500/30'}`}><Sparkles className="w-3 h-3" />AI Notes</button>
              </div>
            </div>
            {/* 6 Tabs */}
            <div className={`flex gap-1 p-2 border-b ${cardBorder} overflow-x-auto`}>
              {landingTabs.map((tab, i) => (
                <button key={tab} onClick={() => setLandingTab(i)} className={`px-3 py-2 rounded-lg text-[11px] font-medium transition-all whitespace-nowrap ${landingTab === i ? tabActive : tabInactive}`}>{tab}</button>
              ))}
            </div>
            <div className="p-5 min-h-[260px]">
              {landingTab === 0 && <div className="space-y-3"><h3 className={`text-sm font-bold ${headingColor}`}>Line Card — {(selectedVendor.partCount || 0).toLocaleString()} Parts</h3><div className="grid grid-cols-2 sm:grid-cols-4 gap-2">{'Engine Components Filtration Electrical Brakes Suspension Transmission HVAC Body'.split(' ').map(c => <div key={c} className={`${isLight ? 'bg-gray-50' : 'bg-white/5'} border ${cardBorder} rounded-lg p-2.5 text-center`}><Package className={`w-4 h-4 mx-auto mb-1 ${bodyColorLight}`} /><span className={`text-[11px] ${headingColor}`}>{c}</span></div>)}</div></div>}
              {landingTab === 1 && <div className="space-y-2"><h3 className={`text-sm font-bold ${headingColor} mb-2`}>Contacts & Territory</h3>{(selectedVendor.contactList || []).length > 0 ? (selectedVendor.contactList || []).map((c, i) => <div key={i} className={`flex items-center gap-3 ${isLight ? 'bg-gray-50' : 'bg-white/5'} rounded-lg p-3 border ${cardBorder}`}><div className={`w-9 h-9 rounded-full ${isLight ? 'bg-blue-100' : 'bg-cyan-500/20'} flex items-center justify-center`}><Users className={`w-4 h-4 ${accentText}`} /></div><div className="flex-1"><div className={`text-xs font-medium ${headingColor}`}>{c.name}</div><div className={`text-[10px] ${bodyColor}`}>{c.role}</div></div><button onClick={() => showToast(`Calling ${c.phone}...`, 'info')} className={`p-1.5 rounded-md ${isLight ? 'bg-emerald-50 text-emerald-600' : 'bg-emerald-500/15 text-emerald-400'}`}><Phone className="w-3.5 h-3.5" /></button><button onClick={() => showToast(`Emailing ${c.email}...`, 'info')} className={`p-1.5 rounded-md ${isLight ? 'bg-blue-50 text-blue-600' : 'bg-cyan-500/15 text-cyan-400'}`}><Mail className="w-3.5 h-3.5" /></button></div>) : <p className={`text-xs ${bodyColor}`}>No contacts available.</p>}</div>}
              {landingTab === 2 && <div className="space-y-3"><h3 className={`text-sm font-bold ${headingColor}`}>Warranty & Claims</h3><div className={`${isLight ? 'bg-gray-50' : 'bg-white/5'} rounded-lg p-4 border ${cardBorder}`}><div className="flex items-start gap-3"><Shield className={`w-4 h-4 ${accentText} mt-0.5`} /><div><div className={`text-xs font-medium ${headingColor}`}>Standard Warranty</div><p className={`text-[11px] ${bodyColor} mt-1`}>12 months / unlimited miles. Extended available (24 months).</p></div></div></div><button className={`w-full py-2 rounded-lg text-[11px] font-semibold ${btnPrimary}`}>Submit Warranty Claim</button></div>}
              {landingTab === 3 && <div className="space-y-1"><h3 className={`text-sm font-bold ${headingColor} mb-2`}>Shipping & Returns</h3>{[{l:'Standard Shipping',v:'2-3 business days'},{l:'Emergency Orders',v:'Same day by 2PM'},{l:'Minimum Order',v:'$150'},{l:'Return Window',v:'30 days with RMA'}].map(i => <div key={i.l} className={`flex justify-between py-2 border-b ${cardBorder}`}><span className={`text-[11px] ${bodyColor}`}>{i.l}</span><span className={`text-[11px] ${headingColor} font-medium`}>{i.v}</span></div>)}</div>}
              {landingTab === 4 && <div className="space-y-3"><h3 className={`text-sm font-bold ${headingColor}`}>Promotions & Deals</h3>{selectedVendor.status === 'green' ? <div className={`${isLight ? 'bg-amber-50' : 'bg-amber-500/10'} border ${isLight ? 'border-amber-200' : 'border-amber-500/20'} rounded-lg p-3`}><div className={`text-[11px] font-semibold ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>Q2 Volume Rebate — 5% back on orders over $5K</div></div> : <p className={`text-xs ${bodyColor}`}>Promotions appear once manufacturer is approved.</p>}</div>}
              {landingTab === 5 && <div className="space-y-1"><h3 className={`text-sm font-bold ${headingColor} mb-2`}>Documents & Resources</h3>{(selectedVendor.documents || []).length > 0 ? (selectedVendor.documents || []).map(d => <div key={d} className={`flex justify-between py-2 border-b ${cardBorder}`}><span className={`text-[11px] ${bodyColor} flex items-center gap-2`}><FileText className="w-3.5 h-3.5" />{d}</span><button onClick={() => showToast(`Downloading ${d}...`, 'success')} className={`text-[10px] ${accentText} hover:underline`}>Download</button></div>) : <p className={`text-xs ${bodyColor}`}>No documents available.</p>}</div>}
            </div>
          </div>
        </div>
      )}

      {/* ═══ AI NOTES MODAL ═══ */}
      {showAINotes && (
        <div className={`fixed inset-0 z-[70] flex items-center justify-center p-4 ${isLight ? 'bg-black/40' : 'bg-black/60'} backdrop-blur-sm`} onClick={() => setShowAINotes(false)}>
          <div className={`${isLight ? 'bg-white border-gray-200' : 'bg-[#0F172A] border-white/10'} border rounded-2xl max-w-lg w-full shadow-2xl`} onClick={e => e.stopPropagation()}>
            <div className={`flex items-center justify-between p-4 border-b ${cardBorder}`}>
              <div className="flex items-center gap-2"><Sparkles className={`w-5 h-5 ${isLight ? 'text-purple-600' : 'text-purple-400'}`} /><h3 className={`text-base font-bold ${headingColor}`}>AI Notes Generator</h3></div>
              <button onClick={() => setShowAINotes(false)} className={`p-1.5 rounded-lg ${isLight ? 'hover:bg-gray-100 text-gray-500' : 'hover:bg-white/5 text-gray-400'}`}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4">
              {isGeneratingNotes ? (
                <div className="text-center py-8">
                  <div className={`w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-3 ${isLight ? 'border-purple-600' : 'border-purple-400'}`} />
                  <p className={`text-sm ${bodyColor}`}>AI is analyzing relationship history...</p>
                </div>
              ) : (
                <>
                  <div className={`${isLight ? 'bg-gray-50' : 'bg-white/5'} rounded-lg p-3 border ${cardBorder} max-h-[360px] overflow-y-auto`}>
                    <pre className={`text-[11px] ${bodyColor} whitespace-pre-wrap font-mono leading-relaxed`}>{aiNotesContent}</pre>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button onClick={handleDownload} className={`flex-1 py-2 rounded-lg text-xs font-semibold ${btnPrimary} flex items-center justify-center gap-1`}><Download className="w-3.5 h-3.5" />Download</button>
                    <button onClick={() => setShowAINotes(false)} className={`flex-1 py-2 rounded-lg text-xs ${btnSecondary}`}>Close</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
