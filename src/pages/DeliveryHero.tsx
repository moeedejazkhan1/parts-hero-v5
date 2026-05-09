import { useState, useEffect, useCallback } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import {
  MapPin, Truck, Filter, Package, Bell, CheckCircle2,
  Send,  CircleCheck, Circle, ChevronRight, Navigation,
  RotateCcw, Route, CircleDot, X
} from 'lucide-react';

/* ═══════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════ */
interface DeliveryOrder {
  id: string;
  invoice: string;
  customer: string;
  customerType: string;
  address: string;
  status: 'REQUESTED' | 'APPROVED' | 'STAGED' | 'EN ROUTE' | 'DELIVERED' | 'CORE RETURN';
  requestedAt: string;
  approvedAt?: string;
  stagedAt?: string;
  enRouteAt?: string;
  deliveredAt?: string;
  eta?: string;
  parts: { name: string; qty: number }[];
  rep: { name: string; initials: string; avatar: string };
  driver?: { name: string; initials: string; avatar: string; color: string };
  coords: { lat: number; lng: number };
  progress: number; /* 0-100% along route */
}

/* ═══════════════════════════════════════════
   REAL PHOENIX AREA DATA
   ═══════════════════════════════════════════ */
const DEPOT = { name: 'OrKa RWC Phoenix', lat: 33.4734, lng: -112.2280 };

const MAP_BOUNDS = {
  north: 33.55, south: 33.38, west: -112.32, east: -112.05
};

const orders: DeliveryOrder[] = [
  {
    id: 'd1', invoice: '7240', customer: "Bob's Mobile Repair", customerType: 'Mobile Fleet',
    address: '4821 W Indian School Rd, Phoenix, AZ',
    status: 'EN ROUTE', requestedAt: '10:02 AM', approvedAt: '10:04 AM', stagedAt: '10:11 AM', enRouteAt: '10:15 AM',
    eta: '12 min', parts: [{ name: 'Oil Filter LF14000NN', qty: 2 }, { name: 'Serpentine Belt', qty: 1 }],
    rep: { name: 'Jordan P.', initials: 'JP', avatar: '/cj-avatar.png' },
    driver: { name: 'Mike R.', initials: 'MR', avatar: '/driver-1.jpg', color: '#06b6d4' },
    coords: { lat: 33.4942, lng: -112.1910 }, progress: 68,
  },
  {
    id: 'd2', invoice: '7241', customer: 'Apex Fleet Services', customerType: 'Fleet Shop',
    address: '7532 N 27th Ave, Phoenix, AZ',
    status: 'EN ROUTE', requestedAt: '10:08 AM', approvedAt: '10:10 AM', stagedAt: '10:18 AM', enRouteAt: '10:22 AM',
    eta: '24 min', parts: [{ name: 'Air Filter Set', qty: 4 }, { name: 'Head Gasket', qty: 1 }],
    rep: { name: 'Jordan P.', initials: 'JP', avatar: '/cj-avatar.png' },
    driver: { name: 'Carlos L.', initials: 'CL', avatar: '/driver-2.jpg', color: '#8b5cf6' },
    coords: { lat: 33.5450, lng: -112.1600 }, progress: 42,
  },
  {
    id: 'd5', invoice: '7242', customer: 'Desert Diesel Repair', customerType: 'Repair Shop',
    address: '3102 E Van Buren St, Phoenix, AZ',
    status: 'EN ROUTE', requestedAt: '10:15 AM', approvedAt: '10:17 AM', stagedAt: '10:25 AM', enRouteAt: '10:30 AM',
    eta: '6 min', parts: [{ name: 'Brake Shoe Kit', qty: 1 }, { name: 'Wheel Seal', qty: 4 }],
    rep: { name: 'Sarah M.', initials: 'SM', avatar: '/cj-avatar.png' },
    driver: { name: 'James T.', initials: 'JT', avatar: '/driver-3.jpg', color: '#10b981' },
    coords: { lat: 33.4510, lng: -112.0700 }, progress: 85,
  },
  {
    id: 'd3', invoice: '7238', customer: 'Southwest Trucking', customerType: 'Owner Operator',
    address: '9201 W Camelback Rd, Phoenix, AZ',
    status: 'STAGED', requestedAt: '09:45 AM', approvedAt: '09:48 AM', stagedAt: '09:55 AM',
    parts: [{ name: 'Air Dryer Cartridge', qty: 2 }],
    rep: { name: 'Jordan P.', initials: 'JP', avatar: '/cj-avatar.png' },
    coords: { lat: 33.5090, lng: -112.2600 }, progress: 0,
  },
  {
    id: 'd7', invoice: '7243', customer: 'Valley Truck Service', customerType: 'Shop',
    address: '15600 N 7th St, Phoenix, AZ',
    status: 'APPROVED', requestedAt: '10:20 AM', approvedAt: '10:22 AM',
    parts: [{ name: 'Clutch Kit 15.5"', qty: 1 }],
    rep: { name: 'Jordan P.', initials: 'JP', avatar: '/cj-avatar.png' },
    coords: { lat: 33.6260, lng: -112.0650 }, progress: 0,
  },
  {
    id: 'd4', invoice: '7239', customer: "Bob's Mobile Repair — Core", customerType: 'Core Return',
    address: '4821 W Indian School Rd, Phoenix, AZ',
    status: 'CORE RETURN', requestedAt: '09:30 AM', approvedAt: '09:32 AM', stagedAt: '09:40 AM', enRouteAt: '09:45 AM', deliveredAt: '10:05 AM',
    parts: [{ name: 'Core: Filter B (used)', qty: 2 }],
    rep: { name: 'Jordan P.', initials: 'JP', avatar: '/cj-avatar.png' },
    coords: { lat: 33.4942, lng: -112.1910 }, progress: 100,
  },
  {
    id: 'd6', invoice: '7236', customer: 'Iron Horse Transport', customerType: 'Fleet',
    address: '450 S 99th Ave, Tolleson, AZ',
    status: 'DELIVERED', requestedAt: '08:30 AM', approvedAt: '08:32 AM', stagedAt: '08:40 AM', enRouteAt: '08:45 AM', deliveredAt: '09:15 AM',
    parts: [{ name: 'Oil Filter (Case of 12)', qty: 1 }],
    rep: { name: 'Jordan P.', initials: 'JP', avatar: '/cj-avatar.png' },
    coords: { lat: 33.4480, lng: -112.2750 }, progress: 100,
  },
  {
    id: 'd8', invoice: '7244', customer: 'Thunder Road Logistics', customerType: 'Fleet',
    address: '1890 S 51st Ave, Phoenix, AZ',
    status: 'REQUESTED', requestedAt: '10:28 AM',
    parts: [{ name: 'Tie Rod End', qty: 2 }, { name: 'Drag Link', qty: 1 }],
    rep: { name: 'Jordan P.', initials: 'JP', avatar: '/cj-avatar.png' },
    coords: { lat: 33.4320, lng: -112.1700 }, progress: 0,
  },
];

