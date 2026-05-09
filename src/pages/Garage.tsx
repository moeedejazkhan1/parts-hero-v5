import { useState, useRef } from 'react';
import {
  Plus, Search, Wrench, ChevronLeft, CheckCircle, Cog, CircleDot, Zap, Droplets, Thermometer, Fuel, Wind, Package, Camera, Gauge, ClipboardList, FileText, Bell, Clock, Hash, X, Loader2, Sparkles,
  // ═══ CJ ADDITIONS ═══
  Activity, AlertTriangle, TrendingUp, DollarSign, Eye, Trash2, ChevronRight
} from 'lucide-react';
import { useToast } from '@/contexts/ToastContext';
import { useCart } from '@/contexts/CartContext';
import { useTheme } from '@/contexts/ThemeContext';
import { fleet } from '@/data/mock';
import { realParts } from '@/data/realParts';
import type { Truck } from '@/types';


// ─── Types ───
interface TireCondition { front: 'Good' | 'Monitor' | 'Replace'; rear: 'Good' | 'Monitor' | 'Replace'; }
interface ServiceNote { id: string; author: string; role: string; date: string; text: string; }
interface SuggestedOrder { id: string; repName: string; date: string; parts: { name: string; partNumber: string; reason: string; price: number; photo?: string }[]; status: 'pending' | 'approved' | 'declined'; }
interface OrderHistoryItem { id: string; partName: string; partNumber: string; vendor: string; price: number; dateOrdered: string; dateDelivered?: string; status: 'Delivered' | 'Shipped' | 'Pending'; }
interface VehicleRecord extends Truck { truckNumber: string; mileage: number; tireCondition: TireCondition; openRequests: number; suggestedOrders: SuggestedOrder[]; orderHistory: OrderHistoryItem[]; serviceNotes: ServiceNote[]; lastVisited?: string; photos: string[]; }

// ═══════════════════════════════════════════════════════════════
// ═══ CJ: NEW TYPES FOR YARD-WALK + CRM ═══
// ═══════════════════════════════════════════════════════════════
interface DefectMarker {
  id: number; x: number; y: number; label: string; severity: 'low' | 'medium' | 'high'; truckId?: string;
}
interface RevenueEvent {
  id: string; type: 'lead' | 'closed' | 'opportunity';
  customer: string; company: string; value: number;
  source: string; time: string; assignee: string;
}

// ─── Mock fleet data with full vehicle records — ALL 12 trucks ───
function generateFleet(): VehicleRecord[] {
  const tireStates: TireCondition[] = [
    { front: 'Good', rear: 'Good' },
    { front: 'Good', rear: 'Monitor' },
    { front: 'Monitor', rear: 'Good' },
    { front: 'Replace', rear: 'Monitor' },
    { front: 'Good', rear: 'Replace' },
    { front: 'Monitor', rear: 'Monitor' },
  ];

  const baseMileage = [342780, 198450, 56720, 891200, 124500, 245000, 78000, 156000, 432000, 98000, 310000, 67000];

  return fleet.map((truck, i) => ({
    ...truck,
    truckNumber: `JTS-${412 + i}`,
    mileage: baseMileage[i] || 100000 + i * 15000,
    tireCondition: tireStates[i % tireStates.length],
    openRequests: [2, 0, 1, 0, 3, 1, 0, 2, 1, 0, 4, 2][i] || 0,
    suggestedOrders: i === 1 ? [{
      id: 'so1', repName: 'Mike R.', date: '2026-04-25',
      parts: [
        { name: 'Steer Tire 295/75R22.5', partNumber: 'GYG670', reason: 'Front left worn to 2/32 — replacement urgent', price: 489.99 },
        { name: 'Steer Tire 295/75R22.5', partNumber: 'GYG670', reason: 'Front right at 3/32 — replace with left', price: 489.99 }
      ], status: 'pending'
    }] : [],
    orderHistory: i === 0 ? [
      { id: 'oh1', partName: 'Oil Filter LF9009', partNumber: 'LF9009', vendor: 'Fleetguard', price: 24.99, dateOrdered: '2026-04-15', dateDelivered: '2026-04-18', status: 'Delivered' },
      { id: 'oh2', partName: 'Brake Chamber T30/30', partNumber: 'GC4594', vendor: 'Bendix', price: 89.99, dateOrdered: '2026-03-22', status: 'Shipped' }
    ] : [],
    serviceNotes: i === 0 ? [
      { id: 'sn1', author: 'Mike R.', role: 'Outside Sales', date: '2026-04-20', text: 'Front tires at 6/32. Recommend replacement in 10k miles. Brake stroke within spec.' }
    ] : i === 4 ? [
      { id: 'sn4', author: 'C.J. Parsneau', role: 'Owner', date: '2026-04-28', text: 'Driver reported coolant leak. Inspect radiator and hoses at next service.' }
    ] : [],
    lastVisited: i < 4 ? ['2026-04-20', undefined, undefined, undefined][i] : undefined,
    photos: [],
  }));
}

const mockFleet = generateFleet();

// ─── Truck skeleton system zones ───
const skeletonZones = [
  { id: 'engine', name: 'Engine', icon: Cog, x: 28, y: 22, w: 18, h: 16 },
  { id: 'transmission', name: 'Transmission', icon: Cog, x: 46, y: 28, w: 10, h: 10 },
  { id: 'brakes', name: 'Brakes', icon: CircleDot, x: 12, y: 45, w: 14, h: 12 },
  { id: 'brakes-rear', name: 'Rear Brakes', icon: CircleDot, x: 72, y: 45, w: 14, h: 12 },
  { id: 'electrical', name: 'Electrical', icon: Zap, x: 8, y: 18, w: 12, h: 12 },
  { id: 'fuel', name: 'Fuel System', icon: Fuel, x: 55, y: 20, w: 10, h: 10 },
  { id: 'hvac', name: 'HVAC / AC', icon: Thermometer, x: 8, y: 8, w: 12, h: 8 },
  { id: 'cooling', name: 'Cooling', icon: Droplets, x: 30, y: 40, w: 12, h: 8 },
  { id: 'exhaust', name: 'Exhaust', icon: Wind, x: 56, y: 36, w: 16, h: 8 },
  { id: 'tires', name: 'Tires', icon: CircleDot, x: 18, y: 58, w: 60, h: 10 },
  { id: 'suspension', name: 'Suspension', icon: Package, x: 20, y: 48, w: 56, h: 8 },
  { id: 'cab', name: 'Cab / Body', icon: Package, x: 6, y: 2, w: 16, h: 14 },
];

// ─── Tire color helper ───
const tireColor = (cond: string, isLight: boolean) => {
  if (cond === 'Good') return isLight ? 'bg-emerald-500' : 'bg-emerald-400';
  if (cond === 'Monitor') return isLight ? 'bg-amber-500' : 'bg-amber-400';
  return isLight ? 'bg-red-500' : 'bg-red-400';
};
const tireLabel = (cond: string, isLight: boolean) => {
  if (cond === 'Good') return isLight ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30';
  if (cond === 'Monitor') return isLight ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-amber-400 bg-amber-500/15 border-amber-500/30';
  return isLight ? 'text-red-700 bg-red-50 border-red-200' : 'text-red-400 bg-red-500/15 border-red-500/30';
};

// ═══════════════════════════════════════════════════════════════
// ═══ CJ: MOCK DATA FOR YARD-WALK + CRM ═══
// ═══════════════════════════════════════════════════════════════

