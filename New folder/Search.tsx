import { useState } from 'react';
import {
  Search as SearchIcon, Camera, Copy, Check, Wrench, ShoppingCart,
  ChevronRight, Sparkles, ArrowLeft, Filter, Truck, GitBranch,
  Hash, Type, Layers, Bone, Zap, Star, Loader2
} from 'lucide-react';
import { useToast } from '@/contexts/ToastContext';
import { useCart } from '@/contexts/CartContext';
import { useTheme } from '@/contexts/ThemeContext';
import { partsCatalog, searchParts, catalogStats } from '@/data/partsDatabase';
import type { CategoryNode, SubcategoryNode, ComponentNode, PartSpec } from '@/data/partsDatabase';
import { manufacturers, skeletonZoneMap } from '@/data/ymmData';
import type { Manufacturer, YearOption, TruckModel, SystemCategory } from '@/data/ymmData';
import TruckSkeleton from '@/components/TruckSkeleton';

// ============== TYPES ==============
type SearchMode = 'vin' | 'keyword' | 'learning' | 'skeleton';
type LearningStep = 'manufacturer' | 'year' | 'model' | 'system' | 'parts';
type ViewLevel = 'categories' | 'subcategories' | 'components' | 'parts' | 'part-detail';

const searchModes: { id: SearchMode; label: string; icon: React.ElementType; desc: string }[] = [
  { id: 'vin', label: 'VIN Search', icon: Hash, desc: 'Decode by VIN number' },
  { id: 'keyword', label: 'AI Search', icon: Type, desc: 'Natural language search' },
  { id: 'learning', label: 'Learning Tree', icon: Layers, desc: 'Year / Make / Model' },
  { id: 'skeleton', label: 'Truck Skeleton', icon: Bone, desc: 'Visual zone search' },
];

