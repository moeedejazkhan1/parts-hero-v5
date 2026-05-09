import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import {
  Tag, Search,  Star, Clock, Zap,  Percent,
  ShoppingCart, Wrench, Truck, Building2, Factory, BadgePercent,
  TrendingDown,  CheckCircle2
} from 'lucide-react';

/* ═════════════════════════════════════════════════════════════════
   DATA
   ═════════════════════════════════════════════════════════════════ */

type Audience = 'installers' | 'fleet' | 'dealers' | 'manufacturers';
type PromoType = 'discount' | 'bundle' | 'rebate' | 'clearance';

interface Promo {
  id: string;
  title: string;
  desc: string;
  audience: Audience;
  type: PromoType;
  discount: string;
  code: string;
  expires: string;
  sponsor: string;
  featured?: boolean;
  tags: string[];
  image: string;
}

const PROMOS: Promo[] = [
  {
    id: 'P001', title: 'Brake Overhaul Special', desc: 'Complete brake kit including drums, shoes, hardware, and S-cams. Everything needed for a full axle rebuild.',
    audience: 'installers', type: 'bundle', discount: '18% off', code: 'BRAKE18', expires: 'May 15', sponsor: 'Meritor', featured: true,
    tags: ['Brakes', 'Fleet Service', 'Limited Time'],
    image: '/products/brake-kit.jpg',
  },
  {
    id: 'P002', title: 'Fleet Oil Change Program', desc: 'Bulk engine oil and filter packages for 5+ unit fleets. Includes free oil analysis for the first 3 months.',
    audience: 'fleet', type: 'discount', discount: '12% off', code: 'FLEETOIL12', expires: 'May 31', sponsor: 'Shell Rotella',
    tags: ['Oil & Fluids', 'Fleet', 'Recurring'],
    image: '/products/oil-kit.jpg',
  },
  {
    id: 'P003', title: 'Cummins X15 Injector Rebate', desc: '$150 back per injector set purchased. Submit invoice through the Parts Hero rebate portal.',
    audience: 'dealers', type: 'rebate', discount: '$150 rebate', code: 'CUMMINSCR', expires: 'Jun 30', sponsor: 'Cummins',
    tags: ['Engine', 'Injector', 'Rebate'],
    image: '/products/injectors.jpg',
  },
  {
    id: 'P004', title: 'Starter & Alternator Closeout', desc: 'Overstock clearance on Bosch starters and alternators for Freightliner and Volvo applications.',
    audience: 'installers', type: 'clearance', discount: 'Up to 35% off', code: 'CLEAR35', expires: 'While supplies last', sponsor: 'Bosch',
    tags: ['Electrical', 'Clearance', 'While Supplies Last'],
    image: '/products/starter-alternator.jpg',
  },
  {
    id: 'P005', title: 'Eaton Fuller Transmission Rebuild Kit', desc: 'Complete rebuild kit with synchronizers, bearings, gaskets, and shift forks. Covers 10-speed and 13-speed models.',
    audience: 'installers', type: 'bundle', discount: '22% off', code: 'EATON22', expires: 'May 20', sponsor: 'Eaton',
    tags: ['Transmission', 'Rebuild', 'Limited Time'],
    image: '/products/transmission-kit.jpg',
  },
  {
    id: 'P006', title: 'Fleet Tire Program — Michelin', desc: 'Volume pricing on Michelin X-Line Energy tires. Minimum order 20 tires. Includes roadside installation scheduling.',
    audience: 'fleet', type: 'discount', discount: 'Volume pricing', code: 'MICHELINFLT', expires: 'Ongoing', sponsor: 'Michelin',
    tags: ['Tires', 'Fleet', 'Volume'],
    image: '/products/tires.jpg',
  },
  {
    id: 'P007', title: 'Dealer Stocking Incentive', desc: 'New dealer partners receive 90-day extended terms + free freight on first $10K order.',
    audience: 'dealers', type: 'rebate', discount: 'Net 90 + Free Freight', code: 'DEALERSTART', expires: 'Jun 15', sponsor: 'Parts Hero',
    tags: ['Dealer Program', 'Onboarding', 'Financing'],
    image: '/vendor-vault.jpg',
  },
  {
    id: 'P008', title: 'Aftertreatment Clearance', desc: 'DPF filters, DOC assemblies, and DEF dosing units. Emissions-compliant replacements at closeout pricing.',
    audience: 'installers', type: 'clearance', discount: '25% off', code: 'AFTER25', expires: 'While supplies last', sponsor: 'Fleetguard',
    tags: ['Aftertreatment', 'Emissions', 'Clearance'],
    image: '/ai-intelligence.jpg',
  },
  {
    id: 'P009', title: 'OEM Parts Manufacturer Direct', desc: 'List your OEM catalog on Parts Hero and reach 2,400+ verified installers and fleet buyers. Zero listing fees.',
    audience: 'manufacturers', type: 'discount', discount: 'Free listing', code: 'OEMDIRECT', expires: 'Ongoing', sponsor: 'Parts Hero',
    tags: ['OEM', 'Marketplace', 'Partnership'],
    image: '/command-center.jpg',
  },
  {
    id: 'P010', title: 'Fleet Management Software Bundle', desc: 'Subscribe to fleet health monitoring + get 6 months of free Parts Hero Pro access for your shop.',
    audience: 'fleet', type: 'bundle', discount: '6 months free', code: 'FLEETPRO6', expires: 'May 31', sponsor: 'Parts Hero',
    tags: ['Software', 'Fleet', 'Bundle'],
    image: '/parts-counter.jpg',
  },
];