const YARD_DEFECTS: DefectMarker[] = [
  { id: 1, x: 28, y: 42, label: 'Oil leak — dripline forming', severity: 'medium', truckId: 'U-1042' },
  { id: 2, x: 55, y: 35, label: 'Tire cord showing — RR outer', severity: 'high', truckId: 'U-1087' },
  { id: 3, x: 72, y: 58, label: 'Coolant pool — radiator lower hose', severity: 'high', truckId: 'U-1103' },
  { id: 4, x: 40, y: 65, label: 'Bent crossmember — visible sag', severity: 'medium', truckId: 'U-1121' },
  { id: 5, x: 18, y: 30, label: 'Marker light out — LH side', severity: 'low', truckId: 'U-1156' },
];

const REVENUE_FEED: RevenueEvent[] = [
  { id: 'REV-001', type: 'closed', customer: 'Mike Torres', company: "Torres Fleet Services", value: 4850, source: 'AI Chat Qualifier', time: '2 min ago', assignee: 'Sarah M.' },
  { id: 'REV-002', type: 'lead', customer: 'James Chen', company: 'Chen Logistics Inc', value: 0, source: 'Newsroom Alert', time: '5 min ago', assignee: 'Jordan P.' },
  { id: 'REV-003', type: 'opportunity', customer: 'Big Rig Repair', company: 'Big Rig Repair LLC', value: 12500, source: 'Yard-Walk Trigger', time: '12 min ago', assignee: 'Unassigned' },
  { id: 'REV-004', type: 'closed', customer: 'Angela Brooks', company: 'Brooks Transport', value: 3200, source: 'Direct Call', time: '18 min ago', assignee: 'Mike R.' },
  { id: 'REV-005', type: 'lead', customer: 'Carlos Mendez', company: 'Mendez Diesel', value: 0, source: 'Promo Campaign', time: '24 min ago', assignee: 'Sarah M.' },
  { id: 'REV-006', type: 'opportunity', customer: 'FleetPro National', company: 'FleetPro National', value: 28400, source: 'AI Chat Qualifier', time: '31 min ago', assignee: 'Jordan P.' },
  { id: 'REV-007', type: 'closed', customer: 'Danny Kowalski', company: 'DK Heavy Haul', value: 7600, source: 'Newsroom Alert', time: '45 min ago', assignee: 'Mike R.' },
  { id: 'REV-008', type: 'lead', customer: 'Rashid Johnson', company: 'Johnson & Sons Trucking', value: 0, source: 'Yard-Walk Trigger', time: '1 hr ago', assignee: 'Unassigned' },
];

type ViewLevel = 'fleet' | 'truck' | 'yard' | 'crm';
type TruckTab = 'parts-request' | 'suggested' | 'history' | 'notes';