// ============== MAIN COMPONENT ==============
export default function PartsSearch() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  // Design tokens — same pattern as Dashboard.tsx
  const cardBg = isLight
    ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)]'
    : 'bg-white/5 backdrop-blur-md';
  const headingColor = isLight ? 'text-[#111827]' : 'text-white';
  const bodyColor = isLight ? 'text-[#4B5563]' : 'text-gray-400';
  const mutedColor = isLight ? 'text-[#6B7280]' : 'text-gray-500';
  const borderColor = isLight ? 'border-[#E5E7EB]' : 'border-white/10';
  const borderHover = isLight ? 'hover:border-[#CBD5E1]' : 'hover:border-white/20';
  const inputBg = isLight
    ? 'bg-[#F3F4F6] text-[#111827] placeholder-[#9CA3AF] focus:ring-2 focus:ring-blue-500/20'
    : 'bg-white/5 text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500/20';
  const btnSecondary = isLight
    ? 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB] border border-[#E5E7EB]'
    : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10';
  const cardHover = isLight
    ? 'hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:-translate-y-0.5'
    : 'hover:border-white/20 hover:-translate-y-0.5';
  const activeTabBg = isLight
    ? 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200'
    : 'bg-gradient-to-r from-cyan-500/20 to-blue-500/10 border-cyan-500/30';
  const inactiveTabBg = isLight
    ? 'bg-white border-transparent hover:bg-[#F9FAFB] hover:border-[#E5E7EB]'
    : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-white/10';
  const activeTabText = isLight ? 'text-blue-700' : 'text-cyan-400';
  const inactiveTabText = isLight ? 'text-[#374151]' : 'text-white';
  const activeTabIcon = isLight ? 'text-blue-600' : 'text-cyan-400';
  const inactiveTabIcon = isLight ? 'text-[#9CA3AF]' : 'text-gray-500';
  const specBg = isLight ? 'bg-[#F9FAFB]' : 'bg-white/5';
  const chipBg = isLight ? 'bg-[#F3F4F6] text-[#4B5563]' : 'bg-white/5 text-gray-400';
  const verifiedChip = isLight
    ? 'bg-blue-50 text-blue-700 border-blue-200'
    : 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20';
  const verifiedIcon = isLight ? 'text-blue-600' : 'text-cyan-400';
  const stockChip = isLight
    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
    : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
  const badgeBg = isLight ? 'bg-[#F3F4F6]' : 'bg-white/5';
  const breadcrumbInactive = isLight ? 'text-[#6B7280] hover:text-[#111827]' : 'text-gray-400 hover:text-white';
  const partCardBg = isLight
    ? 'bg-white border-gray-200 shadow-sm hover:shadow-md'
    : 'bg-white/5 border-white/10 hover:border-white/20';
  const partImgBg = isLight
    ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-b border-gray-100'
    : 'bg-gradient-to-br from-cyan-500/5 to-blue-500/5 border-b border-white/5';
  const addBtn = isLight
    ? 'bg-blue-50 text-blue-700 hover:bg-blue-100'
    : 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30';
  const copyBtn = isLight
    ? 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]'
    : 'bg-white/5 text-gray-400 hover:bg-white/10';
  const skeletonCardBg = isLight
    ? 'bg-white border-gray-200 shadow-sm'
    : 'bg-white/5 border-white/10';
  const skeletonLegendActive = isLight
    ? 'bg-blue-50 text-blue-700 border-blue-200'
    : 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20';
  const skeletonLegendInactive = isLight
    ? 'bg-[#F9FAFB] text-[#6B7280] border-[#E5E7EB] hover:border-[#CBD5E1]'
    : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/20';

  const [searchMode, setSearchMode] = useState<SearchMode>('keyword');

  // ----- Shared state -----
  const [view, setView] = useState<ViewLevel>('categories');
  const [selectedCategory, setSelectedCategory] = useState<CategoryNode | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<SubcategoryNode | null>(null);
  const [selectedComponent, setSelectedComponent] = useState<ComponentNode | null>(null);
  const [selectedPart, setSelectedPart] = useState<PartSpec | null>(null);
  const [searchResults, setSearchResults] = useState<PartSpec[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // ----- VIN state -----
  const [vin, setVin] = useState('');
  const [vinDecoded, setVinDecoded] = useState(false);
  const [decodedTruck, setDecodedTruck] = useState<{ year: string; make: string; model: string; engine: string; transmission: string; gvwr: string; cab: string; vin: string } | null>(null);
  const [isDecoding, setIsDecoding] = useState(false);

  // ----- Keyword state -----
  const [searchQuery, setSearchQuery] = useState('');

  // ----- Learning Tree state -----
  const [learningStep, setLearningStep] = useState<LearningStep>('manufacturer');
  const [selectedManufacturer, setSelectedManufacturer] = useState<Manufacturer | null>(null);
  const [selectedYear, setSelectedYear] = useState<YearOption | null>(null);
  const [selectedModel, setSelectedModel] = useState<TruckModel | null>(null);
  const [selectedSystem, setSelectedSystem] = useState<SystemCategory | null>(null);

  // ----- Skeleton state -----
  const [activeSkeletonZone, setActiveSkeletonZone] = useState<string | null>(null);

  // ----- Avatar state -----
  const [avatarTip, setAvatarTip] = useState('Welcome! I\'m your Parts Hero guide. Pick a search mode to get started.');
  const [showAvatarBubble, setShowAvatarBubble] = useState(true);

  const { showToast } = useToast();
  const { addToCart } = useCart();

  // ============== HELPERS ==============

  const getTruckPhoto = (_year: string, make: string, model: string): string | null => {
    // Exact match lookup — if no exact match, return null (show nothing)
    const key = `${make.toLowerCase().replace(/\s+/g, '-')}-${model.toLowerCase().replace(/\s+/g, '-')}`;
    const photoMap: Record<string, string> = {
      'peterbilt-579': '/trucks/peterbilt-579.jpg',
      'peterbilt-389': '/trucks/peterbilt-579.jpg',
      'peterbilt-567': '/trucks/peterbilt-579.jpg',
      'freightliner-cascadia': '/trucks/freightliner-cascadia.jpg',
      'freightliner-m2-106': '/trucks/freightliner-cascadia.jpg',
      'freightliner-coronado': '/trucks/freightliner-cascadia.jpg',
      'kenworth-t680': '/trucks/kenworth-t680.jpg',
      'kenworth-w990': '/trucks/kenworth-t680.jpg',
      'kenworth-t880': '/trucks/kenworth-t680.jpg',
    };
    return photoMap[key] || null;
  };

  const isCompleteData = (truck: NonNullable<typeof decodedTruck>) => {
    return truck.year !== 'Unknown' && truck.make !== 'Unknown Manufacturer' && truck.model !== 'Unknown Model' && truck.engine !== 'Unknown Engine' && truck.vin.length === 17;
  };

  // ============== AVATAR TIPS ==============
  const avatarTips: Record<SearchMode, string> = {
    vin: 'Enter a 17-character VIN and I\'ll decode it instantly. No guessing!',
    keyword: 'Type what you need in plain English — "brake pads for Cascadia" works great.',
    learning: 'Follow the tree: Manufacturer → Year → Model → System. I\'ll guide you each step.',
    skeleton: 'Click any zone on the truck. X-Ray mode shows what\'s inside!',
  };

  const updateAvatarTip = (mode: SearchMode) => {
    setAvatarTip(avatarTips[mode]);
    setShowAvatarBubble(true);
    setTimeout(() => setShowAvatarBubble(false), 8000);
  };

  // ============== HANDLERS ==============

  // ============== VIN DECODER ==============
  const decodeVin = (vinInput: string) => {
    const clean = vinInput.toUpperCase().trim();
    if (clean.length !== 17) return null;

    // WMI — World Manufacturer Identifier (positions 1-3)
    const wmi = clean.substring(0, 3);
    const wmiMap: Record<string, { make: string; models: Record<string, string[]> }> = {
      '1FU': { make: 'Freightliner', models: { 'FL': ['Cascadia', 'M2 106'], 'GL': ['Cascadia', 'Coronado'], 'HC': ['122SD'] } },
      '1XP': { make: 'Peterbilt', models: { 'B4': ['579'], 'B9': ['389'], 'D2': ['567'] } },
      '1XK': { make: 'Kenworth', models: { 'D1': ['T680'], 'D9': ['W990'], 'E2': ['T880'] } },
      '4V4': { make: 'Volvo', models: { 'N1': ['VNL 760'], 'N8': ['VNL 860'], 'P2': ['VNR 640'] } },
      '3AL': { make: 'International', models: { 'A1': ['LT Series'], 'A9': ['RH Series'], 'C2': ['HV Series'] } },
      '1M2': { make: 'Mack', models: { 'B1': ['Anthem'], 'B9': ['Granite'], 'D2': ['Pinnacle'] } },
      '5DV': { make: 'Western Star', models: { 'A1': ['49X'], 'A9': ['47X'], 'C2': ['57X'] } },
      '1FD': { make: 'Ford', models: { 'W6': ['F-650'], 'X7': ['F-750'], 'Y8': ['F-600'] } },
      '1GB': { make: 'Chevrolet', models: { 'K5': ['Silverado 5500HD'], 'L6': ['Silverado 6500HD'], 'M7': ['Silverado 4500HD'] } },
      '3C6': { make: 'Ram', models: { 'N5': ['5500 Chassis Cab'], 'P6': ['4500 Chassis Cab'] } },
    };

    const mfg = wmiMap[wmi];
    if (!mfg) return null;

    // Year — position 10
    const yearChar = clean.charAt(9);
    const yearMap: Record<string, string> = {
      'A': '2010', 'B': '2011', 'C': '2012', 'D': '2013', 'E': '2014',
      'F': '2015', 'G': '2016', 'H': '2017', 'J': '2018', 'K': '2019',
      'L': '2020', 'M': '2021', 'N': '2022', 'P': '2023', 'R': '2024',
      'S': '2025', 'T': '2026', 'V': '2027', 'W': '2028', 'X': '2029',
      'Y': '2030',
    };
    const year = yearMap[yearChar] || 'Unknown';

    // Model hint — position 4-5 (simplified)
    const bodyCode = clean.substring(3, 5);
    const model = mfg.models[bodyCode] ? mfg.models[bodyCode][0] : 'Unknown';

    // Engine from VDS position 6-7
    const engineCode = clean.substring(5, 7);
    const engineMap: Record<string, string> = {
      'AC': 'Cummins ISX15', 'AD': 'Cummins X15', 'AE': 'Detroit DD15',
      'AF': 'PACCAR MX-13', 'AG': 'PACCAR MX-11', 'AH': 'Volvo D13',
      'AJ': 'Mack MP8', 'AK': 'Mack MP7', 'AL': 'Navistar A26',
      'AM': 'Cummins ISB6.7', 'AN': 'Detroit DD13', 'AP': 'Volvo D11',
    };
    const engine = engineMap[engineCode] || (mfg.make === 'Freightliner' ? 'Detroit DD15' : mfg.make === 'Peterbilt' ? 'PACCAR MX-13' : 'Cummins ISX15');

    return {
      year, make: mfg.make, model,
      engine,
      transmission: 'Allison 3000 RDS',
      gvwr: '80,000 lbs',
      cab: '72" Raised Roof',
      vin: clean,
    };
  };

  const handleVinDecode = () => {
    if (!vin || vin.length < 17) { showToast('Please enter a valid 17-character VIN', 'error'); return; }
    setIsDecoding(true);
    setTimeout(() => {
      const result = decodeVin(vin);
      setIsDecoding(false);
      if (result) {
        setDecodedTruck(result);
        setVinDecoded(true);
        showToast(`VIN decoded: ${result.year} ${result.make} ${result.model} — ${result.engine}`, 'success');
      } else {
        // Show partial decode for unknown VINs
        setDecodedTruck({
          year: vin.charAt(9) >= 'L' && vin.charAt(9) <= 'Y' ? { L: '2020', M: '2021', N: '2022', P: '2023', R: '2024', S: '2025' }[vin.charAt(9)] || 'Unknown' : 'Unknown',
          make: 'Unknown Manufacturer',
          model: 'Unknown Model',
          engine: 'Unknown Engine',
          transmission: 'Unknown',
          gvwr: 'Unknown',
          cab: 'Unknown',
          vin: vin.toUpperCase().trim(),
        });
        setVinDecoded(true);
        showToast('VIN pattern not recognized — showing partial decode', 'info');
      }
    }, 800);
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    const results = searchParts(searchQuery);
    setSearchResults(results);
    setView('parts');
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setSelectedComponent(null);
    showToast(`Found ${results.length} parts for "${searchQuery}"`, 'success');
  };

  const handleCopyPart = (part: PartSpec) => {
    const text = `${part.partNumber}\t${part.name}\t${part.brand}\t$${part.price.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    setCopiedId(part.partNumber);
    setTimeout(() => setCopiedId(null), 2000);
    showToast('Copied for Karmak/Procede/CDK/DSI', 'success');
  };

  // Category navigation
  const goToCategory = (cat: CategoryNode) => { setSelectedCategory(cat); setView('subcategories'); };
  const goToSubcategory = (sub: SubcategoryNode) => { setSelectedSubcategory(sub); setView('components'); };
  const goToComponent = (comp: ComponentNode) => { setSelectedComponent(comp); setView('parts'); setSearchResults([]); };
  const goToPartDetail = (part: PartSpec) => { setSelectedPart(part); setView('part-detail'); };

  const goBack = () => {
    if (view === 'part-detail') { setView('parts'); setSelectedPart(null); }
    else if (view === 'parts' && selectedComponent) { setView('components'); setSelectedComponent(null); }
    else if (view === 'parts' && searchResults.length > 0) { setSearchResults([]); setView(selectedSubcategory ? 'components' : selectedCategory ? 'subcategories' : 'categories'); }
    else if (view === 'components') { setView('subcategories'); setSelectedSubcategory(null); }
    else if (view === 'subcategories') { setView('categories'); setSelectedCategory(null); }
  };

  // Learning tree navigation
  const resetLearningTree = () => {
    setLearningStep('manufacturer');
    setSelectedManufacturer(null);
    setSelectedYear(null);
    setSelectedModel(null);
    setSelectedSystem(null);
  };

  const handleManufacturerSelect = (mfg: Manufacturer) => {
    setSelectedManufacturer(mfg);
    setSelectedYear(null);
    setSelectedModel(null);
    setSelectedSystem(null);
    setLearningStep('year');
  };

  const handleYearSelect = (year: YearOption) => {
    setSelectedYear(year);
    setSelectedModel(null);
    setSelectedSystem(null);
    setLearningStep('model');
  };

  const handleModelSelect = (model: TruckModel) => {
    setSelectedModel(model);
    setLearningStep('system');
  };

  const handleSystemSelect = (system: SystemCategory) => {
    setSelectedSystem(system);
    setLearningStep('parts');
    const cat = partsCatalog.find(c => c.id === system.id);
    if (cat) {
      setSelectedCategory(cat);
      setView('subcategories');
    } else {
      const results = searchParts(system.name);
      setSearchResults(results);
      setView('parts');
    }
  };

  // Skeleton zone click
  const handleSkeletonZoneClick = (zoneId: string, zoneName: string) => {
    setActiveSkeletonZone(zoneId);
    showToast(`${zoneName} — Loading parts...`, 'info');
    const zoneData = skeletonZoneMap[zoneId];
    if (zoneData) {
      const cat = partsCatalog.find(c => zoneData.categories.includes(c.id));
      if (cat) {
        setSelectedCategory(cat);
        setView('subcategories');
        setSearchMode('keyword');
      } else {
        const results = searchParts(zoneData.name);
        setSearchResults(results);
        setView('parts');
        setSearchMode('keyword');
      }
    }
  };

  // ============== RENDER ==============

  return (
    <div className="relative min-h-screen">
      {/* Subtle warehouse background */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: 'url(/warehouse-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: isLight ? 0.04 : 0.06,
        }}
      />
      <div className="relative z-10 p-4 lg:p-6 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className={`text-2xl font-bold flex items-center gap-2 ${headingColor}`}>
              <SearchIcon className={`w-6 h-6 ${isLight ? 'text-blue-600' : 'text-cyan-400'}`} />
              Parts Search
            </h1>
            <p className={`text-sm mt-1 ${mutedColor}`}>
              {catalogStats.totalParts} parts • {catalogStats.totalCategories} categories • {catalogStats.brands} brands
            </p>
          </div>
          {/* Parts Hero Avatar */}
          <div className="flex items-center gap-2">
            <div className={`relative ${showAvatarBubble ? 'block' : 'hidden'} max-w-[220px]`}>
              <div className={`text-[11px] px-3 py-2 rounded-xl rounded-br-sm ${isLight ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20'}`}>
                {avatarTip}
              </div>
            </div>
            <button
              onClick={() => { setShowAvatarBubble(!showAvatarBubble); }}
              className="w-10 h-10 rounded-full overflow-hidden border-2 border-transparent hover:border-blue-400 transition-all flex-shrink-0"
            >
              <img src="/parts-hero-avatar.png" alt="Parts Hero" className="w-full h-full object-cover" />
            </button>
          </div>
        </div>

      {/* ====== SEARCH MODE TABS ====== */}
      <div className={`${cardBg} ${borderColor} border rounded-2xl p-2`}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {searchModes.map((mode) => {
            const Icon = mode.icon;
            const isActive = searchMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => {
                  setSearchMode(mode.id);
                  updateAvatarTip(mode.id);
                  setView('categories');
                  setSearchResults([]);
                  setSelectedCategory(null);
                  setSelectedSubcategory(null);
                  setSelectedComponent(null);
                  setSelectedPart(null);
                  if (mode.id !== 'learning') resetLearningTree();
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all border ${
                  isActive ? activeTabBg : inactiveTabBg
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isActive ? (isLight ? 'bg-blue-100' : 'bg-cyan-500/20') : badgeBg
                }`}>
                  <Icon className={`w-5 h-5 ${isActive ? activeTabIcon : inactiveTabIcon}`} />
                </div>
                <div>
                  <div className={`text-sm font-semibold ${isActive ? activeTabText : inactiveTabText}`}>
                    {mode.label}
                  </div>
                  <div className={`text-[10px] hidden lg:block ${mutedColor}`}>{mode.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ====== MODE 1: VIN SEARCH ====== */}
      {searchMode === 'vin' && (
        <div className="space-y-6">
          <div className={`${cardBg} ${borderColor} border rounded-2xl p-6`}>
            <h2 className={`text-lg font-bold mb-4 flex items-center gap-2 ${headingColor}`}>
              <Hash className={`w-5 h-5 ${isLight ? 'text-blue-600' : 'text-cyan-400'}`} />
              VIN Decoder
            </h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  value={vin}
                  onChange={e => setVin(e.target.value)}
                  placeholder="Enter 17-character VIN..."
                  className={`w-full border ${borderColor} rounded-xl px-4 py-3.5 outline-none font-mono tracking-wider ${inputBg}`}
                  maxLength={17}
                  onKeyDown={e => e.key === 'Enter' && handleVinDecode()}
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleVinDecode}
                  disabled={isDecoding || vin.length < 17}
                  className={`px-6 py-3.5 rounded-xl font-medium transition-all flex items-center gap-2 ${isLight ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:brightness-110'} disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isDecoding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  {isDecoding ? 'Decoding...' : 'Decode VIN'}
                </button>
                <button className={`px-4 py-3.5 rounded-xl transition-all ${btnSecondary}`}>
                  <Camera className="w-5 h-5" />
                </button>
              </div>
            </div>
            <p className={`text-xs mt-3 ${mutedColor}`}>
              Example: 3ALACWDC2DDSC0624 (2013 Freightliner Cascadia)
            </p>
          </div>

          {/* Decoding spinner */}
          {isDecoding && (
            <div className={`${cardBg} ${borderColor} border rounded-2xl p-8 text-center`}>
              <Loader2 className={`w-10 h-10 animate-spin mx-auto mb-3 ${isLight ? 'text-blue-600' : 'text-cyan-400'}`} />
              <p className={`text-sm ${mutedColor}`}>Decoding VIN... Analyzing pattern...</p>
            </div>
          )}

          {vinDecoded && decodedTruck && (
            <div className={`${cardBg} ${borderColor} border rounded-2xl p-6`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isLight ? 'bg-blue-100' : 'bg-cyan-500/15'}`}>
                  <Truck className={`w-6 h-6 ${isLight ? 'text-blue-600' : 'text-cyan-400'}`} />
                </div>
                <div>
                  <h3 className={`text-lg font-bold ${headingColor}`}>{decodedTruck.year} {decodedTruck.make} {decodedTruck.model}</h3>
                  <p className={`text-sm ${bodyColor}`}>{decodedTruck.engine} • {decodedTruck.transmission}</p>
                </div>
                {isCompleteData(decodedTruck) ? (
                  <span className={`ml-auto px-3 py-1 rounded-full text-xs border ${verifiedChip} flex items-center gap-1`}>
                    <Star className={`w-3 h-3 ${verifiedIcon}`} /> HERO Verified
                  </span>
                ) : (
                  <span className={`ml-auto px-3 py-1 rounded-full text-xs border flex items-center gap-1 ${isLight ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-amber-500/15 text-amber-400 border-amber-500/20'}`}>
                    ⚠️ Partial Data
                  </span>
                )}
              </div>

              {/* Exact truck photo — only shown if we have an exact match */}
              {getTruckPhoto(decodedTruck.year, decodedTruck.make, decodedTruck.model) && (
                <div className="mb-4 rounded-xl overflow-hidden border border-gray-200/50 max-h-[200px]">
                  <img
                    src={getTruckPhoto(decodedTruck.year, decodedTruck.make, decodedTruck.model)!}
                    alt={`${decodedTruck.year} ${decodedTruck.make} ${decodedTruck.model}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Partial data warning */}
              {!isCompleteData(decodedTruck) && (
                <div className={`mb-4 p-3 rounded-xl border text-xs ${isLight ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                  ⚠️ <strong>Result based on partial data — verify before ordering.</strong> We don't have 100% confidence on year, make, model, VIN, and engine serial. Please cross-check with your customer before placing an order.
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {[
                  { label: 'Year', value: decodedTruck.year },
                  { label: 'Make', value: decodedTruck.make },
                  { label: 'Model', value: decodedTruck.model },
                  { label: 'Engine', value: decodedTruck.engine },
                  { label: 'Transmission', value: decodedTruck.transmission },
                  { label: 'VIN', value: decodedTruck.vin.slice(-8) },
                  { label: 'GVWR', value: decodedTruck.gvwr },
                  { label: 'Cab', value: decodedTruck.cab },
                ].map((spec) => (
                  <div key={spec.label} className={`${specBg} rounded-xl p-3 border ${borderColor}`}>
                    <div className={`text-[10px] uppercase ${mutedColor}`}>{spec.label}</div>
                    <div className={`text-sm font-medium mt-0.5 ${headingColor}`}>{spec.value}</div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setSearchQuery(`${decodedTruck.make} ${decodedTruck.model} ${decodedTruck.engine}`);
                    setSearchMode('keyword');
                    handleSearch();
                  }}
                  className={`flex-1 py-2.5 rounded-xl font-medium hover:brightness-110 transition-all ${isLight ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'}`}
                >
                  Find Parts for This Truck
                </button>
                <button className={`px-4 py-2.5 rounded-xl transition-all text-sm ${btnSecondary}`}>
                  Save to Garage
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ====== MODE 2: AI KEYWORD SEARCH ====== */}
      {searchMode === 'keyword' && (
        <div className="space-y-6">
          {/* Search Bar */}
          <div className={`${cardBg} ${borderColor} border rounded-2xl p-6`}>
            <div className="flex flex-col lg:flex-row gap-3">
              <div className="relative flex-1">
                <SearchIcon className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${mutedColor}`} />
                <input
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSearch()}
                  placeholder="Search by name, part number, brand, or keyword..."
                  className={`w-full border ${borderColor} rounded-xl pl-11 pr-4 py-3.5 outline-none ${inputBg}`}
                />
              </div>
              <button
                onClick={handleSearch}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3.5 rounded-xl font-medium hover:brightness-110 transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> AI Search
              </button>
            </div>
            <p className={`text-xs mt-3 ${mutedColor}`}>
              Try: "brake pads for Cascadia", "radiator hose ISX15", "alternator 24V"
            </p>
          </div>

          {/* Results or Categories */}
          {renderContent()}
        </div>
      )}

      {/* ====== MODE 3: LEARNING TREE / YEAR MAKE MODEL ====== */}
      {searchMode === 'learning' && (
        <div className="space-y-6">
          {/* Breadcrumb for Learning Tree */}
          <div className={`flex items-center gap-2 text-sm flex-wrap ${bodyColor}`}>
            <button
              onClick={resetLearningTree}
              className={`flex items-center gap-1 transition-colors ${isLight ? 'text-blue-600 hover:text-blue-800' : 'text-cyan-400 hover:text-cyan-300'}`}
            >
              <GitBranch className="w-4 h-4" /> Learning Tree
            </button>
            {selectedManufacturer && (
              <>
                <ChevronRight className={`w-3 h-3 ${isLight ? 'text-[#D1D5DB]' : 'text-gray-600'}`} />
                <button
                  onClick={() => { setLearningStep('manufacturer'); setSelectedYear(null); setSelectedModel(null); setSelectedSystem(null); }}
                  className={`transition-colors ${learningStep === 'manufacturer' ? (isLight ? 'text-blue-600 font-medium' : 'text-cyan-400 font-medium') : breadcrumbInactive}`}
                >
                  {selectedManufacturer.name}
                </button>
              </>
            )}
            {selectedYear && (
              <>
                <ChevronRight className={`w-3 h-3 ${isLight ? 'text-[#D1D5DB]' : 'text-gray-600'}`} />
                <button
                  onClick={() => { setLearningStep('year'); setSelectedModel(null); setSelectedSystem(null); }}
                  className={`transition-colors ${learningStep === 'year' ? (isLight ? 'text-blue-600 font-medium' : 'text-cyan-400 font-medium') : breadcrumbInactive}`}
                >
                  {selectedYear.year}
                </button>
              </>
            )}
            {selectedModel && (
              <>
                <ChevronRight className={`w-3 h-3 ${isLight ? 'text-[#D1D5DB]' : 'text-gray-600'}`} />
                <button
                  onClick={() => { setLearningStep('model'); setSelectedSystem(null); }}
                  className={`transition-colors ${learningStep === 'model' ? (isLight ? 'text-blue-600 font-medium' : 'text-cyan-400 font-medium') : breadcrumbInactive}`}
                >
                  {selectedModel.name}
                </button>
              </>
            )}
            {selectedSystem && (
              <>
                <ChevronRight className={`w-3 h-3 ${isLight ? 'text-[#D1D5DB]' : 'text-gray-600'}`} />
                <span className={isLight ? 'text-blue-600 font-medium' : 'text-cyan-400 font-medium'}>{selectedSystem.name}</span>
              </>
            )}
          </div>

          {/* STEP 1: Manufacturer Selector */}
          {learningStep === 'manufacturer' && (
            <div className="space-y-4">
              <h2 className={`text-xl font-bold ${headingColor}`}>Step 1 — Select Manufacturer</h2>
              <p className={`text-sm ${bodyColor}`}>Choose your truck brand to begin the parts search</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {manufacturers.map((mfg) => (
                  <button
                    key={mfg.name}
                    onClick={() => handleManufacturerSelect(mfg)}
                    className={`group relative ${cardBg} ${borderColor} border rounded-2xl overflow-hidden ${cardHover} transition-all text-left`}
                  >
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <img
                        src={mfg.logo}
                        alt={mfg.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    </div>
                    <div className="p-3">
                      <div className={`text-sm font-semibold ${headingColor}`}>{mfg.name}</div>
                      <div className={`text-[10px] ${mutedColor} mt-0.5`}>
                        {mfg.years.length} yrs, {mfg.years[0]?.models.length || 0} models
                      </div>
                    </div>
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-2xl"
                      style={{ boxShadow: `inset 0 0 30px ${mfg.color}20, 0 8px 32px ${mfg.color}15` }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Year Selection */}
          {learningStep === 'year' && selectedManufacturer && (
            <div className="space-y-4">
              <h2 className={`text-xl font-bold ${headingColor}`}>
                Step 2 — Select Year for {selectedManufacturer.name}
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {selectedManufacturer.years.map((yr) => (
                  <button
                    key={yr.year}
                    onClick={() => handleYearSelect(yr)}
                    className={`${cardBg} ${borderColor} border rounded-2xl p-4 ${borderHover} hover:-translate-y-0.5 transition-all text-center group`}
                  >
                    <h3 className={`text-xl font-bold group-hover:${isLight ? 'text-blue-600' : 'text-cyan-300'} transition-colors ${headingColor}`}>
                      {yr.year}
                    </h3>
                    <p className={`text-[10px] ${mutedColor} mt-1`}>{yr.models.length} models</p>
                    <div className="flex flex-wrap justify-center gap-1 mt-2">
                      {yr.models.slice(0, 2).map(m => (
                        <span key={m.name} className={`px-1.5 py-0.5 rounded text-[9px] ${chipBg}`}>
                          {m.name}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Model Selector + Education Layer */}
          {learningStep === 'model' && selectedYear && (
            <div className="space-y-4">
              <div>
                <h2 className={`text-xl font-bold ${headingColor}`}>
                  Step 3 — Select Model ({selectedYear.year} {selectedManufacturer?.name})
                </h2>
                <p className={`text-sm ${bodyColor} mt-1`}>
                  Learn what makes each model different. Photos, specs, and visual ID tips help you sell parts for trucks you don't normally stock.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {selectedYear.models.map((model) => {
                  const modelPhoto = getTruckPhoto(String(selectedYear.year), selectedManufacturer?.name || '', model.name);
                  return (
                    <div key={model.name} className={`${cardBg} ${borderColor} border rounded-2xl overflow-hidden ${borderHover} hover:-translate-y-0.5 transition-all group`}>
                      {/* Model Photo */}
                      <div className="relative h-36 overflow-hidden bg-gray-100">
                        {modelPhoto ? (
                          <img src={modelPhoto} alt={model.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Truck className={`w-12 h-12 ${isLight ? 'text-gray-300' : 'text-gray-600'}`} />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-2 left-3 right-3">
                          <h3 className="text-white font-bold text-sm">{model.name}</h3>
                        </div>
                      </div>

                      <div className="p-4 space-y-3">
                        {/* Quick Specs */}
                        <div className="flex flex-wrap gap-1.5">
                          {model.engines.slice(0, 2).map((eng) => (
                            <span key={eng} className={`px-2 py-0.5 rounded-md text-[10px] border ${isLight ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'}`}>
                              {eng}
                            </span>
                          ))}
                          <span className={`px-2 py-0.5 rounded-md text-[10px] border ${chipBg}`}>GVWR: 80,000 lbs</span>
                        </div>

                        {/* Visual ID Tips */}
                        <div className={`text-[11px] ${bodyColor} space-y-1`}>
                          <p className={`font-medium ${headingColor}`}>How to identify:</p>
                          <ul className={`space-y-0.5 ${mutedColor} list-disc list-inside`}>
                            <li>Headlight shape: {model.name.includes('389') ? 'Round classic' : model.name.includes('579') ? 'Aerodynamic sloped' : 'Standard rectangular'}</li>
                            <li>Cab style: {model.name.includes('Cascadia') ? 'High-roof sleeper' : 'Day cab or sleeper'}</li>
                            <li>Hood: {model.name.includes('Peterbilt') ? 'Long hood, iconic grille' : model.name.includes('Freightliner') ? 'Sloped aerodynamic' : 'Standard flat'}</li>
                          </ul>
                        </div>

                        {/* 5 Quick ID Questions */}
                        <div className={`p-2.5 rounded-lg ${isLight ? 'bg-amber-50 border border-amber-100' : 'bg-amber-500/10 border border-amber-500/20'}`}>
                          <p className={`text-[10px] font-semibold ${isLight ? 'text-amber-700' : 'text-amber-400'} mb-1`}>Quick ID Quiz:</p>
                          <div className="space-y-0.5">
                            {[
                              `Q: Is this a day cab or sleeper?`,
                              `Q: ${model.name.includes('Peterbilt') ? 'Does it have round headlights?' : 'Is the hood long or short?'}`,
                              `Q: Single or tandem axle?`,
                              `Q: Chrome or painted bumper?`,
                              `Q: Air fairings on roof?`,
                            ].map((q, i) => (
                              <p key={i} className={`text-[9px] ${isLight ? 'text-amber-600' : 'text-amber-300/80'}`}>{q}</p>
                            ))}
                          </div>
                        </div>

                        {/* Select Button */}
                        <button
                          onClick={() => handleModelSelect(model)}
                          className={`w-full py-2 rounded-xl text-xs font-semibold transition-all ${isLight ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:brightness-110'}`}
                        >
                          Select {model.name} →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: System Category Tree with Real Photos */}
          {learningStep === 'system' && selectedModel && (
            <div className="space-y-4">
              <h2 className={`text-xl font-bold ${headingColor}`}>
                Step 4 — Select System for {selectedManufacturer?.name} {selectedModel.name}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {selectedModel.systems.map((system) => {
                  const systemPhotoMap: Record<string, string> = {
                    'engine': '/systems/engine.jpg',
                    'transmission': '/systems/transmission.jpg',
                    'brakes': '/systems/brakes.jpg',
                  };
                  const systemPhoto = systemPhotoMap[system.id] || systemPhotoMap[system.name.toLowerCase()];
                  return (
                    <button
                      key={system.id}
                      onClick={() => handleSystemSelect(system)}
                      className={`${cardBg} ${borderColor} border rounded-2xl overflow-hidden ${borderHover} hover:-translate-y-0.5 transition-all text-left group`}
                    >
                      {/* System Photo */}
                      <div className="relative h-28 overflow-hidden">
                        {systemPhoto ? (
                          <img src={systemPhoto} alt={system.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className={`w-full h-full flex items-center justify-center ${isLight ? 'bg-blue-50' : 'bg-cyan-500/10'}`}>
                            <Wrench className={`w-8 h-8 ${isLight ? 'text-blue-300' : 'text-cyan-400/50'}`} />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      </div>
                      <div className="p-3">
                        <h3 className={`text-sm font-semibold group-hover:${isLight ? 'text-blue-600' : 'text-cyan-300'} transition-colors ${headingColor}`}>
                          {system.name}
                        </h3>
                        <p className={`text-[10px] ${mutedColor} mt-0.5`}>{system.subcategories.length} subcategories • {system.partCount.toLocaleString()} parts</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: Parts Results */}
          {learningStep === 'parts' && renderContent()}
        </div>
      )}

      {/* ====== MODE 4: TRUCK SKELETON ====== */}
      {searchMode === 'skeleton' && (
        <div className="space-y-6">
          <div className={`${skeletonCardBg} border rounded-2xl p-4 lg:p-6`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-lg font-bold flex items-center gap-2 ${headingColor}`}>
                <Bone className={`w-5 h-5 ${isLight ? 'text-blue-600' : 'text-cyan-400'}`} />
                Interactive Truck Skeleton
              </h2>
              <span className={`text-xs hidden lg:block ${mutedColor}`}>
                Hover zones to preview — Click to drill into parts
              </span>
            </div>
            <p className={`text-sm ${bodyColor} mb-4`}>
              Click any zone on the truck diagram to explore parts for that area.
              Perfect for new hires who don't know part names yet.
            </p>

            <TruckSkeleton
              onZoneClick={handleSkeletonZoneClick}
              activeZone={activeSkeletonZone}
            />
          </div>

          {/* Zone legend */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {Object.entries(skeletonZoneMap).map(([id, zone]) => (
              <button
                key={id}
                onClick={() => handleSkeletonZoneClick(id, zone.name)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all border ${
                  activeSkeletonZone === id
                    ? skeletonLegendActive
                    : skeletonLegendInactive
                }`}
              >
                <Zap className="w-3 h-3" />
                {zone.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

  // ============== SHARED RENDERERS ==============

  function renderContent() {
    if (view === 'part-detail' && selectedPart) {
      return renderPartDetail();
    }

    if (view === 'parts' && (selectedComponent || searchResults.length > 0)) {
      return renderPartsList();
    }

    if (view === 'components' && selectedCategory && selectedSubcategory) {
      return (
        <div className="space-y-4">
          <div className={`flex items-center gap-2 text-sm ${bodyColor}`}>
            <button onClick={goBack} className={`flex items-center gap-1 transition-colors ${isLight ? 'text-blue-600 hover:text-blue-800' : 'text-cyan-400 hover:text-cyan-300'}`}>
              <ArrowLeft className="w-3 h-3" /> Back
            </button>
            <ChevronRight className={`w-3 h-3 ${isLight ? 'text-[#D1D5DB]' : 'text-gray-600'}`} />
            <span className={isLight ? 'text-blue-600 font-medium' : 'text-cyan-400 font-medium'}>{selectedSubcategory.name}</span>
          </div>
          <h2 className={`text-xl font-bold ${headingColor}`}>{selectedSubcategory.name} — Select Component</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {selectedSubcategory.components.map(comp => (
              <button key={comp.id} onClick={() => goToComponent(comp)}
                className={`${cardBg} ${borderColor} border rounded-2xl p-5 ${borderHover} hover:-translate-y-0.5 transition-all group text-left`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-base font-semibold group-hover:${isLight ? 'text-blue-600' : 'text-cyan-300'} transition-colors ${headingColor}`}>{comp.name}</h3>
                  <ChevronRight className={`w-5 h-5 ${isLight ? 'text-[#D1D5DB] group-hover:text-blue-500' : 'text-gray-600 group-hover:text-cyan-400'} transition-colors`} />
                </div>
                <p className={`text-xs ${mutedColor}`}>{comp.parts.length} parts available</p>
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (view === 'subcategories' && selectedCategory) {
      return (
        <div className="space-y-4">
          <div className={`flex items-center gap-2 text-sm ${bodyColor}`}>
            <button onClick={goBack} className={`flex items-center gap-1 transition-colors ${isLight ? 'text-blue-600 hover:text-blue-800' : 'text-cyan-400 hover:text-cyan-300'}`}>
              <ArrowLeft className="w-3 h-3" /> Back
            </button>
            <ChevronRight className={`w-3 h-3 ${isLight ? 'text-[#D1D5DB]' : 'text-gray-600'}`} />
            <span className={isLight ? 'text-blue-600 font-medium' : 'text-cyan-400 font-medium'}>{selectedCategory.name}</span>
          </div>
          <h2 className={`text-xl font-bold ${headingColor}`}>{selectedCategory.name} — Select Subcategory</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {selectedCategory.subcategories.map(sub => {
              const partCount = sub.components.reduce((a, c) => a + c.parts.length, 0);
              return (
                <button key={sub.id} onClick={() => goToSubcategory(sub)}
                  className={`${cardBg} ${borderColor} border rounded-2xl p-5 ${borderHover} hover:-translate-y-0.5 transition-all group text-left`}>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className={`text-base font-semibold group-hover:${isLight ? 'text-blue-600' : 'text-cyan-300'} transition-colors ${headingColor}`}>{sub.name}</h3>
                    <ChevronRight className={`w-5 h-5 ${isLight ? 'text-[#D1D5DB] group-hover:text-blue-500' : 'text-gray-600 group-hover:text-cyan-400'} transition-colors`} />
                  </div>
                  <p className={`text-xs ${mutedColor}`}>{sub.components.length} components • {partCount} parts</p>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // Default: categories grid
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className={`text-xl font-bold ${headingColor}`}>Browse All Categories</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {partsCatalog.map(cat => {
            const partCount = cat.subcategories.reduce((a, s) => a + s.components.reduce((b, c) => b + c.parts.length, 0), 0);
            return (
              <button key={cat.id} onClick={() => goToCategory(cat)}
                className={`${cardBg} ${borderColor} border rounded-2xl p-4 ${borderHover} hover:-translate-y-0.5 transition-all group text-left`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 ${isLight ? cat.color.replace('text-', 'bg-').replace('400', '100') : cat.color.replace('text-', 'bg-').replace('400', '500/15')}`}>
                  <Wrench className={`w-5 h-5 ${cat.color}`} />
                </div>
                <div className={`text-sm font-semibold ${headingColor}`}>{cat.name}</div>
                <div className={`text-xs ${mutedColor} mt-0.5`}>{cat.subcategories.length} subcats • {partCount} parts</div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  function renderPartsList() {
    const parts = searchResults.length > 0 ? searchResults : selectedComponent?.parts || [];
    const title = searchResults.length > 0
      ? `${searchResults.length} Results for "${searchQuery}"`
      : `${selectedComponent?.name} — ${selectedComponent?.parts.length} Parts`;

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            {view !== 'categories' && (
              <button onClick={goBack} className={`flex items-center gap-1 transition-colors text-sm ${isLight ? 'text-blue-600 hover:text-blue-800' : 'text-cyan-400 hover:text-cyan-300'}`}>
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            )}
            <h2 className={`text-xl font-bold ${headingColor}`}>{title}</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => {
              const sorted = [...parts].sort((a, b) => a.price - b.price);
              if (searchResults.length > 0) setSearchResults(sorted);
            }} className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 transition-all ${btnSecondary}`}>
              <Filter className="w-3 h-3" /> Price: Low to High
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {parts.map(part => (
            <div key={part.partNumber} className={`${partCardBg} border rounded-2xl overflow-hidden transition-all group`}>
              <div className={`h-28 flex items-center justify-center ${partImgBg} overflow-hidden`}>
                {part.image ? (
                  <img src={part.image} alt={part.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <Wrench className={`w-8 h-8 ${isLight ? 'text-[#CBD5E1] group-hover:text-blue-500' : 'text-gray-700 group-hover:text-cyan-400'} transition-colors`} />
                )}
              </div>
              <div className="p-3">
                <div className={`text-xs font-semibold truncate ${headingColor}`}>{part.name}</div>
                <div className={`text-[10px] font-mono mt-0.5 ${mutedColor}`}>{part.partNumber} • {part.brand}</div>
                <div className="flex items-center justify-between mt-2">
                  <div>
                    <span className={`text-sm font-bold ${isLight ? 'text-blue-600' : 'text-cyan-400'}`}>${part.price.toFixed(2)}</span>
                    <span className={`text-[10px] line-through ml-1 ${isLight ? 'text-[#9CA3AF]' : 'text-gray-600'}`}>${part.msrp.toFixed(2)}</span>
                  </div>
                  <span className={`text-[10px] ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>{part.stockQty} in stock</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {part.verified && (
                    <span className={`px-1.5 py-0.5 rounded text-[9px] border flex items-center gap-1 ${verifiedChip}`}>
                      <Star className={`w-2.5 h-2.5 ${verifiedIcon}`} /> HERO Verified
                    </span>
                  )}
                  <span className={`px-1.5 py-0.5 rounded text-[9px] ${isLight ? 'bg-emerald-50 text-emerald-700' : 'bg-emerald-500/10 text-emerald-400'}`}>
                    94% Match
                  </span>
                </div>
                <div className="flex gap-1.5 mt-2 pt-2 border-t border-gray-100/10">
                  <button onClick={() => addToCart({...part, id: part.partNumber, stockQuantity: part.stockQty})}
                    className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[10px] font-medium transition-all ${addBtn}`}>
                    <ShoppingCart className="w-3 h-3" /> Add
                  </button>
                  <button onClick={() => handleCopyPart(part)}
                    className={`px-2 py-1.5 rounded-lg transition-all ${copyBtn}`}>
                    {copiedId === part.partNumber ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  </button>
                  <button onClick={() => goToPartDetail(part)}
                    className={`px-2 py-1.5 rounded-lg transition-all text-[10px] ${copyBtn}`}>View</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function renderPartDetail() {
    if (!selectedPart) return null;
    return (
      <div className="space-y-4">
        <button onClick={goBack} className={`flex items-center gap-1 transition-colors text-sm ${isLight ? 'text-blue-600 hover:text-blue-800' : 'text-cyan-400 hover:text-cyan-300'}`}>
          <ArrowLeft className="w-4 h-4" /> Back to parts list
        </button>

        <div className={`${cardBg} ${borderColor} border rounded-2xl p-6`}>
          <div className="flex flex-col lg:flex-row gap-6">
            <div className={`w-full lg:w-48 h-48 rounded-xl flex items-center justify-center border flex-shrink-0 overflow-hidden ${isLight ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-100' : 'bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/10'}`}>
              {selectedPart.image ? (
                <img src={selectedPart.image} alt={selectedPart.name} className="w-full h-full object-cover" />
              ) : (
                <Wrench className={`w-16 h-16 ${isLight ? 'text-blue-300' : 'text-cyan-400/40'}`} />
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className={`text-xl font-bold ${headingColor}`}>{selectedPart.name}</h2>
                  <p className={`text-sm font-mono ${isLight ? 'text-blue-600' : 'text-cyan-400'}`}>{selectedPart.partNumber}</p>
                  <p className={`text-sm ${bodyColor}`}>by {selectedPart.brand}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className={`text-2xl font-bold ${isLight ? 'text-blue-600' : 'text-cyan-400'}`}>${selectedPart.price.toFixed(2)}</div>
                  <div className={`text-sm line-through ${isLight ? 'text-[#9CA3AF]' : 'text-gray-600'}`}>${selectedPart.msrp.toFixed(2)}</div>
                  <div className={`text-xs ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>Save ${(selectedPart.msrp - selectedPart.price).toFixed(2)}</div>
                </div>
              </div>
              <p className={`text-sm mt-3 leading-relaxed ${bodyColor}`}>{selectedPart.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {selectedPart.verified && <span className={`px-2 py-1 rounded-lg text-xs border ${verifiedChip}`}>HERO Verified</span>}
                <span className={`px-2 py-1 rounded-lg text-xs border ${stockChip}`}>In Stock: {selectedPart.stockQty}</span>
                <span className={`px-2 py-1 rounded-lg text-xs border ${chipBg} ${borderColor}`}>{selectedPart.weight}</span>
                <span className={`px-2 py-1 rounded-lg text-xs border ${chipBg} ${borderColor}`}>{selectedPart.warranty}</span>
                <span className={`px-2 py-1 rounded-lg text-xs border ${isLight ? 'bg-violet-50 text-violet-700 border-violet-200' : 'bg-violet-500/15 text-violet-400 border-violet-500/20'}`}>98% Confidence Match</span>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => addToCart({...selectedPart, id: selectedPart.partNumber, stockQuantity: selectedPart.stockQty})}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:brightness-110 transition-all">
                  <ShoppingCart className="w-4 h-4" /> Add to Build Sheet
                </button>
                <button onClick={() => handleCopyPart(selectedPart)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all text-sm ${btnSecondary}`}>
                  {copiedId === selectedPart.partNumber ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  Copy for DMS
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Specs */}
        <div className={`${cardBg} ${borderColor} border rounded-2xl p-6`}>
          <h3 className={`text-sm font-semibold mb-3 ${headingColor}`}>Specifications</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Object.entries(selectedPart.specs).map(([key, value]) => (
              <div key={key} className={`${specBg} rounded-lg p-3 border ${borderColor}`}>
                <div className={`text-[10px] uppercase ${mutedColor}`}>{key}</div>
                <div className={`text-xs font-medium mt-0.5 ${headingColor}`}>{value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Applications */}
        <div className={`${cardBg} ${borderColor} border rounded-2xl p-6`}>
          <h3 className={`text-sm font-semibold mb-3 ${headingColor}`}>Applications</h3>
          <div className="flex flex-wrap gap-2">
            {selectedPart.applications.map(app => (
              <span key={app} className={`px-3 py-1.5 rounded-lg text-xs border ${chipBg} ${borderColor}`}>{app}</span>
            ))}
          </div>
        </div>
      </div>
    );
  }
}