const STATUS_META: Record<string, { label: string; color: string; bg: string; border: string; icon: typeof Circle }> = {
  REQUESTED:   { label: 'Requested',   color: 'text-gray-400',      bg: 'bg-gray-500/10',      border: 'border-gray-500/20',      icon: Circle },
  APPROVED:    { label: 'Approved',    color: 'text-blue-400',      bg: 'bg-blue-500/10',      border: 'border-blue-500/20',      icon: CircleCheck },
  STAGED:      { label: 'Staged',      color: 'text-amber-400',     bg: 'bg-amber-500/10',     border: 'border-amber-500/20',     icon: Package },
  'EN ROUTE':  { label: 'En Route',    color: 'text-cyan-400',      bg: 'bg-cyan-500/10',      border: 'border-cyan-500/20',      icon: Truck },
  DELIVERED:   { label: 'Delivered',   color: 'text-emerald-400',   bg: 'bg-emerald-500/10',   border: 'border-emerald-500/20',   icon: CheckCircle2 },
  'CORE RETURN':{ label: 'Core Return',color: 'text-violet-400',    bg: 'bg-violet-500/10',    border: 'border-violet-500/20',    icon: RotateCcw },
};

/* ═══════════════════════════════════════════
   MAP PROJECTION
   ═══════════════════════════════════════════ */
function projectToMap(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng - MAP_BOUNDS.west) / (MAP_BOUNDS.east - MAP_BOUNDS.west)) * 100;
  const y = 100 - ((lat - MAP_BOUNDS.south) / (MAP_BOUNDS.north - MAP_BOUNDS.south)) * 100;
  return { x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) };
}