export default function Garage() {
  const [view, setView] = useState<ViewLevel>('fleet');
  const [selectedTruck, setSelectedTruck] = useState<VehicleRecord | null>(null);
  const [activeTab, setActiveTab] = useState<TruckTab>('parts-request');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showOdometerModal, setShowOdometerModal] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [odometerValue, setOdometerValue] = useState('');
  const [vinInput, setVinInput] = useState('');
  const [isDecoding, setIsDecoding] = useState(false);
  const [decodedVin, setDecodedVin] = useState<any>(null);
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [zoneSearch, setZoneSearch] = useState('');
  const { showToast } = useToast();
  const { addToCart } = useCart();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  // ═══════════════════════════════════════════════════════════════
  // ═══ CJ: NEW STATE FOR YARD-WALK + CRM + HEALTH HUD ═══
  // ═══════════════════════════════════════════════════════════════
  const [defects, setDefects] = useState<DefectMarker[]>(YARD_DEFECTS);
  const [yardMode, setYardMode] = useState<'view' | 'tag'>('view');
  const [showYardToast, setShowYardToast] = useState('');
  const [showHealthHud, setShowHealthHud] = useState(false);
  const yardRef = useRef<HTMLDivElement>(null);

  // ─── Design tokens ───
  const pageBg = isLight ? 'bg-[#F8F9FA]' : 'bg-[#0A0F1C]';
  const cardBg = isLight ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)]' : 'bg-white/5 backdrop-blur-md';
  const cardBorder = isLight ? 'border-gray-200' : 'border-white/10';
  const cardHoverBorder = isLight ? 'hover:border-gray-300' : 'hover:border-white/20';
  const headingColor = isLight ? 'text-[#111827]' : 'text-white';
  const bodyColor = isLight ? 'text-[#4B5563]' : 'text-gray-400';
  const bodyColorLight = isLight ? 'text-[#9CA3AF]' : 'text-gray-500';
  const inputBg = isLight ? 'bg-gray-50 border-gray-200 text-[#111827] placeholder:text-gray-400 focus:border-blue-400' : 'bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-cyan-400/50';
  const btnPrimary = isLight ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:brightness-110';
  const btnSecondary = isLight ? 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200' : 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10';
  const accentText = isLight ? 'text-blue-600' : 'text-cyan-400';
  const tabActive = isLight ? 'bg-blue-50 border-blue-300 text-blue-700' : 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400';
  const tabInactive = isLight ? 'bg-white border-gray-200 text-gray-600 hover:border-gray-300' : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20';

  const filteredFleet = mockFleet.filter(t =>
    !searchQuery ||
    t.truckNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    `${t.year} ${t.make} ${t.model}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.vin.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ─── VIN Decode ───
  const handleVinDecode = () => {
    if (vinInput.length < 17) { showToast('Enter full 17-character VIN', 'error'); return; }
    setIsDecoding(true);
    setTimeout(() => {
      const v = vinInput.toUpperCase().trim();
      const yearMap: Record<string, string> = { 'A': '2010', 'B': '2011', 'C': '2012', 'D': '2013', 'E': '2014', 'F': '2015', 'G': '2016', 'H': '2017', 'J': '2018', 'K': '2019', 'L': '2020', 'M': '2021', 'N': '2022', 'P': '2023', 'R': '2024', 'S': '2025' };
      const wmiMap: Record<string, string> = { '1FU': 'Freightliner', '1XP': 'Peterbilt', '1XK': 'Kenworth', '4V4': 'Volvo', '3AL': 'International', '1M2': 'Mack', '5DV': 'Western Star', '1FD': 'Ford', '1GB': 'Chevrolet', '3C6': 'Ram' };
      const make = wmiMap[v.substring(0, 3)] || 'Unknown';
      const year = yearMap[v.charAt(9)] || 'Unknown';
      setDecodedVin({ vin: v, make, year, model: 'Auto-Detected', engine: 'Auto-Detected' });
      setIsDecoding(false);
      showToast(`VIN decoded: ${year} ${make}`, 'success');
    }, 800);
  };

  // ─── Parts for selected zone ───
  const zoneParts = selectedZone
    ? realParts.filter(p => p.category.toLowerCase().includes(selectedZone.replace('-rear', '').toLowerCase()) || p.subcategory.toLowerCase().includes(selectedZone.replace('-rear', '').toLowerCase()))
    : [];
  const filteredZoneParts = zoneSearch
    ? zoneParts.filter(p => p.name.toLowerCase().includes(zoneSearch.toLowerCase()) || p.partNumber.toLowerCase().includes(zoneSearch.toLowerCase()))
    : zoneParts;

  // ═══════════════════════════════════════════════════════════════
  // ═══ CJ: HEALTH SCORE HELPERS ═══
  // ═══════════════════════════════════════════════════════════════
  const healthScore = (truck: VehicleRecord) => {
    let score = 100;
    if (truck.tireCondition.front === 'Replace') score -= 20;
    if (truck.tireCondition.front === 'Monitor') score -= 10;
    if (truck.tireCondition.rear === 'Replace') score -= 20;
    if (truck.tireCondition.rear === 'Monitor') score -= 10;
    if (truck.openRequests > 0) score -= truck.openRequests * 5;
    if (truck.suggestedOrders.filter(s => s.status === 'pending').length > 0) score -= 10;
    if (truck.status === 'Needs Parts') score -= 15;
    if (truck.mileage > 500000) score -= 10;
    if (truck.mileage > 800000) score -= 15;
    return Math.max(0, score);
  };
  const healthColor = (h: number) => {
    if (h >= 80) return isLight ? 'text-emerald-600' : 'text-emerald-400';
    if (h >= 50) return isLight ? 'text-amber-600' : 'text-amber-400';
    return isLight ? 'text-red-600' : 'text-red-400';
  };
  const healthBarColor = (h: number) => {
    if (h >= 80) return isLight ? 'bg-emerald-500' : 'bg-emerald-400';
    if (h >= 50) return isLight ? 'bg-amber-500' : 'bg-amber-400';
    return isLight ? 'bg-red-500' : 'bg-red-400';
  };
  const statusBadge = (s: VehicleRecord['status']) => {
    if (s === 'Active') return isLight ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
    if (s === 'Needs Parts') return isLight ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    return isLight ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-blue-500/15 text-blue-400 border-blue-500/30';
  };

  // ═══════════════════════════════════════════════════════════════
  // ═══ CJ: YARD-WALK CLICK HANDLER ═══
  // ═══════════════════════════════════════════════════════════════
  const handleYardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (yardMode !== 'tag' || !yardRef.current) return;
    const rect = yardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const newDefect: DefectMarker = { id: Date.now(), x, y, label: 'New defect — tagged live', severity: 'medium' };
    setDefects(prev => [...prev, newDefect]);
    setShowYardToast('Defect tagged!');
    setTimeout(() => setShowYardToast(''), 2000);
  };

  // ═══════════════════════════════════════════════════════════════
  // ═══ CJ: REVENUE TYPE COLORS ═══
  // ═══════════════════════════════════════════════════════════════
  const revTypeColor = (t: RevenueEvent['type']) => {
    if (t === 'closed') return isLight ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    if (t === 'opportunity') return isLight ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    return isLight ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-blue-500/10 text-blue-400 border-blue-500/20';
  };
  const severityBadge = (s: DefectMarker['severity']) => {
    if (s === 'high') return isLight ? 'bg-red-100 text-red-700 border-red-200' : 'bg-red-500/10 text-red-400 border-red-500/20';
    if (s === 'medium') return isLight ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    return isLight ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-blue-500/10 text-blue-400 border-blue-500/20';
  };

  return (
    <div className={`p-4 lg:p-6 max-w-7xl mx-auto ${pageBg}`}>

      {/* ═══════════════════════════════════════════════════════════════
          ═══ CJ: TOP NAV BAR (Fleet / Yard-Walk / CRM) ═══
          ═══════════════════════════════════════════════════════════════ */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className={`text-xl sm:text-2xl font-bold ${headingColor}`}>YOUR GARAGE:</h1>
          <p className={`text-sm ${accentText} font-medium`}>Industrial CRM. Predictive Fleet Sovereignty.</p>
        </div>
        <div className="flex items-center gap-2">
          {/* View mode tabs */}
          <div className={`flex items-center gap-1 p-1 rounded-xl ${isLight ? 'bg-gray-100 border border-gray-200' : 'bg-white/5 border border-white/10'}`}>
            <button onClick={() => setView('fleet')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${view === 'fleet' ? tabActive : tabInactive}`}>
              <Gauge className="w-3.5 h-3.5" /> Fleet
            </button>
            <button onClick={() => setView('yard')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${view === 'yard' ? tabActive : tabInactive}`}>
              <Camera className="w-3.5 h-3.5" /> Yard-Walk
            </button>
            <button onClick={() => setView('crm')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${view === 'crm' ? tabActive : tabInactive}`}>
              <TrendingUp className="w-3.5 h-3.5" /> Revenue
            </button>
          </div>
          {view === 'fleet' && (
            <button onClick={() => setShowAddModal(true)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${btnPrimary}`}>
              <Plus className="w-4 h-4" /> Add Vehicle
            </button>
          )}
        </div>
      </div>

      {/* ═════ FLEET LIST VIEW ═════ */}
      {view === 'fleet' && (
        <div className="space-y-6">
          {/* Fleet Logic Dashboard */}
          <div className={`${cardBg} border ${cardBorder} rounded-2xl p-4`}>
            <div className="flex items-center gap-2 mb-3">
              <Gauge className={`w-4 h-4 ${accentText}`} />
              <span className={`text-xs font-semibold ${bodyColorLight} uppercase tracking-wider`}>Fleet Logic Dashboard</span>
              {/* ═══ CJ: Health HUD Toggle ═══ */}
              <button onClick={() => setShowHealthHud(!showHealthHud)} className={`ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${showHealthHud ? btnPrimary : btnSecondary}`}>
                <Activity className="w-3.5 h-3.5" /> {showHealthHud ? 'Hide Health HUD' : 'Fleet Health HUD'}
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <span className={headingColor}><strong>Customer:</strong> Tom's Diesel Repair</span>
              <span className={bodyColorLight}>|</span>
              <span className={headingColor}><strong>Fleet Size:</strong> {mockFleet.length} trucks</span>
              <span className={bodyColorLight}>|</span>
              <span className={headingColor}><strong>Open Requests:</strong> {mockFleet.reduce((a, t) => a + t.openRequests, 0)}</span>
              <span className={bodyColorLight}>|</span>
              <span className={`${isLight ? 'text-amber-600' : 'text-amber-400'}`}><strong>Pending Suggested Orders:</strong> {mockFleet.reduce((a, t) => a + t.suggestedOrders.filter(s => s.status === 'pending').length, 0)}</span>
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════════════
              ═══ CJ: FLEET HEALTH HUD OVERLAY ═══
              ═══════════════════════════════════════════════════════════════ */}
          {showHealthHud && (
            <div className={`${cardBg} border ${cardBorder} rounded-2xl p-5 space-y-4`}>
              <div className="flex items-center justify-between">
                <h3 className={`text-sm font-bold ${headingColor} flex items-center gap-2`}>
                  <Activity className={`w-4 h-4 ${accentText}`} />
                  Fleet Health Monitor
                </h3>
                <div className="flex items-center gap-3 text-xs">
                  <span className={bodyColorLight}>Avg Health: <strong className={healthColor(Math.round(mockFleet.reduce((a, t) => a + healthScore(t), 0) / mockFleet.length))}>{Math.round(mockFleet.reduce((a, t) => a + healthScore(t), 0) / mockFleet.length)}%</strong></span>
                  <span className={bodyColorLight}>Critical: <strong className={isLight ? 'text-red-600' : 'text-red-400'}>{mockFleet.filter(t => healthScore(t) < 50).length}</strong></span>
                  <span className={bodyColorLight}>Warning: <strong className={isLight ? 'text-amber-600' : 'text-amber-400'}>{mockFleet.filter(t => healthScore(t) >= 50 && healthScore(t) < 80).length}</strong></span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {mockFleet.map(truck => {
                  const h = healthScore(truck);
                  return (
                    <div key={truck.id} className={`rounded-xl border ${cardBorder} ${isLight ? 'bg-gray-50' : 'bg-white/[0.02]'} p-3`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs font-bold ${headingColor}`}>{truck.truckNumber}</span>
                        <span className={`text-lg font-bold font-mono ${healthColor(h)}`}>{h}</span>
                      </div>
                      <div className={`w-full h-2 ${isLight ? 'bg-gray-200' : 'bg-white/10'} rounded-full overflow-hidden mb-2`}>
                        <div className={`h-full rounded-full ${healthBarColor(h)}`} style={{ width: `${h}%` }} />
                      </div>
                      <div className="space-y-1">
                        {truck.tireCondition.front !== 'Good' && (
                          <div className={`flex items-center gap-1 text-[10px] ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
                            <AlertTriangle className="w-3 h-3" /> Front tire: {truck.tireCondition.front}
                          </div>
                        )}
                        {truck.tireCondition.rear !== 'Good' && (
                          <div className={`flex items-center gap-1 text-[10px] ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
                            <AlertTriangle className="w-3 h-3" /> Rear tire: {truck.tireCondition.rear}
                          </div>
                        )}
                        {truck.openRequests > 0 && (
                          <div className={`flex items-center gap-1 text-[10px] ${isLight ? 'text-red-700' : 'text-red-400'}`}>
                            <Wrench className="w-3 h-3" /> {truck.openRequests} open request{truck.openRequests > 1 ? 's' : ''}
                          </div>
                        )}
                        {truck.suggestedOrders.filter(s => s.status === 'pending').length > 0 && (
                          <div className={`flex items-center gap-1 text-[10px] ${isLight ? 'text-blue-700' : 'text-cyan-400'}`}>
                            <Bell className="w-3 h-3" /> {truck.suggestedOrders.filter(s => s.status === 'pending').length} suggested order{truck.suggestedOrders.filter(s => s.status === 'pending').length > 1 ? 's' : ''}
                          </div>
                        )}
                        {truck.tireCondition.front === 'Good' && truck.tireCondition.rear === 'Good' && truck.openRequests === 0 && (
                          <div className={`flex items-center gap-1 text-[10px] ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
                            <CheckCircle className="w-3 h-3" /> All systems nominal
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Search */}
          <div className={`flex items-center gap-2 border rounded-xl px-4 py-2.5 transition-colors ${inputBg}`}>
            <Search className={`w-4 h-4 ${bodyColorLight} flex-shrink-0`} />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by truck number, VIN, make, or model..."
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>

          {/* Vehicle Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredFleet.map(truck => {
              const pendingSuggested = truck.suggestedOrders.filter(s => s.status === 'pending').length;
              const h = healthScore(truck);
              return (
                <button
                  key={truck.id}
                  onClick={() => { setSelectedTruck(truck); setView('truck'); setActiveTab('parts-request'); }}
                  className={`text-left ${cardBg} border ${cardBorder} rounded-2xl overflow-hidden ${cardHoverBorder} hover:-translate-y-0.5 transition-all group relative`}
                >
                  {/* Truck Photo */}
                  <div className="h-40 overflow-hidden relative">
                    <img src={truck.photo} alt={truck.model} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className={`absolute inset-0 ${isLight ? 'bg-gradient-to-t from-gray-900/50 via-transparent to-transparent' : 'bg-gradient-to-t from-[#0F172A] via-transparent to-transparent'}`} />
                    {/* Status badge */}
                    <span className={`absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-medium border ${statusBadge(truck.status)}`}>{truck.status}</span>
                    {/* ═══ CJ: Health score badge ═══ */}
                    <span className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold border ${h >= 80 ? (isLight ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30') : h >= 50 ? (isLight ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-amber-500/15 text-amber-400 border-amber-500/30') : (isLight ? 'bg-red-100 text-red-700 border-red-200' : 'bg-red-500/15 text-red-400 border-red-500/30')}`}>
                      {h}%
                    </span>
                    {/* Open requests badge */}
                    {truck.openRequests > 0 && (
                      <span className={`absolute bottom-2 left-2 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white ${isLight ? 'bg-red-500' : 'bg-red-400'}`}>{truck.openRequests}</span>
                    )}
                    {/* Suggested orders badge */}
                    {pendingSuggested > 0 && (
                      <span className={`absolute bottom-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold border animate-pulse ${isLight ? 'bg-amber-100 text-amber-700 border-amber-300' : 'bg-amber-500/20 text-amber-400 border-amber-500/30'}`}>
                        <Bell className="w-3 h-3 inline mr-0.5" />{pendingSuggested} Suggested
                      </span>
                    )}
                  </div>
                  {/* Info */}
                  <div className="p-4">
                    <div className={`text-sm font-bold ${headingColor}`}>{truck.year} {truck.make} {truck.model}</div>
                    <div className={`text-xs ${bodyColor} mt-0.5 font-mono`}>#{truck.truckNumber}</div>
                    <div className={`text-[10px] ${bodyColorLight} mt-0.5`}>VIN: ****{truck.vin.slice(-6)}</div>
                    {/* Mileage */}
                    <div className="flex items-center gap-1.5 mt-2">
                      <Gauge className={`w-3 h-3 ${bodyColorLight}`} />
                      <span className={`text-xs ${bodyColor}`}>{truck.mileage.toLocaleString()} mi</span>
                    </div>
                    {/* Tire condition */}
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`text-[10px] ${bodyColorLight}`}>Tires:</span>
                      <span className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border ${tireLabel(truck.tireCondition.front, isLight)}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${tireColor(truck.tireCondition.front, isLight)}`} />F: {truck.tireCondition.front}
                      </span>
                      <span className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border ${tireLabel(truck.tireCondition.rear, isLight)}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${tireColor(truck.tireCondition.rear, isLight)}`} />R: {truck.tireCondition.rear}
                      </span>
                    </div>
                    {/* Last service / visited */}
                    <div className={`flex items-center justify-between mt-3 pt-2 border-t ${isLight ? 'border-gray-100' : 'border-white/5'}`}>
                      <span className={`text-[10px] ${bodyColorLight}`}>Service: {truck.lastService}</span>
                      {truck.lastVisited && <span className={`text-[10px] ${bodyColorLight}`}>Visited: {truck.lastVisited}</span>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════
          ═══ CJ: YARD-WALK MODE VIEW ═══
          ═══════════════════════════════════════════════════════════════ */}
      {view === 'yard' && (
        <div className="space-y-4">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className={`flex gap-1 p-0.5 rounded-xl border ${cardBorder} ${isLight ? 'bg-white' : 'bg-white/5'}`}>
                <button onClick={() => setYardMode('view')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${yardMode === 'view' ? 'bg-blue-600 text-white' : isLight ? 'text-gray-500' : 'text-gray-400'}`}>
                  <Eye className="w-3.5 h-3.5 inline mr-1" /> View Only
                </button>
                <button onClick={() => setYardMode('tag')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${yardMode === 'tag' ? 'bg-red-500 text-white' : isLight ? 'text-gray-500' : 'text-gray-400'}`}>
                  <Plus className="w-3.5 h-3.5 inline mr-1" /> Tag Defects
                </button>
              </div>
              <p className={`text-xs ${bodyColorLight}`}>
                {yardMode === 'tag' ? 'Click anywhere on the yard to tag a new defect' : 'Click a red marker to inspect'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs ${bodyColorLight}`}>{defects.length} defects tagged</span>
              <button onClick={() => setDefects(YARD_DEFECTS)} className={`text-xs px-3 py-1.5 rounded-lg border ${cardBorder} ${isLight ? 'hover:bg-gray-100' : 'hover:bg-white/5'}`}>
                Reset
              </button>
            </div>
          </div>

          {/* Simulated yard view */}
          <div
            ref={yardRef}
            onClick={handleYardClick}
            className={`relative rounded-2xl border-2 ${yardMode === 'tag' ? (isLight ? 'border-red-300 cursor-crosshair' : 'border-red-400/50 cursor-crosshair') : cardBorder} overflow-hidden ${isLight ? 'bg-gray-800' : 'bg-[#0D1425]'}`}
            style={{ height: '520px' }}
          >
            {/* Simulated truck yard background — grid + truck shapes */}
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(rgba(6,182,212,0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(6,182,212,0.05) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }} />

            {/* Truck silhouettes */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-30" preserveAspectRatio="none">
              <rect x="10" y="15" width="35" height="20" rx="2" fill={isLight ? '#374151' : '#1e293b'} />
              <rect x="50" y="10" width="40" height="25" rx="2" fill={isLight ? '#4b5563' : '#0f172a'} />
              <rect x="15" y="45" width="30" height="18" rx="2" fill={isLight ? '#4b5563' : '#1e293b'} />
              <rect x="55" y="50" width="35" height="22" rx="2" fill={isLight ? '#374151' : '#0f172a'} />
              <rect x="5" y="72" width="40" height="20" rx="2" fill={isLight ? '#374151' : '#1e293b'} />
              <rect x="52" y="70" width="42" height="24" rx="2" fill={isLight ? '#4b5563' : '#0f172a'} />
              <line x1="0" y1="92" x2="100" y2="92" stroke={isLight ? '#9ca3af' : '#334155'} strokeWidth="0.3" />
            </svg>

            {/* Floor labels */}
            <div className={`absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] ${bodyColorLight} uppercase tracking-widest font-bold`}>
              Yard Camera Feed — Simulated View
            </div>
            <div className={`absolute top-2 right-3 text-[10px] ${bodyColorLight} font-mono`}>CAM-04 | Bay 7-12</div>

            {/* Defect markers */}
            {defects.map(d => (
              <button
                key={d.id}
                onClick={(e) => { e.stopPropagation(); }}
                className="absolute group"
                style={{ left: `${d.x}%`, top: `${d.y}%`, transform: 'translate(-50%, -50%)' }}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center animate-pulse ${d.severity === 'high' ? 'bg-red-500' : d.severity === 'medium' ? 'bg-amber-500' : 'bg-blue-500'}`}>
                  <AlertTriangle className="w-3.5 h-3.5 text-white" />
                </div>
                {/* Tooltip */}
                <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2.5 rounded-xl border ${cardBorder} ${isLight ? 'bg-white shadow-lg' : 'bg-[#0B1121]'} opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10`}>
                  <p className="text-xs font-medium">{d.label}</p>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full border mt-1 inline-block ${severityBadge(d.severity)}`}>{d.severity}</span>
                  {d.truckId && <p className={`text-[10px] ${bodyColorLight} mt-0.5`}>Unit: {d.truckId}</p>}
                </div>
              </button>
            ))}

            {/* Toast */}
            {showYardToast && (
              <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl bg-emerald-500 text-black text-sm font-bold shadow-lg">
                {showYardToast}
              </div>
            )}
          </div>

          {/* Defect list */}
          <div className={`${cardBg} border ${cardBorder} rounded-2xl p-5`}>
            <h3 className={`text-sm font-bold ${headingColor} mb-3 flex items-center gap-2`}>
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Tagged Defects ({defects.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {defects.map(d => (
                <div key={d.id} className={`flex items-center gap-3 p-3 rounded-xl ${isLight ? 'bg-gray-50' : 'bg-white/[0.02]'} border ${cardBorder} group`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${d.severity === 'high' ? 'bg-red-500/10' : d.severity === 'medium' ? 'bg-amber-500/10' : 'bg-blue-500/10'}`}>
                    <AlertTriangle className={`w-4 h-4 ${d.severity === 'high' ? 'text-red-500' : d.severity === 'medium' ? 'text-amber-500' : 'text-blue-500'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-medium ${headingColor} truncate`}>{d.label}</p>
                    <p className={`text-[10px] ${bodyColorLight}`}>Pos: {d.x.toFixed(1)}%, {d.y.toFixed(1)}%</p>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${severityBadge(d.severity)}`}>{d.severity}</span>
                  {d.id > 100 && (
                    <button onClick={() => setDefects(prev => prev.filter(x => x.id !== d.id))} className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-3.5 h-3.5 text-red-400" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════
          ═══ CJ: CRM LIVE REVENUE FEED VIEW ═══
          ═══════════════════════════════════════════════════════════════ */}
      {view === 'crm' && (
        <div className="space-y-5">
          {/* Summary cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {[
              { label: 'Pipeline Value', value: `$${(REVENUE_FEED.filter(r => r.type === 'opportunity').reduce((a, r) => a + r.value, 0) + REVENUE_FEED.filter(r => r.type === 'closed').reduce((a, r) => a + r.value, 0)).toLocaleString()}`, icon: DollarSign, color: accentText },
              { label: 'Leads Today', value: REVENUE_FEED.filter(r => r.type === 'lead').length.toString(), icon: Zap, color: isLight ? 'text-blue-600' : 'text-blue-400' },
              { label: 'Closed Today', value: `$${REVENUE_FEED.filter(r => r.type === 'closed').reduce((a, r) => a + r.value, 0).toLocaleString()}`, icon: CheckCircle, color: isLight ? 'text-emerald-600' : 'text-emerald-400' },
              { label: 'Avg. Deal Size', value: `$${Math.round(REVENUE_FEED.filter(r => r.type === 'closed').reduce((a, r) => a + r.value, 0) / Math.max(1, REVENUE_FEED.filter(r => r.type === 'closed').length)).toLocaleString()}`, icon: TrendingUp, color: isLight ? 'text-amber-600' : 'text-amber-400' },
            ].map((s, i) => (
              <div key={i} className={`${cardBg} border ${cardBorder} rounded-2xl p-5 text-center`}>
                <s.icon className={`w-5 h-5 ${s.color} mx-auto mb-2`} />
                <p className={`text-2xl font-bold font-mono ${headingColor}`}>{s.value}</p>
                <p className={`text-[10px] ${bodyColorLight} uppercase tracking-wider font-bold mt-1`}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Revenue Feed */}
          <div className={`${cardBg} border ${cardBorder} rounded-2xl overflow-hidden`}>
            <div className={`px-5 py-4 border-b ${cardBorder} flex items-center justify-between`}>
              <h3 className={`text-sm font-bold ${headingColor} flex items-center gap-2`}>
                <Activity className={`w-4 h-4 ${accentText}`} />
                Live Revenue Discovery Feed
              </h3>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className={`text-xs ${bodyColorLight}`}>Live</span>
              </div>
            </div>

            <div className={`divide-y ${isLight ? 'divide-gray-100' : 'divide-white/5'}`}>
              {REVENUE_FEED.map(rev => (
                <div key={rev.id} className={`flex items-center gap-4 px-5 py-4 transition-colors ${isLight ? 'hover:bg-gray-50' : 'hover:bg-white/[0.02]'}`}>
                  {/* Type badge */}
                  <div className={`px-2.5 py-1 rounded-lg text-[10px] font-bold capitalize ${revTypeColor(rev.type)}`}>
                    {rev.type}
                  </div>

                  {/* Customer */}
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${headingColor} truncate`}>{rev.customer}</p>
                    <p className={`text-xs ${bodyColorLight}`}>{rev.company}</p>
                  </div>

                  {/* Source */}
                  <div className="hidden sm:block">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border ${isLight ? 'bg-gray-100 border-gray-200' : 'bg-white/5 border-white/10'}`}>
                      {rev.source}
                    </span>
                  </div>

                  {/* Value */}
                  <div className="text-right min-w-[80px]">
                    <p className={`text-sm font-bold font-mono ${headingColor}`}>{rev.value > 0 ? `$${rev.value.toLocaleString()}` : '-'}</p>
                    <p className={`text-[10px] ${bodyColorLight}`}>{rev.time}</p>
                  </div>

                  {/* Assignee */}
                  <div className="hidden md:flex items-center gap-2">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${rev.assignee === 'Unassigned' ? (isLight ? 'bg-gray-200 text-gray-500' : 'bg-white/5 text-gray-500') : (isLight ? 'bg-blue-100 text-blue-700' : 'bg-cyan-500/20 text-cyan-400')}`}>
                      {rev.assignee.charAt(0)}
                    </div>
                    <span className={`text-xs ${bodyColorLight}`}>{rev.assignee}</span>
                  </div>

                  {/* Action */}
                  <button className={`p-2 rounded-lg transition-colors ${isLight ? 'hover:bg-gray-100' : 'hover:bg-white/5'}`}>
                    <ChevronRight className={`w-4 h-4 ${bodyColorLight}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ═════ INDIVIDUAL TRUCK VIEW (UNCHANGED) ═════ */}
      {view === 'truck' && selectedTruck && (
        <div className="space-y-4">
          {/* Back + Header */}
          <div className="flex items-center gap-3">
            <button onClick={() => setView('fleet')} className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs transition-all ${btnSecondary}`}>
              <ChevronLeft className="w-3 h-3" /> Back to Fleet
            </button>
            <div className={`flex-1 text-sm ${bodyColorLight}`}>Fleet Logic Dashboard / <span className={headingColor}>{selectedTruck.truckNumber}</span></div>
          </div>

          {/* Truck Hero Card */}
          <div className={`${cardBg} border ${cardBorder} rounded-2xl overflow-hidden`}>
            <div className="relative h-56 sm:h-64">
              <img src={selectedTruck.photo} alt={selectedTruck.model} className="w-full h-full object-cover" />
              <div className={`absolute inset-0 ${isLight ? 'bg-gradient-to-t from-gray-900/80 via-gray-900/30 to-transparent' : 'bg-gradient-to-t from-[#0A0F1C] via-[#0A0F1C]/40 to-transparent'}`} />
              {/* Overlay buttons */}
              <div className="absolute top-3 right-3 flex gap-2">
                <button onClick={() => setShowPhotoModal(true)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium backdrop-blur ${isLight ? 'bg-white/90 text-gray-800 hover:bg-white' : 'bg-white/20 text-white hover:bg-white/30'} transition-all`}>
                  <Camera className="w-3 h-3" /> Request Photo / Serial
                </button>
                <button onClick={() => setShowOdometerModal(true)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium backdrop-blur ${isLight ? 'bg-white/90 text-gray-800 hover:bg-white' : 'bg-white/20 text-white hover:bg-white/30'} transition-all`}>
                  <Gauge className="w-3 h-3" /> Update Odometer
                </button>
              </div>
              {/* Bottom info */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-2xl font-bold text-white">{selectedTruck.year} {selectedTruck.make} {selectedTruck.model}</div>
                    <div className="text-sm text-gray-300 mt-0.5">{selectedTruck.engine} — {selectedTruck.color}</div>
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Hash className="w-3 h-3" />{selectedTruck.truckNumber}</span>
                      <span>VIN: ****{selectedTruck.vin.slice(-6)}</span>
                      <span className="flex items-center gap-1"><Gauge className="w-3 h-3" />{selectedTruck.mileage.toLocaleString()} mi</span>
                    </div>
                  </div>
                  {/* Tire indicators */}
                  <div className="flex gap-2">
                    <div className={`px-2 py-1 rounded-lg border backdrop-blur ${tireLabel(selectedTruck.tireCondition.front, isLight)}`}>
                      <span className="text-[10px]">Front: {selectedTruck.tireCondition.front}</span>
                    </div>
                    <div className={`px-2 py-1 rounded-lg border backdrop-blur ${tireLabel(selectedTruck.tireCondition.rear, isLight)}`}>
                      <span className="text-[10px]">Rear: {selectedTruck.tireCondition.rear}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Tabs */}
            <div className="flex gap-2 p-4 border-b border-gray-200/20 overflow-x-auto">
              {[
                { id: 'parts-request' as TruckTab, label: 'Parts Request', icon: Wrench },
                { id: 'suggested' as TruckTab, label: 'Suggested Orders', icon: Bell },
                { id: 'history' as TruckTab, label: 'Order History', icon: ClipboardList },
                { id: 'notes' as TruckTab, label: 'Service Notes', icon: FileText },
              ].map(tab => {
                const Icon = tab.icon;
                const count = tab.id === 'suggested' ? selectedTruck.suggestedOrders.filter(s => s.status === 'pending').length : tab.id === 'parts-request' ? selectedTruck.openRequests : 0;
                return (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all border whitespace-nowrap ${activeTab === tab.id ? tabActive : tabInactive}`}>
                    <Icon className="w-3.5 h-3.5" /> {tab.label}
                    {count > 0 && <span className={`ml-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${isLight ? 'bg-red-500 text-white' : 'bg-red-400 text-white'}`}>{count}</span>}
                  </button>
                );
              })}
            </div>

            {/* ─── TAB 1: PARTS REQUEST ─── */}
            {activeTab === 'parts-request' && (
              <div className="p-4 space-y-4">
                {!selectedZone ? (
                  <>
                    <p className={`text-sm ${bodyColor} mb-3`}>Tap an area on the truck skeleton to find parts for that system.</p>
                    {/* 3D Truck Hologram Skeleton */}
                    <div className={`relative w-full aspect-[16/9] rounded-xl border ${isLight ? 'border-gray-200' : 'border-white/10'} overflow-hidden`}>
                      <img
                        src="/truck-3d-hologram.png"
                        alt="3D Truck Component Map"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      {/* Zone buttons overlaid */}
                      {skeletonZones.map(zone => {
                        const Icon = zone.icon;
                        return (
                          <button
                            key={zone.id}
                            onClick={() => setSelectedZone(zone.id)}
                            className={`absolute rounded-lg border transition-all flex flex-col items-center justify-center gap-0.5 ${
                              isLight ? 'bg-white/80 border-gray-200 hover:bg-blue-50 hover:border-blue-300' : 'bg-white/10 border-white/10 hover:bg-cyan-500/20 hover:border-cyan-500/40'
                            } backdrop-blur`}
                            style={{ left: `${zone.x}%`, top: `${zone.y}%`, width: `${zone.w}%`, height: `${zone.h}%` }}
                          >
                            <Icon className={`w-3 h-3 ${isLight ? 'text-gray-600' : 'text-gray-300'}`} />
                            <span className={`text-[8px] ${isLight ? 'text-gray-700' : 'text-gray-200'} font-medium leading-none`}>{zone.name}</span>
                          </button>
                        );
                      })}
                    </div>
                    {/* Parts searched / sold summary */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className={`${isLight ? 'bg-blue-50 border-blue-200' : 'bg-blue-500/10 border-blue-500/20'} border rounded-xl p-3`}>
                        <div className={`text-xs font-semibold ${isLight ? 'text-blue-700' : 'text-blue-400'} mb-1`}>Parts Searched for This Truck</div>
                        <div className={`text-2xl font-bold ${headingColor}`}>{selectedTruck.openRequests}</div>
                        <div className={`text-[10px] ${bodyColorLight}`}>Open requests pending</div>
                      </div>
                      <div className={`${isLight ? 'bg-emerald-50 border-emerald-200' : 'bg-emerald-500/10 border-emerald-500/20'} border rounded-xl p-3`}>
                        <div className={`text-xs font-semibold ${isLight ? 'text-emerald-700' : 'text-emerald-400'} mb-1`}>Parts Sold for This Customer</div>
                        <div className={`text-2xl font-bold ${headingColor}`}>{selectedTruck.orderHistory.length}</div>
                        <div className={`text-[10px] ${bodyColorLight}`}>Orders in history</div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Zone selected — show parts */}
                    <div className="flex items-center justify-between">
                      <button onClick={() => { setSelectedZone(null); setZoneSearch(''); }} className={`flex items-center gap-1 text-xs ${accentText} hover:underline`}>
                        <ChevronLeft className="w-3 h-3" /> Back to Skeleton
                      </button>
                      <span className={`text-sm font-semibold ${headingColor}`}>{skeletonZones.find(z => z.id === selectedZone)?.name} Parts</span>
                    </div>
                    <div className={`flex items-center gap-2 border rounded-xl px-3 py-2 transition-colors ${inputBg}`}>
                      <Search className={`w-4 h-4 ${bodyColorLight}`} />
                      <input value={zoneSearch} onChange={e => setZoneSearch(e.target.value)} placeholder="Search parts..." className="bg-transparent outline-none text-sm w-full" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(zoneSearch ? filteredZoneParts : zoneParts.slice(0, 8)).map(part => (
                        <div key={part.id} className={`${cardBg} border ${cardBorder} rounded-xl p-3 flex items-center gap-3`}>
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isLight ? 'bg-blue-50' : 'bg-cyan-500/10'}`}>
                            <Wrench className={`w-4 h-4 ${accentText}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className={`text-xs font-medium ${headingColor} truncate`}>{part.name}</div>
                            <div className={`text-[10px] ${bodyColorLight} font-mono`}>{part.partNumber}</div>
                            <div className={`text-xs ${accentText} mt-0.5`}>${part.price.toFixed(2)}</div>
                          </div>
                          <button
                            onClick={() => { addToCart({ ...part, id: part.id, stockQuantity: part.stockQuantity || part.inStock ? 10 : 0, weight: part.weight || '', warranty: part.warranty || '', verified: true }, 1, selectedTruck.id); showToast(`${part.name} added to build sheet`, 'success'); }}
                            className={`px-2 py-1 rounded-lg text-[10px] transition-all ${isLight ? 'bg-blue-50 text-blue-700 hover:bg-blue-100' : 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30'}`}
                          >
                            Add
                          </button>
                        </div>
                      ))}
                      {filteredZoneParts.length === 0 && zoneSearch && (
                        <div className={`col-span-2 text-center py-8 ${bodyColorLight} text-sm`}>No parts found for "{zoneSearch}"</div>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* ─── TAB 2: SUGGESTED ORDERS ─── */}
            {activeTab === 'suggested' && (
              <div className="p-4 space-y-3">
                {selectedTruck.suggestedOrders.length === 0 ? (
                  <div className="text-center py-12">
                    <Bell className={`w-10 h-10 ${bodyColorLight} mx-auto mb-3`} />
                    <p className={`text-sm ${bodyColor}`}>No suggested orders yet.</p>
                    <p className={`text-xs ${bodyColorLight} mt-1`}>When your outside sales rep visits, they will submit suggested parts here.</p>
                  </div>
                ) : (
                  selectedTruck.suggestedOrders.map(order => (
                    <div key={order.id} className={`${cardBg} border ${cardBorder} rounded-xl p-4`}>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className={`text-sm font-semibold ${headingColor}`}>Suggested Order from {order.repName}</div>
                          <div className={`text-xs ${bodyColorLight}`}>{order.date} — {order.parts.length} parts identified</div>
                        </div>
                        <span className={`text-[10px] px-2 py-0.5 rounded border ${order.status === 'pending' ? (isLight ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-amber-500/15 text-amber-400 border-amber-500/30') : (isLight ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30')}`}>
                          {order.status === 'pending' ? 'Awaiting Approval' : order.status}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {order.parts.map((p, i) => (
                          <div key={i} className={`flex items-center gap-3 ${isLight ? 'bg-gray-50' : 'bg-white/5'} rounded-lg p-2.5`}>
                            <div className={`w-8 h-8 rounded flex items-center justify-center ${isLight ? 'bg-amber-100' : 'bg-amber-500/15'}`}>
                              <Camera className={`w-4 h-4 ${isLight ? 'text-amber-600' : 'text-amber-400'}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className={`text-xs font-medium ${headingColor}`}>{p.name}</div>
                              <div className={`text-[10px] ${bodyColorLight} font-mono`}>{p.partNumber}</div>
                              <div className={`text-[10px] ${isLight ? 'text-amber-600' : 'text-amber-400'}`}>{p.reason}</div>
                            </div>
                            <div className={`text-sm font-bold ${accentText} flex-shrink-0`}>${p.price.toFixed(2)}</div>
                          </div>
                        ))}
                      </div>
                      {order.status === 'pending' && (
                        <div className="flex gap-2 mt-3">
                          <button onClick={() => showToast('Suggested order approved! Sent to inside sales.', 'success')} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${btnPrimary}`}>
                            Approve All
                          </button>
                          <button onClick={() => showToast('Suggested order declined.', 'info')} className={`px-4 py-2 rounded-xl text-xs transition-all ${btnSecondary}`}>
                            Decline
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {/* ─── TAB 3: ORDER HISTORY ─── */}
            {activeTab === 'history' && (
              <div className="p-4">
                {selectedTruck.orderHistory.length === 0 ? (
                  <div className="text-center py-12">
                    <ClipboardList className={`w-10 h-10 ${bodyColorLight} mx-auto mb-3`} />
                    <p className={`text-sm ${bodyColor}`}>No order history yet.</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {selectedTruck.orderHistory.map(item => (
                      <div key={item.id} className={`flex items-center gap-3 ${cardBg} border ${cardBorder} rounded-xl p-3`}>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.status === 'Delivered' ? (isLight ? 'bg-emerald-100' : 'bg-emerald-500/15') : (isLight ? 'bg-blue-100' : 'bg-blue-500/15')}`}>
                          {item.status === 'Delivered' ? <CheckCircle className={`w-4 h-4 ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} /> : <Clock className={`w-4 h-4 ${isLight ? 'text-blue-600' : 'text-blue-400'}`} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className={`text-xs font-medium ${headingColor}`}>{item.partName}</div>
                          <div className={`text-[10px] ${bodyColorLight} font-mono`}>{item.partNumber} — {item.vendor}</div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className={`text-sm font-bold ${headingColor}`}>${item.price.toFixed(2)}</div>
                          <div className={`text-[10px] ${bodyColorLight}`}>{item.dateOrdered}</div>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded border ${item.status === 'Delivered' ? (isLight ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30') : (isLight ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-blue-500/15 text-blue-400 border-blue-500/20')}`}>{item.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ─── TAB 4: SERVICE NOTES ─── */}
            {activeTab === 'notes' && (
              <div className="p-4 space-y-3">
                {selectedTruck.serviceNotes.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className={`w-10 h-10 ${bodyColorLight} mx-auto mb-3`} />
                    <p className={`text-sm ${bodyColor}`}>No service notes yet.</p>
                  </div>
                ) : (
                  selectedTruck.serviceNotes.map(note => (
                    <div key={note.id} className={`${cardBg} border ${cardBorder} rounded-xl p-4`}>
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white ${isLight ? 'bg-blue-600' : 'bg-cyan-500'}`}>
                          {note.author.charAt(0)}
                        </div>
                        <div>
                          <div className={`text-xs font-medium ${headingColor}`}>{note.author} <span className={`font-normal ${bodyColorLight}`}>({note.role})</span></div>
                          <div className={`text-[10px] ${bodyColorLight}`}>{note.date}</div>
                        </div>
                      </div>
                      <p className={`text-sm ${bodyColor} leading-relaxed`}>{note.text}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ═════ ADD VEHICLE MODAL (UNCHANGED) ═════ */}
      {showAddModal && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center px-4 ${isLight ? 'bg-black/40' : 'bg-black/60'} backdrop-blur-sm`} onClick={() => setShowAddModal(false)}>
          <div className={`${isLight ? 'bg-white border-gray-200' : 'bg-[#0F172A] border-white/10'} border rounded-2xl max-w-md w-full shadow-2xl max-h-[90vh] overflow-y-auto`} onClick={e => e.stopPropagation()}>
            <div className={`flex items-center justify-between p-4 border-b ${isLight ? 'border-gray-100' : 'border-white/5'}`}>
              <h3 className={`text-lg font-bold ${headingColor}`}>Add Vehicle to Garage</h3>
              <button onClick={() => setShowAddModal(false)} className={`p-1.5 rounded-lg ${isLight ? 'hover:bg-gray-100 text-gray-500' : 'hover:bg-white/5 text-gray-400'}`}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 space-y-3">
              {/* VIN Input */}
              <div>
                <label className={`text-xs font-medium ${bodyColorLight} uppercase mb-1 block`}>VIN Number</label>
                <div className="flex gap-2">
                  <input value={vinInput} onChange={e => setVinInput(e.target.value)} placeholder="Enter 17-character VIN" maxLength={17} className={`flex-1 border rounded-xl px-4 py-3 outline-none text-sm ${inputBg}`} />
                  <button onClick={handleVinDecode} disabled={isDecoding} className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${btnPrimary} disabled:opacity-50`}>
                    {isDecoding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              {/* Decoded result */}
              {decodedVin && (
                <div className={`${isLight ? 'bg-blue-50 border-blue-200' : 'bg-cyan-500/10 border-cyan-500/20'} border rounded-xl p-3 space-y-1`}>
                  <div className={`text-xs ${isLight ? 'text-blue-700' : 'text-cyan-400'} font-medium`}>VIN Decoded Successfully</div>
                  <div className={`text-xs ${bodyColor}`}>Year: <span className={headingColor}>{decodedVin.year}</span></div>
                  <div className={`text-xs ${bodyColor}`}>Make: <span className={headingColor}>{decodedVin.make}</span></div>
                </div>
              )}
              {/* Manual fields */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`text-xs font-medium ${bodyColorLight} uppercase mb-1 block`}>Truck Number</label>
                  <input placeholder="e.g. JTS-416" className={`w-full border rounded-xl px-3 py-2.5 outline-none text-sm ${inputBg}`} />
                </div>
                <div>
                  <label className={`text-xs font-medium ${bodyColorLight} uppercase mb-1 block`}>Year</label>
                  <input placeholder="2024" className={`w-full border rounded-xl px-3 py-2.5 outline-none text-sm ${inputBg}`} />
                </div>
                <div>
                  <label className={`text-xs font-medium ${bodyColorLight} uppercase mb-1 block`}>Make</label>
                  <input placeholder="e.g. Peterbilt" className={`w-full border rounded-xl px-3 py-2.5 outline-none text-sm ${inputBg}`} />
                </div>
                <div>
                  <label className={`text-xs font-medium ${bodyColorLight} uppercase mb-1 block`}>Model</label>
                  <input placeholder="e.g. 579" className={`w-full border rounded-xl px-3 py-2.5 outline-none text-sm ${inputBg}`} />
                </div>
              </div>
              <div>
                <label className={`text-xs font-medium ${bodyColorLight} uppercase mb-1 block`}>Current Mileage</label>
                <input type="number" placeholder="e.g. 125000" className={`w-full border rounded-xl px-4 py-3 outline-none text-sm ${inputBg}`} />
              </div>
              {/* Photo upload */}
              <div className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center gap-2 cursor-pointer transition-all ${isLight ? 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50' : 'border-white/20 hover:border-cyan-500/30 hover:bg-cyan-500/5'}`}>
                <Camera className={`w-6 h-6 ${bodyColorLight}`} />
                <span className={`text-sm ${bodyColor}`}>Upload truck photo</span>
                <span className={`text-xs ${bodyColorLight}`}>Camera or gallery</span>
              </div>
            </div>
            <div className={`p-4 border-t ${isLight ? 'border-gray-100' : 'border-white/5'} flex gap-3`}>
              <button onClick={() => { setShowAddModal(false); showToast('Vehicle added to garage!', 'success'); }} className={`flex-1 font-semibold py-2.5 rounded-xl transition-all ${btnPrimary}`}>
                Add to Fleet
              </button>
              <button onClick={() => setShowAddModal(false)} className={`flex-1 py-2.5 rounded-xl transition-all ${btnSecondary}`}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ═════ UPDATE ODOMETER MODAL (UNCHANGED) ═════ */}
      {showOdometerModal && selectedTruck && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center px-4 ${isLight ? 'bg-black/40' : 'bg-black/60'} backdrop-blur-sm`} onClick={() => setShowOdometerModal(false)}>
          <div className={`${isLight ? 'bg-white border-gray-200' : 'bg-[#0F172A] border-white/10'} border rounded-2xl max-w-sm w-full shadow-2xl p-6`} onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-bold ${headingColor}`}>Update Odometer</h3>
              <button onClick={() => setShowOdometerModal(false)} className={`p-1.5 rounded-lg ${isLight ? 'hover:bg-gray-100 text-gray-500' : 'hover:bg-white/5 text-gray-400'}`}><X className="w-5 h-5" /></button>
            </div>
            <div className={`${isLight ? 'bg-gray-50' : 'bg-white/5'} rounded-xl p-3 mb-4`}>
              <div className={`text-xs ${bodyColorLight}`}>Current Reading</div>
              <div className={`text-xl font-bold ${headingColor} font-mono`}>{selectedTruck.mileage.toLocaleString()} mi</div>
            </div>
            <label className={`text-xs font-medium ${bodyColorLight} uppercase mb-1 block`}>New Reading</label>
            <input
              type="number"
              value={odometerValue}
              onChange={e => setOdometerValue(e.target.value)}
              placeholder="Enter new mileage"
              className={`w-full border rounded-xl px-4 py-3 outline-none text-lg font-mono ${inputBg}`}
              autoFocus
            />
            <div className="flex gap-3 mt-4">
              <button onClick={() => { setShowOdometerModal(false); showToast(`Odometer updated to ${parseInt(odometerValue).toLocaleString()} mi`, 'success'); setOdometerValue(''); }} className={`flex-1 font-semibold py-2.5 rounded-xl transition-all ${btnPrimary}`}>
                Save
              </button>
              <button onClick={() => setShowOdometerModal(false)} className={`flex-1 py-2.5 rounded-xl transition-all ${btnSecondary}`}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ═════ REQUEST PHOTO / SERIAL MODAL (UNCHANGED) ═════ */}
      {showPhotoModal && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center px-4 ${isLight ? 'bg-black/40' : 'bg-black/60'} backdrop-blur-sm`} onClick={() => setShowPhotoModal(false)}>
          <div className={`${isLight ? 'bg-white border-gray-200' : 'bg-[#0F172A] border-white/10'} border rounded-2xl max-w-sm w-full shadow-2xl p-6`} onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-bold ${headingColor}`}>Request Verification</h3>
              <button onClick={() => setShowPhotoModal(false)} className={`p-1.5 rounded-lg ${isLight ? 'hover:bg-gray-100 text-gray-500' : 'hover:bg-white/5 text-gray-400'}`}><X className="w-5 h-5" /></button>
            </div>
            <p className={`text-sm ${bodyColor} mb-4`}>Request updated photos and serial numbers from the fleet manager or outside sales rep.</p>
            <div className="space-y-2 mb-4">
              {['Engine Serial Photo', 'Transmission Serial Photo', 'VIN Plate Photo', 'Full Truck Photo', 'Tire Condition Photos'].map(item => (
                <label key={item} className={`flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer ${isLight ? 'bg-gray-50 border-gray-100 hover:border-gray-300' : 'bg-white/5 border-white/5 hover:border-white/20'} transition-all`}>
                  <input type="checkbox" className="w-4 h-4 rounded accent-blue-600" defaultChecked />
                  <span className={`text-sm ${headingColor}`}>{item}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => { setShowPhotoModal(false); showToast('Verification request sent!', 'success'); }} className={`flex-1 font-semibold py-2.5 rounded-xl transition-all ${btnPrimary}`}>
                Send Request
              </button>
              <button onClick={() => setShowPhotoModal(false)} className={`flex-1 py-2.5 rounded-xl transition-all ${btnSecondary}`}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
