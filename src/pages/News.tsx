import { useState, useMemo } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import {
  Newspaper, Search, MapPin, Share2,
  TrendingUp, TrendingDown, AlertTriangle, Construction,
  CloudRain, ShieldAlert, Tag, ChevronDown,
  Phone, Mail, Send, X, User, BarChart3, Zap, CheckCircle2,
  CircleDot, Package, Sun, Snowflake, Thermometer
} from 'lucide-react';

/* ═══════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════ */
interface NewsAlert {
  id: string;
  headline: string;
  summary: string;
  source: string;
  scope: 'LOCAL' | 'STATEWIDE' | 'NATIONAL';
  location: string[];
  alertType: string;
  urgency: 'TODAY' | 'THIS WEEK' | 'THIS MONTH' | 'UPCOMING' | 'ONGOING';
  manufacturers: string[];
  partCategories: string[];
  relatedParts: { sku: string; name: string; price: string; stock: number }[];
  promotions: { code: string; discount: string; expires: string }[];
  publishedAt: string;
  affectedCustomers?: number;
}

interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  context: string;
}

/* ═══════════════════════════════════════════
   SAMPLE DATA — REAL INDUSTRY ALERTS
   ═══════════════════════════════════════════ */
const newsAlerts: NewsAlert[] = [
  {
    id: 'n1',
    headline: 'Arizona DOT Announces Mandatory Brake Inspection Sweep on I-40',
    summary: 'ADOT will conduct roadside brake inspections across I-40 corridor starting Monday. Trucks with defective brakes will be placed out of service immediately.',
    source: 'Arizona DOT',
    scope: 'STATEWIDE',
    location: ['Arizona', 'I-40', 'Phoenix', 'Flagstaff'],
    alertType: 'Inspection',
    urgency: 'THIS WEEK',
    manufacturers: ['Freightliner', 'Peterbilt', 'Kenworth', 'Volvo', 'Mack'],
    partCategories: ['Brakes', 'Suspension'],
    relatedParts: [
      { sku: 'FLT-LF14000NN', name: 'Fleetguard LF14000NN Oil Filter', price: '$24.50', stock: 142 },
      { sku: 'MRT-EX2253', name: 'Meritor EX2253 Brake Shoe', price: '$89.00', stock: 67 },
      { sku: 'ETN-BFS154', name: 'Eaton Brake Fluid (1gal)', price: '$18.50', stock: 203 },
    ],
    promotions: [{ code: 'BRAKE25', discount: '25% off brake bundles', expires: 'May 20' }],
    publishedAt: '2 hours ago',
    affectedCustomers: 12,
  },
  {
    id: 'n2',
    headline: 'Winter Storm Warning: Colorado I-70 Corridor Through Thursday',
    summary: 'NOAA issues winter storm warning for Colorado mountain corridor. Heavy snow and ice expected. Chain requirements likely in effect.',
    source: 'NOAA / NWS',
    scope: 'STATEWIDE',
    location: ['Colorado', 'I-70', 'Denver', 'Vail'],
    alertType: 'Weather',
    urgency: 'TODAY',
    manufacturers: ['All Makes'],
    partCategories: ['Tires', 'Lights', 'Cooling systems', 'Batteries'],
    relatedParts: [
      { sku: 'MIC-XDN2', name: 'Michelin XDN2 Grip Tire (11R22.5)', price: '$425.00', stock: 38 },
      { sku: 'CHN-SET44', name: 'Tire Chain Set 11R22.5', price: '$195.00', stock: 15 },
      { sku: 'GEL-LEDH4', name: 'Grote LED Headlight H4', price: '$64.00', stock: 89 },
    ],
    promotions: [{ code: 'WINTER20', discount: '20% off winter prep', expires: 'May 15' }],
    publishedAt: '4 hours ago',
    affectedCustomers: 8,
  },
  {
    id: 'n3',
    headline: 'New Construction: 600-Truck Fleet Expected on Phoenix I-10 Expansion',
    summary: 'City of Phoenix approves major I-10 widening project. Construction begins June 1 with estimated 600 daily truck trips over 18 months.',
    source: 'City of Phoenix',
    scope: 'LOCAL',
    location: ['Arizona', 'Phoenix', 'I-10'],
    alertType: 'Construction',
    urgency: 'UPCOMING',
    manufacturers: ['Freightliner', 'International', 'Peterbilt'],
    partCategories: ['Suspension', 'Tires', 'Brakes', 'Filters'],
    relatedParts: [
      { sku: 'HEN-RK251', name: 'Hendrickson Suspension Rebuild Kit', price: '$1,250.00', stock: 22 },
      { sku: 'FLT-LF14000NN', name: 'Fleetguard LF14000NN (Case/12)', price: '$245.00', stock: 18 },
      { sku: 'MRT-AK2250', name: 'Meritor Axle Rebuild Kit', price: '$685.00', stock: 9 },
    ],
    promotions: [{ code: 'FLEET15', discount: '15% off fleet orders 50+', expires: 'Jun 30' }],
    publishedAt: '6 hours ago',
    affectedCustomers: 24,
  },
  {
    id: 'n4',
    headline: 'Cummins Q1 Earnings Beat: X15 Engine Demand Surges 18%',
    summary: 'Cummins reports Q1 revenue of $8.4B, beating estimates. X15 engine orders up 18% YoY. Fleet operators accelerating engine upgrade cycles.',
    source: 'Reuters',
    scope: 'NATIONAL',
    location: ['National'],
    alertType: 'Manufacturer update',
    urgency: 'ONGOING',
    manufacturers: ['Cummins'],
    partCategories: ['Engines', 'Filters', 'Cooling systems'],
    relatedParts: [
      { sku: 'CMI-X15KIT', name: 'Cummins X15 Maintenance Kit', price: '$485.00', stock: 31 },
      { sku: 'FLT-LF14000NN', name: 'Fleetguard LF14000NN', price: '$24.50', stock: 142 },
      { sku: 'CMI-COOL50', name: 'Cummins Coolant (50/50, 1gal)', price: '$22.00', stock: 76 },
    ],
    promotions: [{ code: 'CUMMINS10', discount: '10% off Cummins parts', expires: 'May 31' }],
    publishedAt: '8 hours ago',
  },
  {
    id: 'n5',
    headline: 'FMCSA Proposes New Electronic Logging Device Mandate Update',
    summary: 'Federal Motor Carrier Safety Administration proposes updated ELD requirements affecting 3.5M commercial drivers. Comment period open through June 15.',
    source: 'FMCSA',
    scope: 'NATIONAL',
    location: ['National'],
    alertType: 'Regulation',
    urgency: 'THIS MONTH',
    manufacturers: ['All Makes'],
    partCategories: ['Wiring/Electrical', 'Batteries'],
    relatedParts: [
      { sku: 'DEL-ELDPRO', name: 'Delphi ELD Pro Unit', price: '$299.00', stock: 45 },
      { sku: 'OPH-HAR44', name: 'Optronics Wiring Harness 44-pin', price: '$85.00', stock: 62 },
    ],
    promotions: [{ code: 'ELDFREE', discount: 'Free install with purchase', expires: 'Jun 15' }],
    publishedAt: '12 hours ago',
    affectedCustomers: 156,
  },
  {
    id: 'n6',
    headline: 'Highway Patrol Safety Sweep Active: I-17 North of Phoenix',
    summary: 'DPS conducting active safety inspections on I-17 between Phoenix and Flagstaff. Focus on brake systems, tire tread depth, and lighting.',
    source: 'Arizona DPS',
    scope: 'LOCAL',
    location: ['Arizona', 'Phoenix', 'I-17', 'Flagstaff'],
    alertType: 'Safety sweep',
    urgency: 'TODAY',
    manufacturers: ['All Makes'],
    partCategories: ['Brakes', 'Tires', 'Lights'],
    relatedParts: [
      { sku: 'GEL-LEDH4', name: 'Grote LED Headlight H4', price: '$64.00', stock: 89 },
      { sku: 'MRT-EX2253', name: 'Meritor EX2253 Brake Shoe', price: '$89.00', stock: 67 },
      { sku: 'MIC-XDN2', name: 'Michelin XDN2 Grip Tire', price: '$425.00', stock: 38 },
    ],
    promotions: [{ code: 'SAFETY30', discount: '30% off safety bundle', expires: 'May 14' }],
    publishedAt: '1 hour ago',
    affectedCustomers: 18,
  },
  {
    id: 'n7',
    headline: 'Meritor Announces Price Increase on Brake Components Effective June 1',
    summary: 'Meritor will increase prices 8-12% on all brake-related components. Now is the time to stock up before the increase hits.',
    source: 'Heavy Duty News',
    scope: 'NATIONAL',
    location: ['National'],
    alertType: 'Manufacturer update',
    urgency: 'THIS MONTH',
    manufacturers: ['Meritor'],
    partCategories: ['Brakes'],
    relatedParts: [
      { sku: 'MRT-EX2253', name: 'Meritor EX2253 Brake Shoe', price: '$89.00', stock: 67 },
      { sku: 'MRT-D1550', name: 'Meritor D1550 Drum Brake Kit', price: '$245.00', stock: 23 },
      { sku: 'MRT-SCB22', name: 'Meritor S-Cam Brake Hardware', price: '$34.50', stock: 112 },
    ],
    promotions: [{ code: 'STOCKNOW', discount: 'Lock in pre-increase pricing', expires: 'May 31' }],
    publishedAt: '1 day ago',
    affectedCustomers: 45,
  },
  {
    id: 'n8',
    headline: 'Extreme Heat Advisory: Phoenix Area, Expected 115°F Through Weekend',
    summary: 'NWS issues excessive heat warning. Trucks operating in 115°F+ conditions need extra coolant, battery checks, and A/C system inspections.',
    source: 'NWS Phoenix',
    scope: 'LOCAL',
    location: ['Arizona', 'Phoenix'],
    alertType: 'Weather',
    urgency: 'THIS WEEK',
    manufacturers: ['All Makes'],
    partCategories: ['Cooling systems', 'Batteries', 'Fluids'],
    relatedParts: [
      { sku: 'CMI-COOL50', name: 'Cummins Coolant (50/50, 1gal)', price: '$22.00', stock: 76 },
      { sku: 'DEL-31M', name: 'Delphi 31M Heavy Duty Battery', price: '$185.00', stock: 34 },
      { sku: 'FRG-A/C68', name: 'Freon R-134a A/C Recharge Kit', price: '$45.00', stock: 58 },
    ],
    promotions: [{ code: 'HEAT15', discount: '15% off cooling & battery', expires: 'May 18' }],
    publishedAt: '3 hours ago',
    affectedCustomers: 31,
  },
  {
    id: 'n9',
    headline: 'Peterbilt Recalls 2,400 Model 579 Trucks for Steering Issue',
    summary: 'NHTSA announces recall on 2022-2023 Peterbilt 579 trucks. Steering gear defect could cause loss of control. Dealers must inspect and replace.',
    source: 'NHTSA',
    scope: 'NATIONAL',
    location: ['National'],
    alertType: 'Recall',
    urgency: 'THIS MONTH',
    manufacturers: ['Peterbilt'],
    partCategories: ['Suspension', 'Steering'],
    relatedParts: [
      { sku: 'PTR-SG579', name: 'Peterbilt 579 Steering Gear Assembly', price: '$1,850.00', stock: 7 },
      { sku: 'PTR-LINK22', name: 'Drag Link Assembly 579', price: '$420.00', stock: 14 },
    ],
    promotions: [],
    publishedAt: '5 hours ago',
    affectedCustomers: 6,
  },
  {
    id: 'n10',
    headline: 'New 400-Unit Amazon Distribution Center Breaking Ground in Tolleson',
    summary: 'Amazon confirms 400-unit delivery fleet hub in Tolleson, AZ. Expected to generate 200+ daily heavy truck trips starting Q3 2026.',
    source: 'Associated Press',
    scope: 'LOCAL',
    location: ['Arizona', 'Phoenix', 'Tolleson'],
    alertType: 'Construction',
    urgency: 'UPCOMING',
    manufacturers: ['Freightliner', 'International'],
    partCategories: ['Tires', 'Filters', 'Brakes', 'Suspension'],
    relatedParts: [
      { sku: 'FLT-LF14000NN', name: 'Fleetguard LF14000NN (Case/12)', price: '$245.00', stock: 18 },
      { sku: 'MIC-XDN2', name: 'Michelin XDN2 Grip Tire (11R22.5)', price: '$425.00', stock: 38 },
    ],
    promotions: [{ code: 'AMAZON10', discount: '10% off for fleet accounts', expires: 'Sep 30' }],
    publishedAt: '1 day ago',
    affectedCustomers: 15,
  },
];

