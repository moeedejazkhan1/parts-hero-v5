import { useState } from 'react';
import { Link } from 'react-router';
import {
  Search, Truck, Shield, LayoutDashboard, Phone, FileText, Users, ChevronRight, Clock,
  Database, Mail, DollarSign, TrendingUp, Target, Handshake, ExternalLink,
  GraduationCap, BarChart3, Globe, Award, Heart, ArrowLeft, CheckCircle
} from 'lucide-react';
import ContactModal from '@/components/ContactModal';

function BrandLogo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="h-14 px-5 flex items-center justify-center bg-white/[0.04] border border-white/10 rounded-xl hover:border-cyan-500/30 hover:bg-white/[0.08] transition-all">
      <img src={src} alt={alt} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity" />
    </div>
  );
}

export default function About() {
  const [modalType, setModalType] = useState<'call' | 'demo' | 'waitlist' | 'investor' | null>(null);

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-white overflow-x-hidden">
      <ContactModal isOpen={modalType !== null} onClose={() => setModalType(null)} type={modalType || 'call'} />

      {/* Back Button */}
      <Link to="/landing" className="fixed top-4 left-4 z-50 flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors px-3 py-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10">
        <ArrowLeft className="w-4 h-4" /> Back
      </Link>

      {/* HERO */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/hero-truck.jpg" alt="Class 8 Semi Truck" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#0A0F1C]/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C] via-transparent to-[#0A0F1C]/60" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 lg:px-6 text-center">
          <img src="/cj-avatar.png" alt="CJ" className="w-20 h-20 rounded-full border-2 border-cyan-500/40 object-cover mx-auto mb-6 bg-[#0A0F1C]" />
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Truck Parts.</span><br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500">
              Delivered Fast. Sold Smart.
            </span>
          </h1>
          <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto mb-4">
            Built by industry veterans with a combined 100 years of experience — connecting installers, dealers, and their suppliers like never before.
          </p>
          <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-10">ALL MAKES. ALL MODELS.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/login?role=dealer" className="px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-lg transition-all hover:shadow-xl hover:shadow-cyan-500/20 flex items-center gap-2">
              I'm a Dealer <ChevronRight className="w-5 h-5" />
            </Link>
            <Link to="/login?role=manufacturer" className="px-8 py-4 rounded-2xl border border-cyan-500/30 hover:border-cyan-500/60 text-cyan-400 font-semibold text-lg transition-all flex items-center gap-2">
              I'm a Manufacturer <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm">
            <button onClick={() => setModalType('call')} className="text-gray-300 hover:text-white transition-colors flex items-center gap-1">
              <Phone className="w-4 h-4" /> Schedule a Call
            </button>
            <button onClick={() => setModalType('demo')} className="text-gray-300 hover:text-white transition-colors flex items-center gap-1">
              <FileText className="w-4 h-4" /> Request Demo
            </button>
            <button onClick={() => setModalType('waitlist')} className="text-gray-300 hover:text-white transition-colors flex items-center gap-1">
              <Users className="w-4 h-4" /> Join Waitlist
            </button>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 text-center">
            {[
              { value: '$110B+', label: 'North American Aftermarket' },
              { value: '57,451+', label: 'US Customer Locations' },
              { value: '1.5M+', label: 'Parts Cataloged' },
              { value: '<200ms', label: 'Search Speed' },
              { value: '100%', label: 'Verified Data' },
              { value: '2.9M', label: 'Class 8 Trucks on US Roads' },
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <div className="text-2xl lg:text-3xl font-bold text-cyan-400 font-mono">{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">The Problem</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Every day, technicians sit idle waiting for parts. Dealers hunt across multiple suppliers. Manufacturers can't reach the shops that need them. Deliveries take hours or days. Money disappears.
            </p>
            <div className="mt-6 inline-block px-6 py-3 rounded-xl bg-red-500/10 border border-red-500/20">
              <p className="text-red-400 font-bold text-lg">A truck down costs $1,200+ per hour. Minutes matter.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { title: 'HOURS WASTED DAILY', desc: 'Dealers spend hours hunting parts across dozens of disconnected systems. Time that should be spent selling.', image: '/parts-counter.jpg' },
              { title: 'DATA SILOS EVERYWHERE', desc: 'Every manufacturer has a different catalog format. No cross referencing. No single source of truth.', image: '/frustrated-worker.jpg' },
              { title: 'DELIVERY NOT TRACKED', desc: 'Nobody knows where the part is. The customer calls asking. The rep does not know. Everybody is in the dark.', image: '/delivery-driver.jpg' },
            ].map((card, i) => (
              <div key={i} className="relative group overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all">
                <div className="h-48 relative overflow-hidden">
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C] to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2">{card.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-300 leading-relaxed italic">
              "The commercial truck industry is roughly 20 years behind the automotive world when it comes to data management, digital tools, and customer experience. Car dealerships have CRM systems, digital catalogs, online parts ordering, and real-time inventory. Most truck dealers are still working off spreadsheets, phone calls, and printed catalogs. We are not here to point fingers — we are here to close the gap. Fast."
            </p>
          </div>
        </div>
      </section>

      {/* MARKET OPPORTUNITY */}
      <section className="py-20 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-14">The Opportunity</h2>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
            {[
              { num: '$110B+', label: 'North American truck aftermarket' },
              { num: '15,152', label: 'US truck dealerships' },
              { num: '42,299', label: 'US repair shops' },
              { num: '57,451+', label: 'Total addressable market' },
              { num: '2.9M', label: 'Class 8 trucks active' },
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="text-3xl lg:text-4xl font-bold text-cyan-400 font-mono">{item.num}</div>
                <div className="text-sm text-gray-500">{item.label}</div>
              </div>
            ))}
          </div>
          <p className="text-xl font-bold">We only need <span className="text-cyan-400">0.36%</span> market penetration to break even. We're already there.</p>
        </div>
      </section>

      {/* WHAT WE BUILT */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-6">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">What We Built</h2>
            <p className="text-gray-400 max-w-3xl mx-auto text-sm leading-relaxed">
              Training Academy — certify your team. Promotions — manufacturers push deals to dealers. Virtual Garage — customer portal for fleets. Data Services — we clean, grade, and normalize manufacturer data into the industry standard.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
            {[
              { title: 'PARTS HERO', subtitle: 'AI Intelligence', desc: 'VIN decode. Learning tree with real manufacturer logos. 3D rotatable ghost truck skeleton. AI natural language search. All Makes. All Models. Classes 4-8.', image: '/ai-intelligence.jpg' },
              { title: 'DELIVERY HERO', subtitle: 'Live Tracking', desc: 'Real-time delivery intelligence. Every delivery tracked. Every party notified automatically. White labeled. Dealer branded.', image: '/delivery-map.jpg' },
              { title: 'VENDOR VAULT', subtitle: 'Smart Library', desc: '250+ verified parts manufacturers in one secure hub. Green means approved. Yellow means pending. Red means opportunity.', image: '/vendor-vault.jpg' },
              { title: 'COMMAND CENTER', subtitle: 'One Dashboard', desc: 'CRM for inside and outside sales. Training Academy. Promotions. Delivery tracking. Request queue. AI notes. Manager reports.', image: '/command-center.jpg' },
            ].map((mod, i) => (
              <div key={i} className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all group">
                <div className="h-52 relative overflow-hidden">
                  <img src={mod.image} alt={mod.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C] to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold">{mod.title}</h3>
                    <span className="text-xs text-cyan-400 uppercase tracking-wider">{mod.subtitle}</span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{mod.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-white/[0.01]">
        <div className="max-w-5xl mx-auto px-4 lg:px-6 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-14">Three Simple Steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: '01', title: 'Search', desc: 'Find the exact part by VIN, description, or year/make/model. AI finds exact matches instantly.' },
              { num: '02', title: 'Order', desc: 'One click, instant confirmation. No phone calls. No hunting across suppliers.' },
              { num: '03', title: 'Receive', desc: 'Delivered in minutes to hours, not days. Every delivery tracked. Everyone notified.' },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-cyan-400 font-mono">{step.num}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FRIENDS & FAMILY SECTION
      ═══════════════════════════════════════════ */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 lg:px-6">
          <div className="flex items-center gap-4 mb-8 justify-center">
            <img src="/cj-avatar.png" alt="CJ" className="w-16 h-16 rounded-full border-2 border-cyan-500/30 object-cover" />
            <h2 className="text-3xl lg:text-4xl font-bold">For Friends & Family</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { icon: DollarSign, value: '$200K', label: 'My own investment' },
              { icon: Heart, value: '1:1', label: 'Dollar match' },
              { icon: Target, value: '$250K', label: 'Raising in 90 days' },
              { icon: Award, value: '100%', label: 'Full-time focus' },
            ].map((s, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:border-cyan-500/30 transition-all">
                <s.icon className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                <div className="text-xl font-bold font-mono">{s.value}</div>
                <div className="text-xs text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-br from-cyan-500/10 to-emerald-500/5 border border-cyan-500/20 rounded-2xl p-8 space-y-4">
            <p className="text-lg text-gray-300">"I spent <span className="text-white font-bold">20 years</span> inside the heavy truck industry watching this problem get worse every year."</p>
            <p className="text-lg text-gray-300">"I built this platform because I know exactly what is broken and exactly how to fix it."</p>
            <p className="text-lg text-gray-300">"I am investing <span className="text-cyan-400 font-bold">$200,000</span> of my own retirement money."</p>
            <p className="text-lg text-gray-300">"For every dollar you invest I will match it — <span className="text-white font-bold">skin in the game</span>."</p>
            <p className="text-lg text-gray-300">"We are raising <span className="text-cyan-400 font-bold">$250,000</span> in the next 90 days to complete the platform."</p>
            <p className="text-lg text-gray-300 font-semibold">"This is not a hobby. This is my full time job. This is everything."</p>
            <p className="text-lg text-gray-300 italic border-l-2 border-cyan-500/40 pl-4">"You do not need to understand heavy trucks to invest — you need to trust me. And I am asking you to."</p>
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button onClick={() => setModalType('call')} className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition-all flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" /> Schedule a 30 Min Call With Me
              </button>
              <button onClick={() => setModalType('investor')} className="px-6 py-3 rounded-xl border border-white/20 hover:border-white/40 text-white font-semibold transition-all flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" /> Download Investment Overview
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOR DEALERS SECTION
      ═══════════════════════════════════════════ */}
      <section className="py-20 bg-white/[0.01]">
        <div className="max-w-5xl mx-auto px-4 lg:px-6">
          <div className="flex items-center gap-4 mb-8 justify-center">
            <img src="/cj-avatar.png" alt="CJ" className="w-16 h-16 rounded-full border-2 border-cyan-500/30 object-cover" />
            <h2 className="text-3xl lg:text-4xl font-bold">For Dealers</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {[
              { icon: Search, title: 'All Makes. All Models.', desc: 'Freightliner, Peterbilt, Kenworth, Volvo, Mack, Western Star — find any part in under 200ms.' },
              { icon: LayoutDashboard, title: 'Command Center', desc: 'Every request, every delivery, every customer — one screen.' },
              { icon: Truck, title: 'Delivery Hero', desc: 'Automatic dispatch. Everyone notified. No more "where is my part" calls.' },
              { icon: GraduationCap, title: 'Training Academy', desc: 'Certify your team on every make and model. Not just the ones you sell.' },
            ].map((c, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-cyan-500/30 transition-all">
                <c.icon className="w-8 h-8 text-cyan-400 mb-3" />
                <h4 className="font-bold mb-1">{c.title}</h4>
                <p className="text-sm text-gray-400">{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/5 border border-cyan-500/20 rounded-2xl p-8 space-y-4">
            <p className="text-lg text-gray-300">You are an International dealer. 90% of trucks on the road are <span className="text-white font-bold">NOT</span> International. You are leaving money on the table every single day.</p>
            <p className="text-lg text-gray-300">Parts Hero makes you the <span className="text-cyan-400 font-semibold">one stop shop</span> for every truck that rolls into your bay.</p>
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Link to="/login?role=dealer" className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition-all text-center flex items-center justify-center gap-2">
                Launch Platform <ExternalLink className="w-4 h-4" />
              </Link>
              <button onClick={() => setModalType('demo')} className="px-6 py-3 rounded-xl border border-white/20 hover:border-white/40 text-white font-semibold transition-all flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" /> Request a Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOR MANUFACTURERS SECTION
      ═══════════════════════════════════════════ */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 lg:px-6">
          <div className="flex items-center gap-4 mb-8 justify-center">
            <img src="/cj-avatar.png" alt="CJ" className="w-16 h-16 rounded-full border-2 border-cyan-500/30 object-cover" />
            <h2 className="text-3xl lg:text-4xl font-bold">For Manufacturers</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {[
              { icon: Database, title: 'Data Normalization', desc: 'We clean, grade, and normalize your catalog into the industry standard format.' },
              { icon: Shield, title: 'Your Own Vault', desc: 'Your own mini-platform inside OrKa. Marketing, sales, warranty — all in one secure place.' },
              { icon: TrendingUp, title: 'Higher Search Rank', desc: 'The more complete your data, the higher you rank when dealers search All Makes All Models.' },
              { icon: Globe, title: 'Industry Standard', desc: 'We are creating the data standard for the entire heavy truck industry. Be part of it from day one.' },
            ].map((c, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-violet-500/30 transition-all">
                <c.icon className="w-8 h-8 text-violet-400 mb-3" />
                <h4 className="font-bold mb-1">{c.title}</h4>
                <p className="text-sm text-gray-400">{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-br from-violet-500/10 to-purple-500/5 border border-violet-500/20 rounded-2xl p-8 space-y-4">
            <p className="text-lg text-gray-300">Your catalog data is sitting in a format that <span className="text-white font-bold">90% of dealers cannot read, search, or use</span> effectively.</p>
            <p className="text-lg text-gray-300"><span className="text-violet-400 font-semibold">We clean it. We grade it. We normalize it. We make it searchable. We make it findable.</span></p>
            <p className="text-lg text-gray-300">You reach <span className="text-white font-bold">15,000+ dealer locations</span> you have never reached before.</p>
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Link to="/login?role=manufacturer" className="px-6 py-3 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-semibold transition-all text-center flex items-center justify-center gap-2">
                Launch Platform <ExternalLink className="w-4 h-4" />
              </Link>
              <button onClick={() => setModalType('call')} className="px-6 py-3 rounded-xl border border-white/20 hover:border-white/40 text-white font-semibold transition-all flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" /> Schedule a Data Review
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOR INVESTORS / VCs SECTION
      ═══════════════════════════════════════════ */}
      <section className="py-20 bg-white/[0.01]">
        <div className="max-w-5xl mx-auto px-4 lg:px-6">
          <div className="flex items-center gap-4 mb-8 justify-center">
            <img src="/cj-avatar.png" alt="CJ" className="w-16 h-16 rounded-full border-2 border-cyan-500/30 object-cover" />
            <h2 className="text-3xl lg:text-4xl font-bold">For Investors & VCs</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { icon: DollarSign, value: '$110B', label: 'Market size' },
              { icon: Target, value: '<3%', label: 'To $100M company' },
              { icon: Users, value: '57,451+', label: 'Customer locations' },
              { icon: TrendingUp, value: 'M18', label: 'Break even' },
            ].map((s, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:border-cyan-500/30 transition-all">
                <s.icon className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                <div className="text-xl font-bold font-mono">{s.value}</div>
                <div className="text-xs text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/5 border border-cyan-500/20 rounded-2xl p-8 space-y-4">
            <p className="text-xl text-white font-semibold text-center mb-4">A $110B Market. A 20-Year Technology Gap. We're Closing It.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              {[
                { title: 'Proven Founder', desc: '30 years in the industry. $200K of his own money invested. Not a tech bro guessing.' },
                { title: 'Proven Model', desc: 'Already signing dealers and manufacturers through door-to-door sales. No paid ads.' },
                { title: 'Conservative Path', desc: 'Break even month 18, growing aggressively month 24+. Two revenue streams from day one.' },
              ].map((item, i) => (
                <div key={i} className="bg-white/5 rounded-xl p-5 border border-white/10 hover:border-cyan-500/30 transition-all">
                  <h4 className="font-bold text-cyan-400 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="bg-white/[0.03] rounded-xl p-5 border border-white/10">
              <h4 className="font-bold text-white mb-3 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-cyan-400" /> Investment Opportunity</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center"><div className="text-2xl font-bold text-cyan-400 font-mono">$1M</div><div className="text-gray-500">Raising</div></div>
                <div className="text-center"><div className="text-2xl font-bold text-cyan-400 font-mono">$5M</div><div className="text-gray-500">Pre-money valuation</div></div>
                <div className="text-center"><div className="text-2xl font-bold text-cyan-400 font-mono">24 mo</div><div className="text-gray-500">Runway to profit</div></div>
              </div>
            </div>
            <p className="text-lg text-gray-300 italic text-center">"Growing organically. No paid ads. No VC money yet. Pure sales execution."</p>
            <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-center">
              <button onClick={() => setModalType('investor')} className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition-all flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" /> Request Access to Data Room
              </button>
              <button onClick={() => setModalType('call')} className="px-6 py-3 rounded-xl border border-white/20 hover:border-white/40 text-white font-semibold transition-all flex items-center justify-center gap-2">
                <Handshake className="w-4 h-4" /> Schedule Investor Call
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          REVENUE MODEL
      ═══════════════════════════════════════════ */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-4">Revenue Model</h2>
          <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">Three customer tiers. Multiple add-on modules. Scalable pricing that grows with your business.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* MANUFACTURER */}
            <div className="bg-white/5 border border-violet-500/20 rounded-2xl p-6 hover:border-violet-500/40 transition-all">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center"><Shield className="w-4 h-4 text-violet-400" /></div>
                <h3 className="text-lg font-bold text-violet-400">MANUFACTURER</h3>
              </div>
              <p className="text-3xl font-bold mb-4">$$$$ <span className="text-sm text-gray-500 font-normal">/ month</span></p>
              <ul className="space-y-2">
                {['Data hosting + display', 'Team seats', 'Premium placement', 'Data cleaning services'].map((f, j) => (
                  <li key={j} className="text-sm text-gray-400 flex items-start gap-2"><CheckCircle className="w-4 h-4 text-violet-500 mt-0.5 shrink-0" />{f}</li>
                ))}
              </ul>
            </div>

            {/* DEALER */}
            <div className="bg-white/5 border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/40 transition-all relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-cyan-500 text-black text-xs font-bold rounded-full">Core Revenue</div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center"><Truck className="w-4 h-4 text-cyan-400" /></div>
                <h3 className="text-lg font-bold text-cyan-400">DEALER</h3>
              </div>
              <p className="text-3xl font-bold mb-4">$$ <span className="text-sm text-gray-500 font-normal">/ location + $ / seat</span></p>
              <ul className="space-y-2">
                {['Platform + CRM', 'Delivery Hero', 'Vendor Vault', 'Training Academy', 'Promotions', 'Phone', 'Data tagging', 'Virtual Garage'].map((f, j) => (
                  <li key={j} className="text-sm text-gray-400 flex items-start gap-2"><CheckCircle className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />{f}</li>
                ))}
              </ul>
            </div>

            {/* INSTALLER */}
            <div className="bg-white/5 border border-emerald-500/20 rounded-2xl p-6 hover:border-emerald-500/40 transition-all">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center"><Users className="w-4 h-4 text-emerald-400" /></div>
                <h3 className="text-lg font-bold text-emerald-400">INSTALLER / FLEET</h3>
              </div>
              <p className="text-3xl font-bold mb-4">$ <span className="text-sm text-gray-500 font-normal">/ garage / month</span></p>
              <ul className="space-y-2">
                {['Free through their dealer', 'Direct customers charged per garage', 'Light revenue that adds up fast at scale'].map((f, j) => (
                  <li key={j} className="text-sm text-gray-400 flex items-start gap-2"><CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />{f}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Add-ons */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Promotions module — $$ per location',
              'Phone and text system — $$$ per location',
              'Data tagging and promotional tagging — $$ per location',
              'Virtual Garage customer accounts — $ per garage / month',
              'Training Academy premium tracks — $ per user',
              'AI notes and reporting suite — $$ per location',
            ].map((addon, i) => (
              <div key={i} className="bg-white/[0.03] border border-white/5 rounded-lg px-4 py-3 text-sm text-gray-400 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-gray-600 shrink-0" /> {addon}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-20 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-6">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Built By People Who Know This Industry</h2>
            <p className="text-gray-400">Combined 100+ years of real truck industry experience. We built this because we lived this.</p>
          </div>
          <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-8 mb-10">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <img src="/cj-avatar.png" alt="CJ" className="w-28 h-28 rounded-xl border-2 border-cyan-500/30 object-cover shrink-0" />
              <div className="space-y-3">
                <div><h3 className="text-2xl font-bold">CJ</h3><p className="text-cyan-400 text-sm">CEO & Co-Founder — OrKa AI Labs</p></div>
                <p className="text-gray-300 italic text-lg">"I am not a tech person who discovered trucking. I am a truck person who built the technology."</p>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>20+ years heavy truck industry experience</li>
                  <li>Senior Business Consultant — International Trucks — multi-billion dollar dealer network</li>
                  <li>Senior Director of Procurement & Pricing — LKQ Corporation</li>
                  <li>Relationships at RWC 27 locations and Allegiant</li>
                  <li className="text-cyan-400 font-semibold">Personal investment: $200,000 of my own retirement money</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Tim Cahoon', role: 'Co-Founder & VP Vendor Relations', desc: 'Deep manufacturer and dealer relationships' },
              { name: 'Scott Finley', role: 'Industry Expert & Parts Pro', desc: 'Everything he knows goes directly into Parts Hero' },
              { name: 'Patrick Kruss', role: 'Industry Expert & Sales', desc: 'Dealer and manufacturer connections' },
              { name: 'Moeed', role: 'Lead Developer', desc: 'Full stack development lead' },
            ].map((m, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-5 text-center hover:border-cyan-500/30 transition-all">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500/10 to-violet-500/10 border border-white/10 flex items-center justify-center mx-auto mb-3">
                  <Users className="w-7 h-7 text-gray-500" />
                </div>
                <h4 className="font-bold">{m.name}</h4>
                <p className="text-xs text-cyan-400 mb-2">{m.role}</p>
                <p className="text-xs text-gray-500">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUSTED BY — REAL LOGOS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold mb-2">Built for Professionals</h2>
          <p className="text-sm text-gray-500 mb-10">Parts data powered by real manufacturers. Catalog coverage includes:</p>
          <div className="flex flex-wrap justify-center items-center gap-6 mb-10">
            <BrandLogo src="/cummins-logo.png" alt="Cummins" />
            <BrandLogo src="/eaton-logo.png" alt="Eaton" />
            <BrandLogo src="/bendix-logo.png" alt="Bendix" />
            <BrandLogo src="/fleetguard-logo.png" alt="Fleetguard" />
            <BrandLogo src="/meritor-logo.png" alt="Meritor" />
            <BrandLogo src="/bosch-logo.png" alt="Bosch" />
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-400">
            <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-cyan-400" /> 2 Hour Response Time</span>
            <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-cyan-400" /> 100% Verified Data</span>
            <span className="flex items-center gap-2"><Database className="w-4 h-4 text-cyan-400" /> 1.5M+ Parts Cataloged</span>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 bg-white/[0.01]">
        <div className="max-w-5xl mx-auto px-4 lg:px-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'STARTER', price: '$', desc: 'Get started. Explore the platform. Free first 30 days.', cta: 'Get Started', popular: false },
              { name: 'PROFESSIONAL', price: '$$', desc: 'Full platform access. CRM. Delivery Hero. Vendor Vault. Training Academy. Promotions.', cta: 'Start Free Trial', popular: true },
              { name: 'ENTERPRISE', price: '$$$', desc: 'Multi-location dealer groups. Manufacturer data services. Custom integrations. Dedicated support.', cta: 'Contact Sales', popular: false },
            ].map((plan, i) => (
              <div key={i} className={`relative bg-white/5 border rounded-2xl p-6 hover:border-cyan-500/30 transition-all ${plan.popular ? 'border-cyan-500/40' : 'border-white/10'}`}>
                {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-cyan-500 text-black text-xs font-bold rounded-full">Most Popular</div>}
                <h3 className="text-lg font-bold mb-1">{plan.name}</h3>
                <p className="text-3xl font-bold text-cyan-400 mb-2">{plan.price}</p>
                <p className="text-sm text-gray-400 mb-6 min-h-[40px]">{plan.desc}</p>
                <button onClick={() => setModalType(plan.popular ? 'demo' : 'call')} className={`w-full py-3 rounded-xl font-semibold transition-all ${plan.popular ? 'bg-cyan-500 hover:bg-cyan-400 text-black' : 'bg-white/5 border border-white/10 hover:border-white/30 text-white'}`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-20 bg-white/[0.01]">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
          <img src="/cj-avatar.png" alt="CJ" className="w-16 h-16 rounded-full border-2 border-cyan-500/30 object-cover mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">This is what we can do for you today. This is where we are going tomorrow. Are you in?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <button onClick={() => setModalType('call')} className="px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-lg transition-all hover:shadow-xl hover:shadow-cyan-500/20">
              SCHEDULE A CALL
            </button>
            <button onClick={() => setModalType('demo')} className="px-8 py-4 rounded-2xl border border-white/20 hover:border-white/40 text-white font-semibold text-lg transition-all">
              REQUEST DEMO
            </button>
            <button onClick={() => setModalType('waitlist')} className="px-8 py-4 rounded-2xl text-gray-400 hover:text-white font-semibold text-lg transition-all">
              JOIN WAITLIST
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
              <h3 className="text-xl font-bold mb-4">Ready to Order Parts Faster?</h3>
              <Link to="/login?role=dealer" className="inline-block px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition-all">
                Sign Up as a Dealer
              </Link>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
              <h3 className="text-xl font-bold mb-4">Ready to Grow Your Business?</h3>
              <Link to="/login?role=manufacturer" className="inline-block px-6 py-3 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-semibold transition-all">
                List Your Products as a Manufacturer
              </Link>
            </div>
          </div>
          <div className="text-center">
            <button onClick={() => setModalType('investor')} className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors flex items-center gap-2 mx-auto">
              <FileText className="w-4 h-4" /> Interested in Investing? Download Investor PDF
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center"><span className="text-black font-bold text-sm">PH</span></div>
            <span className="text-white font-bold">Parts Hero by OrKa AI Labs</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> info@orkaailabs.com</span>
            <span>Phoenix, AZ</span>
          </div>
          <p className="text-xs text-gray-600">&copy; 2026 OrKa AI Labs. All rights reserved.</p>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
}