function interpolateRoute(progress: number, depot: { lat: number; lng: number }, dest: { lat: number; lng: number }) {
  return {
    lat: depot.lat + (dest.lat - depot.lat) * (progress / 100),
    lng: depot.lng + (dest.lng - depot.lng) * (progress / 100),
  };
}

/* ═══════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════ */
export default function DeliveryHero() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [filter, setFilter] = useState<string>('ALL');
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [liveOrders, setLiveOrders] = useState(orders);
  const [showDetailPanel, setShowDetailPanel] = useState(false);

  /* Clock */
  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  /* Animate trucks forward along their routes */
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveOrders(prev => prev.map(o => {
        if (o.status === 'EN ROUTE') {
          const newProgress = Math.min(100, o.progress + 0.3);
          return { ...o, progress: newProgress, eta: newProgress > 90 ? '2 min' : newProgress > 70 ? '8 min' : newProgress > 50 ? '15 min' : '22 min' };
        }
        return o;
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredOrders = filter === 'ALL' ? liveOrders :
    filter === 'MY DELIVERIES' ? liveOrders.filter(o => o.rep.name === 'Jordan P.') :
    liveOrders.filter(o => o.status === filter);

  const selectedOrderData = liveOrders.find(o => o.id === selectedOrder);

  const stats = {
    enRoute: liveOrders.filter(o => o.status === 'EN ROUTE').length,
    delivered: liveOrders.filter(o => o.status === 'DELIVERED').length,
    pending: liveOrders.filter(o => ['REQUESTED', 'APPROVED', 'STAGED'].includes(o.status)).length,
    coreReturn: liveOrders.filter(o => o.status === 'CORE RETURN').length,
  };

  const handleOrderClick = useCallback((id: string) => {
    setSelectedOrder(prev => prev === id ? null : id);
    setShowDetailPanel(true);
  }, []);

  return (
    <div className={`h-screen flex flex-col overflow-hidden ${isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0A0F1C] text-white'}`}>

      {/* ═══ HEADER ═══ */}
      <header className={`shrink-0 flex items-center justify-between px-5 py-3 border-b backdrop-blur-md z-50 ${isLight ? 'bg-white/90 border-gray-200' : 'bg-[#0A0F1C]/90 border-white/10'}`}>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Truck className="w-5 h-5 text-black" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">Delivery Hero</h1>
            <p className="text-[11px] text-gray-500">Master Dispatch Board — RWC Phoenix · {currentTime.toLocaleTimeString()}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {/* Stats pills */}
          <div className="flex gap-2">
            {[
              { label: 'En Route', value: stats.enRoute, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' },
              { label: 'Delivered', value: stats.delivered, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
              { label: 'Pending', value: stats.pending, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
            ].map((s, i) => (
              <div key={i} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${s.bg} border ${s.border}`}>
                <span className={`text-lg font-bold font-mono ${s.color}`}>{s.value}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider">{s.label}</span>
              </div>
            ))}
          </div>
          <button className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2">
            <Send className="w-4 h-4" /> Dispatch
          </button>
          <button className={`relative p-2 rounded-xl transition-all ${isLight ? 'bg-gray-100 border-gray-200 hover:bg-gray-200' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
            <Bell className={`w-5 h-5 ${isLight ? 'text-gray-500' : 'text-gray-400'}`} />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-[9px] font-bold flex items-center justify-center">2</span>
          </button>
        </div>
      </header>

      {/* ═══ MAIN BODY ═══ */}
      <div className="flex-1 flex overflow-hidden">

        {/* LEFT: Map Area */}
        <div className="flex-1 relative">
          {/* Satellite Map Background */}
          <div className="absolute inset-0">
            <img src="/phoenix-map.jpg" alt="Phoenix Satellite" className="w-full h-full object-cover" />
            <div className={`absolute inset-0 ${isLight ? 'bg-white/10' : 'bg-[#0A0F1C]/20'}`} />
          </div>

          {/* Route Lines SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
            {liveOrders.filter(o => o.status === 'EN ROUTE' || o.status === 'DELIVERED' || o.status === 'CORE RETURN').map(o => {
              const depotPos = projectToMap(DEPOT.lat, DEPOT.lng);
              const destPos = projectToMap(o.coords.lat, o.coords.lng);
              const midPos = interpolateRoute(50, DEPOT, o.coords);
              const midProj = projectToMap(midPos.lat, midPos.lng);
              return (
                <g key={o.id}>
                  {/* Route line */}
                  <line x1={`${depotPos.x}%`} y1={`${depotPos.y}%`} x2={`${destPos.x}%`} y2={`${destPos.y}%`}
                    stroke={o.status === 'EN ROUTE' ? 'rgba(6,182,212,0.4)' : o.status === 'DELIVERED' ? 'rgba(16,185,129,0.25)' : 'rgba(139,92,246,0.3)'}
                    strokeWidth="1.5" strokeDasharray={o.status === 'EN ROUTE' ? '0' : '4,4'} />
                  {/* Progress fill for EN ROUTE */}
                  {o.status === 'EN ROUTE' && (
                    <line x1={`${depotPos.x}%`} y1={`${depotPos.y}%`} x2={`${midProj.x}%`} y2={`${midProj.y}%`}
                      stroke="rgba(6,182,212,0.6)" strokeWidth="2" />
                  )}
                </g>
              );
            })}
          </svg>

          {/* DEPOT Marker */}
          {(() => {
            const pos = projectToMap(DEPOT.lat, DEPOT.lng);
            return (
              <div className="absolute" style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: 'translate(-50%, -50%)', zIndex: 20 }}>
                <div className="relative flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/40 border-2 border-white/30 animate-pulse">
                    <MapPin className="w-5 h-5 text-black" />
                  </div>
                  <div className="mt-1 bg-black/80 backdrop-blur-sm border border-cyan-500/30 rounded-lg px-3 py-1 shadow-xl">
                    <p className="text-[10px] font-bold text-cyan-400 whitespace-nowrap">{DEPOT.name}</p>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* CUSTOMER Markers */}
          {liveOrders.map((o) => {
            let markerPos: { x: number; y: number };
            if (o.status === 'EN ROUTE') {
              const interp = interpolateRoute(o.progress, DEPOT, o.coords);
              markerPos = projectToMap(interp.lat, interp.lng);
            } else {
              markerPos = projectToMap(o.coords.lat, o.coords.lng);
            }
            const meta = STATUS_META[o.status];
            const isSelected = selectedOrder === o.id;

            return (
              <div key={o.id} className="absolute" style={{ left: `${markerPos.x}%`, top: `${markerPos.y}%`, transform: 'translate(-50%, -50%)', zIndex: isSelected ? 40 : 30 }}>

                {/* Info Bubble (top) */}
                {o.status === 'EN ROUTE' && o.driver && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 whitespace-nowrap">
                    <div className="bg-black/85 backdrop-blur-md border border-cyan-500/30 rounded-xl px-4 py-2.5 shadow-2xl">
                      <div className="flex items-center gap-2 mb-1">
                        <img src={o.driver.avatar} alt={o.driver.name} className="w-6 h-6 rounded-full object-cover border border-cyan-500/30" />
                        <span className="text-[11px] font-bold text-white">{o.driver.name}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/20">LIVE</span>
                      </div>
                      <p className="text-[10px] text-gray-400">Invoice <span className="text-white font-mono font-bold">{o.invoice}</span> · {o.customer}</p>
                      <p className="text-[10px] text-cyan-400 mt-0.5">ETK {o.eta}</p>
                    </div>
                    <div className="w-3 h-3 bg-black/85 border-r border-b border-cyan-500/30 rotate-45 mx-auto -mt-1.5" />
                  </div>
                )}

                {o.status === 'CORE RETURN' && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 whitespace-nowrap">
                    <div className="bg-violet-500/10 backdrop-blur-md border border-violet-500/30 rounded-xl px-3 py-2 shadow-xl">
                      <p className="text-[10px] text-violet-300 font-bold">Core Return — {o.invoice}</p>
                      <p className="text-[10px] text-gray-400">{o.customer}</p>
                    </div>
                  </div>
                )}

                {/* Marker Button */}
                <button onClick={() => handleOrderClick(o.id)}
                  className={`relative rounded-full flex items-center justify-center transition-all duration-300 ${
                    isSelected ? 'scale-125 z-50' : 'hover:scale-110'
                  }`}
                  style={{
                    width: o.status === 'EN ROUTE' ? 44 : 36,
                    height: o.status === 'EN ROUTE' ? 44 : 36,
                    backgroundColor: o.driver ? o.driver.color + '20' : meta.bg.replace('/10', '/20'),
                    border: `2px solid ${o.driver ? o.driver.color : o.status === 'DELIVERED' ? '#10b981' : o.status === 'CORE RETURN' ? '#8b5cf6' : '#06b6d4'}`,
                  }}
                >
                  {o.status === 'EN ROUTE' && o.driver ? (
                    <img src={o.driver.avatar} alt={o.driver.name} className="w-8 h-8 rounded-full object-cover" />
                  ) : (
                    <meta.icon className="w-4 h-4" style={{ color: o.status === 'DELIVERED' ? '#10b981' : o.status === 'CORE RETURN' ? '#8b5cf6' : '#06b6d4' }} />
                  )}
                  {/* Live pulse ring */}
                  {o.status === 'EN ROUTE' && (
                    <span className="absolute -inset-1 rounded-full border-2 border-cyan-400/40 animate-ping" style={{ animationDuration: '2s' }} />
                  )}
                </button>

                {/* Destination dot */}
                {o.status === 'EN ROUTE' && (
                  (() => {
                    const dest = projectToMap(o.coords.lat, o.coords.lng);
                    return (
                      <div className="absolute pointer-events-none" style={{ left: `${dest.x - markerPos.x}px`, top: `${dest.y - markerPos.y}px`, transform: 'translate(-50%, -50%)' }}>
                        <div className="w-4 h-4 rounded-full border-2 border-cyan-400/50 bg-cyan-400/20" />
                      </div>
                    );
                  })()
                )}
              </div>
            );
          })}

          {/* Map corner info */}
          <div className="absolute top-4 left-4 flex flex-col gap-2" style={{ zIndex: 25 }}>
            <div className={`backdrop-blur-md rounded-lg px-3 py-2 border ${isLight ? 'bg-white/80 border-gray-200 shadow-sm' : 'bg-black/70 border-white/10'}`}>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Location</p>
              <p className="text-xs font-bold flex items-center gap-1"><Navigation className="w-3 h-3 text-cyan-400" /> Phoenix, AZ</p>
            </div>
          </div>

          <div className="absolute top-4 right-4 flex flex-col gap-2" style={{ zIndex: 25 }}>
            <div className={`backdrop-blur-md rounded-lg px-3 py-2 border ${isLight ? 'bg-white/80 border-gray-200 shadow-sm' : 'bg-black/70 border-white/10'}`}>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Active Heroes</p>
              <div className="flex -space-x-2 mt-1">
                {['/driver-1.jpg','/driver-2.jpg','/driver-3.jpg'].map((d, i) => (
                  <img key={i} src={d} alt="" className="w-7 h-7 rounded-full border-2 border-[#0A0F1C] object-cover" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ═══ RIGHT SIDEBAR ═══ */}
        <div className={`w-[380px] shrink-0 flex flex-col border-l ${isLight ? 'bg-white border-gray-200' : 'bg-[#0B1121] border-white/10'}`}>

          {/* Filters */}
          <div className={`shrink-0 px-4 py-3 border-b ${isLight ? 'border-gray-200' : 'border-white/10'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Filter className={`w-3.5 h-3.5 ${isLight ? 'text-gray-400' : 'text-gray-500'}`} />
              <span className={`text-[10px] uppercase tracking-wider ${isLight ? 'text-gray-400' : 'text-gray-500'}`}>Filter</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {['ALL', 'EN ROUTE', 'STAGED', 'APPROVED', 'REQUESTED', 'DELIVERED', 'CORE RETURN'].map(f => {
                const count = f === 'ALL' ? liveOrders.length : f === 'MY DELIVERIES' ? liveOrders.filter(o => o.rep.name === 'Jordan P.').length : liveOrders.filter(o => o.status === f).length;
                return (
                  <button key={f} onClick={() => setFilter(f)}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all ${
                      filter === f ? 'bg-cyan-500 text-black' : isLight ? 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-900' : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                    }`}>
                    {f} <span className="opacity-60">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Orders List */}
          <div className="flex-1 overflow-y-auto">
            {filteredOrders.map(order => {
              const meta = STATUS_META[order.status];
              const StatusIcon = meta.icon;
              const isSelected = selectedOrder === order.id;
              return (
                <button key={order.id} onClick={() => handleOrderClick(order.id)}
                  className={`w-full text-left px-4 py-3 border-b border-white/5 transition-all ${
                    isSelected ? 'bg-cyan-500/5 border-l-2 border-l-cyan-500' : isLight ? 'hover:bg-gray-50 border-l-2 border-l-transparent' : 'hover:bg-white/[0.02] border-l-2 border-l-transparent'
                  }`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono font-bold text-sm text-white">{order.invoice}</span>
                        <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold ${meta.bg} ${meta.color} border ${meta.border}`}>
                          <StatusIcon className="w-2.5 h-2.5" /> {meta.label}
                        </span>
                      </div>
                      <p className={`text-xs font-medium truncate ${isLight ? 'text-gray-700' : 'text-gray-300'}`}>{order.customer}</p>
                      <p className={`text-[10px] truncate ${isLight ? 'text-gray-400' : 'text-gray-500'}`}>{order.address}</p>

                      {/* Progress chain */}
                      <div className="flex items-center gap-0.5 mt-2">
                        {[
                          { key: 'REQUESTED', label: 'Req', time: order.requestedAt },
                          { key: 'APPROVED', label: 'Appr', time: order.approvedAt },
                          { key: 'STAGED', label: 'Staged', time: order.stagedAt },
                          { key: 'EN ROUTE', label: 'Route', time: order.enRouteAt },
                        ].map((step, i) => {
                          const done = !!step.time;
                          return (
                            <div key={i} className="flex items-center">
                              <div className={`px-1.5 py-0.5 rounded text-[8px] font-medium ${done ? 'bg-cyan-500/10 text-cyan-400' : 'bg-white/5 text-gray-600'}`}>
                                {step.label}
                              </div>
                              {i < 3 && <ChevronRight className="w-2 h-2 text-gray-700" />}
                            </div>
                          );
                        })}
                      </div>

                      {/* Parts & ETA */}
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex flex-wrap gap-1">
                          {order.parts.map((p, i) => (
                            <span key={i} className="text-[9px] bg-white/5 text-gray-400 rounded px-1.5 py-0.5 border border-white/5">{p.name} {p.qty > 1 && `×${p.qty}`}</span>
                          ))}
                        </div>
                        {order.eta && (
                          <span className="ml-auto text-[10px] font-mono text-cyan-400 font-bold whitespace-nowrap">ETK {order.eta}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Panel (bottom of sidebar) */}
          {showDetailPanel && selectedOrderData && (
            <div className={`shrink-0 border-t p-4 ${isLight ? 'border-gray-200 bg-gray-50' : 'border-white/10 bg-white/[0.03]'}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold">Order {selectedOrderData.invoice}</h3>
                <button onClick={() => setShowDetailPanel(false)} className="p-1 rounded hover:bg-white/10 text-gray-500">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between"><span className="text-gray-500">Customer</span><span className="text-white">{selectedOrderData.customer}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Type</span><span className="text-white">{selectedOrderData.customerType}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Address</span><span className="text-white text-right max-w-[200px]">{selectedOrderData.address}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Status</span>
                  <span className={`${STATUS_META[selectedOrderData.status].color}`}>{STATUS_META[selectedOrderData.status].label}</span>
                </div>
                {selectedOrderData.driver && (
                  <div className="flex items-center gap-2 mt-2 pt-2 border-t border-white/5">
                    <img src={selectedOrderData.driver.avatar} alt="" className="w-8 h-8 rounded-full object-cover border border-cyan-500/30" />
                    <div>
                      <p className="text-white font-medium">{selectedOrderData.driver.name}</p>
                      <p className="text-[10px] text-gray-500">Driver</p>
                    </div>
                    {selectedOrderData.eta && (
                      <span className="ml-auto text-sm font-mono font-bold text-cyan-400">{selectedOrderData.eta}</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ═══ BOTTOM STATUS BAR ═══ */}
      <div className={`shrink-0 flex items-center gap-6 px-5 py-2.5 border-t text-[10px] ${isLight ? 'bg-gray-100 border-gray-200 text-gray-400' : 'bg-[#0B1121] border-white/10 text-gray-500'}`}>
        <span className="flex items-center gap-1.5"><CircleDot className="w-3 h-3 text-cyan-400" /> System Online</span>
        <span className="flex items-center gap-1.5"><Route className="w-3 h-3 text-emerald-400" /> {stats.enRoute} Active Routes</span>
        <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3 h-3 text-emerald-400" /> {stats.delivered} Completed Today</span>
        <span className="flex items-center gap-1.5"><RotateCcw className="w-3 h-3 text-violet-400" /> {stats.coreReturn} Core Returns</span>
        <span className="ml-auto">Parts Hero by OrKa AI Labs · Delivery Hero v2.0</span>
      </div>
    </div>
  );
}