const stocks: Stock[] = [
  { symbol: 'CMI', name: 'Cummins', price: 328.45, change: 8.72, changePercent: 2.73, context: 'Q1 earnings beat. X15 demand rising. Fleet upgrades accelerating.' },
  { symbol: 'ETN', name: 'Eaton', price: 312.18, change: 4.35, changePercent: 1.41, context: 'Strong transmission orders from Class 8 OEMs.' },
  { symbol: 'MTOR', name: 'Meritor', price: 28.92, change: -0.44, changePercent: -1.50, context: 'Brake price increase announcement. Margin pressure.' },
  { symbol: 'DAN', name: 'Dana', price: 14.65, change: 0.23, changePercent: 1.59, context: 'EV axle orders growing. Traditional mixed.' },
  { symbol: 'VOLV', name: 'Volvo', price: 34.78, change: 0.89, changePercent: 2.63, context: 'European truck orders up. VNL demand strong.' },
  { symbol: 'TSLA', name: 'Tesla', price: 248.42, change: 12.18, changePercent: 5.16, context: 'Semi deliveries starting. Charging network expansion.' },
  { symbol: 'PLUG', name: 'Plug Power', price: 3.42, change: -0.18, changePercent: -5.00, context: 'Hydrogen fuel cell truck partnerships growing slowly.' },
  { symbol: 'NKLA', name: 'Nikola', price: 0.72, change: -0.03, changePercent: -4.00, context: 'Tre FCEV deliveries continuing. Still speculative.' },
  { symbol: 'AMZN', name: 'Amazon', price: 188.95, change: 3.45, changePercent: 1.86, context: 'Fleet expansion in Phoenix. 400-unit hub confirmed.' },
  { symbol: 'ZFF', name: 'ZF Friedrichshafen', price: 42.15, change: 0.65, changePercent: 1.57, context: 'Autonomous truck tech partnerships advancing.' },
  { symbol: 'BYD', name: 'BYD', price: 28.35, change: 1.12, changePercent: 4.11, context: 'Electric truck deliveries to US fleets increasing.' },
  { symbol: 'HEND', name: 'Hendrickson', price: 0, change: 0, changePercent: 0, context: 'Private company. Strong suspension orders from construction sector.' },
  { symbol: 'DAIM', name: 'Daimler', price: 72.45, change: 1.85, changePercent: 2.62, context: 'Freightliner Cascadia orders up 14% YoY.' },
];