const AUDIENCE_CONFIG: Record<Audience, { label: string; icon: React.ElementType; color: string; bg: string; border: string }> = {
  installers: { label: 'Installers & Shops', icon: Wrench, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' },
  fleet:      { label: 'Fleet Managers',     icon: Truck, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  dealers:    { label: 'Parts Dealers',      icon: Building2, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  manufacturers: { label: 'Part Manufacturers', icon: Factory, color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20' },
};

const TYPE_CONFIG: Record<PromoType, { label: string; color: string; bg: string }> = {
  discount:  { label: 'Discount', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  bundle:    { label: 'Bundle',   color: 'text-cyan-400',    bg: 'bg-cyan-500/10' },
  rebate:    { label: 'Rebate',   color: 'text-amber-400',   bg: 'bg-amber-500/10' },
  clearance: { label: 'Clearance',color: 'text-rose-400',    bg: 'bg-rose-500/10' },
};

/* ═════════════════════════════════════════════════════════════════
   COMPONENT
   ═════════════════════════════════════════════════════════════════ */

export default function Promos() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [filterAudience, setFilterAudience] = useState<Audience | 'all'>('all');
  const [filterType, setFilterType] = useState<PromoType | 'all'>('all');
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState('');

  const bg = isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0A0F1C] text-white';
  const cardBg = isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-white/[0.03] border-white/10';
  const cardBorder = isLight ? 'border-gray-200' : 'border-white/10';
  const mutedText = isLight ? 'text-gray-500' : 'text-gray-400';
  const inputBg = isLight ? 'bg-white border-gray-200' : 'bg-white/5 border-white/10';

  /* ── filtering ── */
  const filtered = PROMOS.filter(p => {
    const matchAudience = filterAudience === 'all' || p.audience === filterAudience;
    const matchType = filterType === 'all' || p.type === filterType;
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase()) || p.sponsor.toLowerCase().includes(search.toLowerCase());
    return matchAudience && matchType && matchSearch;
  });

  const featured = filtered.filter(p => p.featured);
  const regular = filtered.filter(p => !p.featured);

  const applyPromo = (code: string) => {
    setToast(`Promo code ${code} applied!`);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div className={`min-h-screen ${bg}`}>
      {/* HEADER */}
      <div className="border-b border-cyan-500/10 bg-gradient-to-r from-cyan-500/5 to-blue-500/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <BadgePercent className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Promos & Deals</h1>
                <p className={`text-sm ${mutedText}`}>Curated offers for installers, fleets, dealers, and manufacturers</p>
              </div>
            </div>

            {/* Search */}
            <div className={`relative w-full lg:w-80 ${inputBg} rounded-xl border`}>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search promos, parts, sponsors..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className={`w-full bg-transparent pl-10 pr-4 py-2.5 text-sm outline-none rounded-xl ${isLight ? 'text-gray-900 placeholder-gray-400' : 'text-white placeholder-gray-500'}`}
              />
            </div>
          </div>

          {/* Audience Filters */}
          <div className="flex flex-wrap gap-2 mt-6">
            <button
              onClick={() => setFilterAudience('all')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterAudience === 'all'
                  ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                  : isLight ? 'bg-white/80 text-gray-600 hover:bg-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              <Tag className="w-3.5 h-3.5" /> All Offers
            </button>
            {(Object.keys(AUDIENCE_CONFIG) as Audience[]).map(key => {
              const cfg = AUDIENCE_CONFIG[key];
              return (
                <button
                  key={key}
                  onClick={() => setFilterAudience(key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                    filterAudience === key
                      ? `${cfg.bg} ${cfg.color} ${cfg.border}`
                      : isLight ? 'bg-white/80 text-gray-600 hover:bg-white border-gray-200' : 'bg-white/5 text-gray-400 hover:bg-white/10 border-white/10'
                  }`}
                >
                  <cfg.icon className="w-3.5 h-3.5" /> {cfg.label}
                </button>
              );
            })}
          </div>

          {/* Type filters */}
          <div className="flex gap-2 mt-3">
            <button onClick={() => setFilterType('all')} className={`text-[10px] font-bold px-3 py-1 rounded-full transition-all ${filterType === 'all' ? 'bg-cyan-500 text-black' : isLight ? 'bg-gray-100 text-gray-500' : 'bg-white/5 text-gray-500'}`}>All Types</button>
            {(Object.keys(TYPE_CONFIG) as PromoType[]).map(key => {
              const cfg = TYPE_CONFIG[key];
              return (
                <button key={key} onClick={() => setFilterType(key)} className={`text-[10px] font-bold px-3 py-1 rounded-full transition-all flex items-center gap-1 ${filterType === key ? `${cfg.bg} ${cfg.color}` : isLight ? 'bg-gray-100 text-gray-500' : 'bg-white/5 text-gray-500'}`}>
                  {key === 'discount' && <Percent className="w-3 h-3" />}
                  {key === 'bundle' && <Zap className="w-3 h-3" />}
                  {key === 'rebate' && <TrendingDown className="w-3 h-3" />}
                  {key === 'clearance' && <Tag className="w-3 h-3" />}
                  {cfg.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 space-y-6">

        {/* Results count */}
        <p className={`text-xs ${mutedText}`}>Showing {filtered.length} offer{filtered.length !== 1 ? 's' : ''}</p>

        {/* Featured promo */}
        {featured.length > 0 && (
          <div className="space-y-3">
            {featured.map(p => {
              const audCfg = AUDIENCE_CONFIG[p.audience];
              const typeCfg = TYPE_CONFIG[p.type];
              return (
                <div key={p.id} className={`rounded-2xl border ${cardBorder} ${isLight ? 'bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200' : 'bg-gradient-to-r from-cyan-500/5 to-blue-500/5 border-cyan-500/20'} p-6 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <div className="relative flex flex-col lg:flex-row lg:items-center gap-4">
                    {p.image && (
                      <div className="w-full lg:w-48 h-32 lg:h-28 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${typeCfg.bg} ${typeCfg.color}`}>{typeCfg.label}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${audCfg.bg} ${audCfg.color} ${audCfg.border}`}>{audCfg.label}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isLight ? 'bg-amber-100 text-amber-700' : 'bg-amber-500/10 text-amber-400'}`}>
                          <Star className="w-3 h-3 inline mr-0.5" />Featured
                        </span>
                      </div>
                      <h3 className="text-lg font-bold mb-1">{p.title}</h3>
                      <p className={`text-sm ${mutedText} max-w-xl`}>{p.desc}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {p.tags.map(t => <span key={t} className={`text-[10px] px-2 py-0.5 rounded-full border ${isLight ? 'bg-white border-gray-200' : 'bg-white/5 border-white/10'}`}>{t}</span>)}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className={`text-3xl font-bold font-mono ${isLight ? 'text-cyan-600' : 'text-cyan-400'}`}>{p.discount}</div>
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${isLight ? 'bg-white border border-gray-200' : 'bg-white/5 border border-white/10'}`}>
                        <code className="text-xs font-mono font-bold">{p.code}</code>
                      </div>
                      <div className={`flex items-center gap-1 text-xs ${mutedText}`}>
                        <Clock className="w-3 h-3" /> Expires {p.expires}
                      </div>
                      <button onClick={() => applyPromo(p.code)} className="mt-1 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all flex items-center gap-1">
                        <ShoppingCart className="w-3.5 h-3.5" /> Claim Offer
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Promo grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {regular.map(p => {
            const audCfg = AUDIENCE_CONFIG[p.audience];
            const typeCfg = TYPE_CONFIG[p.type];
            return (
              <div key={p.id} className={`rounded-2xl border ${cardBorder} ${cardBg} overflow-hidden hover:border-cyan-500/20 transition-all group`}>
                {p.image && (
                  <div className="h-36 overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                )}
                <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex gap-1 flex-wrap">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${typeCfg.bg} ${typeCfg.color}`}>{typeCfg.label}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${audCfg.bg} ${audCfg.color} ${audCfg.border}`}>{audCfg.label}</span>
                  </div>
                  <p className={`text-xs ${mutedText} flex items-center gap-1`}><Clock className="w-3 h-3" />{p.expires}</p>
                </div>

                <h3 className="font-bold text-base mb-1">{p.title}</h3>
                <p className={`text-xs ${mutedText} mb-3 line-clamp-2`}>{p.desc}</p>

                <div className={`flex flex-wrap gap-1 mb-4`}>
                  {p.tags.map(t => <span key={t} className={`text-[10px] px-2 py-0.5 rounded-full border ${isLight ? 'bg-gray-50 border-gray-200' : 'bg-white/5 border-white/10'}`}>{t}</span>)}
                </div>

                <div className={`flex items-center justify-between p-3 rounded-xl ${isLight ? 'bg-gray-50' : 'bg-white/[0.02]'}`}>
                  <div>
                    <p className={`text-lg font-bold font-mono ${isLight ? 'text-cyan-600' : 'text-cyan-400'}`}>{p.discount}</p>
                    <p className={`text-[10px] ${mutedText}`}>by {p.sponsor}</p>
                  </div>
                  <div className="text-right">
                    <code className={`text-[10px] font-mono font-bold px-2 py-1 rounded-lg ${isLight ? 'bg-white border border-gray-200' : 'bg-white/5 border border-white/10'}`}>{p.code}</code>
                  </div>
                </div>

                <button
                  onClick={() => applyPromo(p.code)}
                  className="w-full mt-3 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all flex items-center justify-center gap-1"
                >
                  <ShoppingCart className="w-3.5 h-3.5" /> Claim Offer
                </button>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className={`text-center py-16 rounded-2xl border ${cardBorder} ${cardBg}`}>
            <Tag className={`w-12 h-12 ${mutedText} mx-auto mb-3`} />
            <p className="font-bold">No promos match your filters</p>
            <p className={`text-sm ${mutedText} mt-1`}>Try adjusting your search or filter criteria</p>
            <button
              onClick={() => { setFilterAudience('all'); setFilterType('all'); setSearch(''); }}
              className="mt-4 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500 text-black text-sm font-bold shadow-lg">
          <CheckCircle2 className="w-4 h-4" />
          {toast}
        </div>
      )}
    </div>
  );
}