const SCOPE_COLORS: Record<string, string> = {
  LOCAL: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  STATEWIDE: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  NATIONAL: 'bg-violet-500/15 text-violet-400 border-violet-500/20',
};

const URGENCY_COLORS: Record<string, string> = {
  TODAY: 'bg-red-500/15 text-red-400 border-red-500/20',
  'THIS WEEK': 'bg-orange-500/15 text-orange-400 border-orange-500/20',
  'THIS MONTH': 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  UPCOMING: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
  ONGOING: 'bg-gray-500/15 text-gray-400 border-gray-500/20',
};

const ALERT_TYPE_ICONS: Record<string, typeof AlertTriangle> = {
  Inspection: ShieldAlert,
  Regulation: CheckCircle2,
  Construction: Construction,
  Weather: CloudRain,
  Recall: AlertTriangle,
  'Manufacturer update': Zap,
  'Safety sweep': ShieldAlert,
};

/* ═══════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════ */
export default function News() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [scopeFilter, setScopeFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [urgencyFilter, setUrgencyFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [shareModal, setShareModal] = useState<string | null>(null);
  const [expandedAlert, setExpandedAlert] = useState<string | null>(null);

  const filteredAlerts = useMemo(() => {
    return newsAlerts.filter(a => {
      if (scopeFilter !== 'ALL' && a.scope !== scopeFilter) return false;
      if (typeFilter !== 'ALL' && a.alertType !== typeFilter) return false;
      if (urgencyFilter !== 'ALL' && a.urgency !== urgencyFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return a.headline.toLowerCase().includes(q) ||
               a.summary.toLowerCase().includes(q) ||
               a.location.some(l => l.toLowerCase().includes(q)) ||
               a.partCategories.some(p => p.toLowerCase().includes(q));
      }
      return true;
    });
  }, [scopeFilter, typeFilter, urgencyFilter, searchQuery]);

  const uniqueTypes = [...new Set(newsAlerts.map(a => a.alertType))];
  const uniqueUrgencies = [...new Set(newsAlerts.map(a => a.urgency))];

  return (
    <div className={`min-h-screen ${isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0A0F1C] text-white'}`}>

      {/* ═══ SHARE MODAL ═══ */}
      {shareModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4" onClick={() => setShareModal(null)}>
          <div className={`rounded-2xl p-6 w-full max-w-md shadow-2xl border ${isLight ? 'bg-white border-gray-200' : 'bg-[#0F172A] border-white/10'}`} onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold flex items-center gap-2"><Share2 className="w-5 h-5 text-cyan-400" /> Share to Customer</h3>
              <button onClick={() => setShareModal(null)} className="p-1 rounded hover:bg-white/10 text-gray-500"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-gray-400 mb-4">{newsAlerts.find(a => a.id === shareModal)?.headline}</p>
            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
              {['Bobs Mobile Repair','Apex Fleet Services','Southwest Trucking','Desert Diesel Repair','Iron Horse Transport'].map((c, i) => (
                <button key={i} className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-cyan-500/10 hover:border-cyan-500/20 border border-white/5 transition-all text-left">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-white/10 flex items-center justify-center text-xs font-bold text-gray-300">
                    {c.split(' ').map(w => w[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{c}</p>
                    <p className="text-[10px] text-gray-500">Phoenix, AZ · Fleet</p>
                  </div>
                </button>
              ))}
            </div>
            <textarea placeholder="Add a custom message..." className={`w-full rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500/30 resize-none h-20 mb-3 ${isLight ? 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400' : 'bg-white/5 border-white/10 text-white placeholder-gray-500'}`} />
            <button onClick={() => setShareModal(null)} className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
              <Send className="w-4 h-4" /> Send Alert
            </button>
          </div>
        </div>
      )}

      {/* ═══ HEADER ═══ */}
      <div className={`border-b backdrop-blur-md sticky top-0 z-40 ${isLight ? 'bg-white/90 border-gray-200' : 'bg-[#0A0F1C]/90 border-white/10'}`}>
        <div className="max-w-[1600px] mx-auto px-4 lg:px-6 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Newspaper className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Newsroom & Sales Triggers</h1>
                <p className="text-[11px] text-gray-500">Location-aware alerts that drive parts sales · {filteredAlerts.length} active alerts</p>
              </div>
            </div>
            {/* Search */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search alerts by keyword, location, part category..."
                className={`w-full rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-cyan-500/30 transition-all ${isLight ? 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 shadow-sm' : 'bg-white/5 border-white/10 text-white placeholder-gray-500'}`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ═══ MAIN CONTENT ═══ */}
      <div className="max-w-[1600px] mx-auto px-4 lg:px-6 py-6">
        <div className="flex flex-col xl:flex-row gap-6">

          {/* LEFT: News Feed */}
          <div className="flex-1 space-y-4">
            {/* Filters bar */}
            <div className="flex flex-wrap gap-2 mb-4">
              {/* Scope */}
              <div className="flex bg-white/5 rounded-lg p-0.5 border border-white/10">
                {['ALL', 'LOCAL', 'STATEWIDE', 'NATIONAL'].map(s => (
                  <button key={s} onClick={() => setScopeFilter(s)}
                    className={`px-3 py-1.5 rounded-md text-[11px] font-bold transition-all ${scopeFilter === s ? 'bg-cyan-500 text-black' : isLight ? 'text-gray-500 hover:text-gray-900 hover:bg-gray-100' : 'text-gray-400 hover:text-white'}`}>
                    {s}
                  </button>
                ))}
              </div>
              {/* Type */}
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`rounded-lg px-3 py-1.5 text-[11px] outline-none focus:border-cyan-500/30 ${isLight ? 'bg-white border-gray-200 text-gray-600 shadow-sm' : 'bg-white/5 border-white/10 text-gray-400'}`}
              >
                <option value="ALL">All Types</option>
                {uniqueTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              {/* Urgency */}
              <select
                value={urgencyFilter}
                onChange={(e) => setUrgencyFilter(e.target.value)}
                className={`rounded-lg px-3 py-1.5 text-[11px] outline-none focus:border-cyan-500/30 ${isLight ? 'bg-white border-gray-200 text-gray-600 shadow-sm' : 'bg-white/5 border-white/10 text-gray-400'}`}
              >
                <option value="ALL">All Urgency</option>
                {uniqueUrgencies.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>

            {/* Alert Cards */}
            {filteredAlerts.map((alert) => {
              const TypeIcon = ALERT_TYPE_ICONS[alert.alertType] || CircleDot;
              const isExpanded = expandedAlert === alert.id;
              return (
                <div key={alert.id} className={`rounded-2xl overflow-hidden transition-all border ${isLight ? 'bg-white border-gray-200 hover:border-gray-300 shadow-sm' : 'bg-white/[0.03] border-white/10 hover:border-white/15'}`}>
                  {/* Card Header */}
                  <div className="p-5">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        alert.urgency === 'TODAY' ? 'bg-red-500/10' : 
                        alert.urgency === 'THIS WEEK' ? 'bg-orange-500/10' : 
                        'bg-white/5'
                      }`}>
                        <TypeIcon className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${SCOPE_COLORS[alert.scope]}`}>{alert.scope}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${URGENCY_COLORS[alert.urgency]}`}>{alert.urgency}</span>
                          <span className="text-[10px] text-gray-500">{alert.publishedAt} · {alert.source}</span>
                        </div>
                        <h3 className={`text-base font-bold mb-1 ${isLight ? 'text-gray-900' : 'text-white'}`}>{alert.headline}</h3>
                        <p className={`text-sm leading-relaxed ${isLight ? 'text-gray-500' : 'text-gray-400'}`}>{alert.summary}</p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {alert.location.map((loc, i) => (
                            <span key={i} className="inline-flex items-center gap-1 text-[10px] bg-white/5 text-gray-400 rounded-md px-2 py-1 border border-white/5">
                              <MapPin className="w-2.5 h-2.5" /> {loc}
                            </span>
                          ))}
                          {alert.partCategories.map((cat, i) => (
                            <span key={i} className="inline-flex items-center gap-1 text-[10px] bg-cyan-500/10 text-cyan-400 rounded-md px-2 py-1 border border-cyan-500/10">
                              <Tag className="w-2.5 h-2.5" /> {cat}
                            </span>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 mt-4">
                          <button onClick={() => setShareModal(alert.id)} className="px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold hover:bg-cyan-500/20 transition-all flex items-center gap-1.5">
                            <Share2 className="w-3.5 h-3.5" /> Share to Customer
                          </button>
                          {alert.affectedCustomers && (
                            <span className="text-[10px] text-gray-500 flex items-center gap-1">
                              <User className="w-3 h-3" /> {alert.affectedCustomers} customers affected
                            </span>
                          )}
                          {alert.relatedParts.length > 0 && (
                            <button onClick={() => setExpandedAlert(isExpanded ? null : alert.id)}
                              className="ml-auto text-[10px] text-gray-500 hover:text-cyan-400 transition-all flex items-center gap-1">
                              {isExpanded ? 'Hide' : 'Show'} {alert.relatedParts.length} related parts
                              <ChevronDown className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expanded: Related Parts & Promotions */}
                  {isExpanded && (
                    <div className={`border-t p-5 ${isLight ? 'border-gray-100 bg-gray-50' : 'border-white/10 bg-white/[0.02]'}`}>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                        <Package className="w-3.5 h-3.5" /> Related Parts — Add to Cart or Send Quote
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {alert.relatedParts.map((part, i) => (
                          <div key={i} className={`rounded-xl p-3 transition-all border ${isLight ? 'bg-gray-50 border-gray-200 hover:border-cyan-300' : 'bg-white/5 border-white/10 hover:border-cyan-500/20'}`}>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 flex items-center justify-center text-xs">🔧</div>
                              <div className="min-w-0">
                                <p className="text-[11px] font-bold text-white truncate">{part.name}</p>
                                <p className="text-[9px] text-gray-500 font-mono">{part.sku}</p>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-emerald-400 font-mono">{part.price}</span>
                              <span className="text-[9px] text-gray-500">{part.stock} in stock</span>
                            </div>
                            <div className="flex gap-1.5 mt-2">
                              <button className="flex-1 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-[10px] font-bold transition-all">Add to Cart</button>
                              <button className="px-2 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-[10px] hover:text-white transition-all">Quote</button>
                            </div>
                          </div>
                        ))}
                      </div>
                      {/* Promotions */}
                      {alert.promotions.length > 0 && (
                        <div className="mt-3 flex gap-2">
                          {alert.promotions.map((promo, i) => (
                            <div key={i} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[10px]">
                              <Zap className="w-3 h-3 text-amber-400" />
                              <span className="text-amber-400 font-bold">{promo.code}</span>
                              <span className="text-gray-400">{promo.discount}</span>
                              <span className="text-gray-600">· Exp {promo.expires}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* RIGHT: Sidebar */}
          <div className="w-full xl:w-[340px] space-y-4">

            {/* Stock Ticker */}
            <div className={`rounded-2xl overflow-hidden border ${isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-white/[0.03] border-white/10'}`}>
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <h3 className="text-sm font-bold flex items-center gap-2"><BarChart3 className="w-4 h-4 text-cyan-400" /> Industry Stocks</h3>
                <span className="text-[10px] text-gray-500">Live</span>
              </div>
              <div className="divide-y divide-white/5">
                {stocks.map((stock) => (
                  <div key={stock.symbol} className="px-4 py-2.5 hover:bg-white/[0.02] transition-all cursor-pointer">
                    <div className="flex items-center justify-between mb-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold font-mono">{stock.symbol}</span>
                        <span className="text-[10px] text-gray-500">{stock.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold">${stock.price.toFixed(2)}</span>
                        <span className={`text-[10px] font-bold flex items-center gap-0.5 ${stock.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {stock.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                    <p className="text-[9px] text-gray-500 leading-tight">{stock.context}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Weather Alerts */}
            <div className={`rounded-2xl p-4 border ${isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-white/[0.03] border-white/10'}`}>
              <h3 className="text-sm font-bold mb-3 flex items-center gap-2"><CloudRain className="w-4 h-4 text-blue-400" /> Weather & Route Alerts</h3>
              <div className="space-y-3">
                {[
                  { icon: Thermometer, color: 'text-red-400', bg: 'bg-red-500/10', title: 'Excessive Heat Warning', loc: 'Phoenix, AZ', desc: '115°F+ through weekend. Check coolant & batteries.', urgency: 'THIS WEEK' },
                  { icon: Snowflake, color: 'text-blue-400', bg: 'bg-blue-500/10', title: 'Winter Storm Warning', loc: 'Colorado I-70', desc: 'Heavy snow expected. Chain requirements likely.', urgency: 'TODAY' },
                  { icon: Sun, color: 'text-amber-400', bg: 'bg-amber-500/10', title: 'High Wind Advisory', loc: 'New Mexico I-40', desc: 'Gusts to 55mph. Secure lightweight cargo.', urgency: 'THIS WEEK' },
                ].map((w, i) => (
                  <div key={i} className="flex gap-3 p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-all">
                    <div className={`w-8 h-8 rounded-lg ${w.bg} flex items-center justify-center shrink-0`}>
                      <w.icon className={`w-4 h-4 ${w.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-bold">{w.title}</p>
                        <span className={`text-[8px] px-1.5 py-0.5 rounded border ${URGENCY_COLORS[w.urgency]}`}>{w.urgency}</span>
                      </div>
                      <p className="text-[10px] text-gray-500">{w.loc}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{w.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sales Dashboard */}
            <div className={`rounded-2xl p-4 border ${isLight ? 'bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200' : 'bg-gradient-to-br from-cyan-500/10 to-blue-500/5 border-cyan-500/20'}`}>
              <h3 className="text-sm font-bold mb-3 flex items-center gap-2"><Zap className="w-4 h-4 text-cyan-400" /> Sales Opportunities</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03]">
                  <div>
                    <p className="text-xs font-medium">Customers to Contact</p>
                    <p className="text-[10px] text-gray-500">Based on active alerts</p>
                  </div>
                  <span className="text-xl font-bold font-mono text-cyan-400">24</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03]">
                  <div>
                    <p className="text-xs font-medium">Quotes from News</p>
                    <p className="text-[10px] text-gray-500">This month</p>
                  </div>
                  <span className="text-xl font-bold font-mono text-emerald-400">18</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03]">
                  <div>
                    <p className="text-xs font-medium">Conversion Rate</p>
                    <p className="text-[10px] text-gray-500">News → Order</p>
                  </div>
                  <span className="text-xl font-bold font-mono text-amber-400">22%</span>
                </div>
              </div>
              <button className="w-full mt-3 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all flex items-center justify-center gap-2">
                <Phone className="w-3.5 h-3.5" /> Call Next Customer
              </button>
            </div>

            {/* Quick Pitch */}
            <div className={`rounded-2xl p-4 border ${isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-white/[0.03] border-white/10'}`}>
              <h3 className="text-sm font-bold mb-3 flex items-center gap-2"><Send className="w-4 h-4 text-emerald-400" /> Quick Pitch</h3>
              <p className="text-xs text-gray-400 mb-3">"Hey, I saw mandatory brake inspections are coming to Arizona next week. Here's what you'll need. Let us help you get ready."</p>
              <div className="flex gap-2">
                <button className="flex-1 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold hover:bg-emerald-500/20 transition-all flex items-center justify-center gap-1">
                  <Mail className="w-3 h-3" /> Send to All
                </button>
                <button className="flex-1 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-[10px] font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-1">
                  <Phone className="w-3 h-3" /> Call List
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
