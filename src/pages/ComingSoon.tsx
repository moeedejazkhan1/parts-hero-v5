import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight, FileText, Bot, Search, Truck, Shield, LayoutDashboard,
  BarChart3, MapPin, Mail, Linkedin,  MessageSquare,
   Zap
} from 'lucide-react';

export default function ComingSoon() {
  const particlesRef = useRef<HTMLDivElement>(null);
  const [days, setDays] = useState('00');
  const [hours, setHours] = useState('00');
  const [minutes, setMinutes] = useState('00');
  const [seconds, setSeconds] = useState('00');
  const [email, setEmail] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [emailError, setEmailError] = useState(false);

  /* ─── Particles ─── */
  useEffect(() => {
    const wrap = particlesRef.current;
    if (!wrap) return;
    for (let i = 0; i < 50; i++) {
      const p = document.createElement('div');
      p.className = 'csparticle';
      const size = 2 + Math.random() * 4;
      p.style.cssText = `
        position:absolute; border-radius:50%;
        width:${size}px; height:${size}px;
        left:${Math.random() * 100}%;
        background:rgba(6,182,212,${0.2 + Math.random() * 0.4});
        box-shadow:0 0 ${size * 2}px rgba(6,182,212,${0.2 + Math.random() * 0.3});
        animation: cspRise ${10 + Math.random() * 20}s linear infinite;
        animation-delay: ${Math.random() * 15}s;
      `;
      wrap.appendChild(p);
    }
    return () => { while (wrap.firstChild) wrap.removeChild(wrap.firstChild); };
  }, []);

  /* ─── Countdown ─── */
  useEffect(() => {
    const launch = new Date();
    launch.setDate(launch.getDate() + 90);
    function updateCD() {
      const diff = launch.getTime() - new Date().getTime();
      if (diff <= 0) return;
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setDays(String(d).padStart(2, '0'));
      setHours(String(h).padStart(2, '0'));
      setMinutes(String(m).padStart(2, '0'));
      setSeconds(String(s).padStart(2, '0'));
    }
    updateCD();
    const timer = setInterval(updateCD, 1000);
    return () => clearInterval(timer);
  }, []);

  /* ─── Scroll Reveal ─── */
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('csvisible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.csreveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  function notifyMe() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError(true);
      setTimeout(() => setEmailError(false), 2000);
      return;
    }
    setShowSuccess(true);
    setEmail('');
    setTimeout(() => setShowSuccess(false), 5000);
  }

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-white overflow-x-hidden">
      <style>{`
        @keyframes cspRise { 0%{transform:translateY(110vh) scale(0);opacity:0} 10%{opacity:1} 90%{opacity:1} 100%{transform:translateY(-10vh) scale(1);opacity:0} }
        .csparticle { position:absolute; border-radius:50%; }
        .csreveal { opacity:0; transform:translateY(30px); transition:all 0.7s ease; }
        .csreveal.csvisible { opacity:1; transform:translateY(0); }
      `}</style>

      {/* Particles layer */}
      <div className="fixed inset-0 z-[1] pointer-events-none overflow-hidden" ref={particlesRef} />

      {/* Truck animation */}
      <div className="fixed bottom-0 left-0 right-0 h-[120px] z-[5] pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-[40px] bg-gradient-to-b from-[#1e293b] to-[#0f172a] border-t border-cyan-500/10">
          <div className="absolute top-1/2 left-0 w-[200%] h-[2px] bg-[repeating-linear-gradient(90deg,rgba(6,182,212,0.2)_0px,rgba(6,182,212,0.2)_30px,transparent_30px,transparent_70px)] animate-[csroadMove_1.5s_linear_infinite]" />
        </div>
        <style>{`@keyframes csroadMove { 0%{transform:translateX(0)} 100%{transform:translateX(-70px)} }`}</style>
        <div className="absolute bottom-[25px] left-[-250px] w-[220px] h-[75px] animate-[cstruckDrive_20s_linear_infinite]">
          <style>{`@keyframes cstruckDrive { 0%{left:-250px} 100%{left:calc(100% + 250px)} }`}</style>
          <div className="absolute bottom-0 left-0 w-[130px] h-[50px] bg-gradient-to-b from-[#1e293b] to-[#0f172a] border border-cyan-500/10 rounded" />
          <div className="absolute bottom-0 right-0 w-[60px] h-[45px] bg-gradient-to-br from-[#1e293b] to-[#334155] border border-cyan-500/20 rounded-lg">
            <div className="absolute top-2 left-2 w-7 h-5 bg-cyan-500/10 border border-cyan-500/20 rounded" />
          </div>
          <div className="absolute bottom-[-5px] right-5 w-6 h-6 rounded-full bg-gradient-to-br from-[#334155] to-[#1e293b] border-2 border-[#475569] animate-[cswSpin_0.6s_linear_infinite]">
            <style>{`@keyframes cswSpin { to{transform:rotate(360deg)} }`}</style>
          </div>
          <div className="absolute bottom-[-5px] left-[50px] w-6 h-6 rounded-full bg-gradient-to-br from-[#334155] to-[#1e293b] border-2 border-[#475569] animate-[cswSpin_0.6s_linear_infinite]" />
          <div className="absolute bottom-[-5px] left-[10px] w-6 h-6 rounded-full bg-gradient-to-br from-[#334155] to-[#1e293b] border-2 border-[#475569] animate-[cswSpin_0.6s_linear_infinite]" />
          <div className="absolute bottom-[30px] right-[-5px] w-[120px] h-[25px] bg-gradient-to-r from-cyan-500/20 to-transparent clip-[polygon(0_50%,100%_0,100%_100%)] blur-[1px] animate-[csbeamPulse_3s_ease-in-out_infinite]" />
          <style>{`@keyframes csbeamPulse { 0%,100%{opacity:0.5} 50%{opacity:0.8} }`}</style>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img src="/hero-truck.jpg" alt="Truck" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-[#0A0F1C]/80" />
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8 csreveal">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
              <span className="text-black font-bold text-lg">PH</span>
            </div>
            <div className="text-left">
              <div className="text-xl font-bold">Parts Hero</div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-cyan-400 uppercase tracking-wider">Powered by</span>
                <img src="/orka-logo-transparent.png" alt="OrKa AI Labs" className="h-5 w-auto" />
                <span className="text-xs text-cyan-400 uppercase tracking-wider">OrKa AI Labs</span>
              </div>
            </div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-sm text-cyan-400 mb-8 csreveal">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            Launching Q2 2026 — Something Big is Coming
          </div>

          {/* Headline */}
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight csreveal">
            The Future of<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500">
              Truck Parts Intelligence
            </span>
          </h1>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 csreveal">
            AI-powered procurement, real vendor data, and fleet management — all in one platform. Powered by <img src="/orka-logo-transparent.png" alt="OrKa" className="h-3 w-auto inline-block mx-1 align-middle" /><strong className="text-cyan-400">OrKa AI Labs</strong> for the heavy-duty industry.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 csreveal">
            <Link to="/landing" className="px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-lg transition-all hover:shadow-xl hover:shadow-cyan-500/20 flex items-center gap-2">
              Explore Beta <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/about" className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl border-2 border-violet-500/40 bg-violet-500/10 text-violet-300 font-bold text-lg transition-all hover:border-violet-400 hover:bg-violet-500/20 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(139,92,246,0.3)] overflow-hidden">
              <span className="absolute inset-0 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/10 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <FileText className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Investor & Partner Info</span>
              <span className="relative z-10 px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 text-xs border border-violet-500/30">NEW</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Countdown */}
          <div className="flex justify-center gap-3 mb-10 csreveal">
            {[
              { value: days, label: 'Days' },
              { value: hours, label: 'Hours' },
              { value: minutes, label: 'Minutes' },
              { value: seconds, label: 'Seconds' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl px-5 py-4 text-center min-w-[80px] hover:border-cyan-500/20 transition-all">
                  <div className="text-3xl lg:text-4xl font-bold font-mono text-white">{item.value}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">{item.label}</div>
                </div>
                {i < 3 && <span className="text-2xl text-gray-600 animate-pulse">:</span>}
              </div>
            ))}
          </div>

          {/* Email Notify */}
          <div className="max-w-md mx-auto csreveal">
            <p className="text-sm text-gray-400 mb-3">Be the first to know when we launch</p>
            <div className="flex gap-2 bg-white/5 border border-white/10 backdrop-blur-sm rounded-xl p-1.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && notifyMe()}
                placeholder="you@company.com"
                className={`flex-1 bg-transparent px-4 py-3 text-white placeholder-gray-500 outline-none text-sm ${emailError ? 'ring-2 ring-red-500 rounded-lg' : ''}`}
              />
              <button onClick={notifyMe} className="px-5 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-sm transition-all whitespace-nowrap">
                Find Out More
              </button>
            </div>
            <p className={`text-center text-emerald-400 text-sm mt-2 transition-opacity ${showSuccess ? 'opacity-100' : 'opacity-0'}`}>
              You're on the VIP list! We'll notify you at launch.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FEATURES — 6 CARDS
      ═══════════════════════════════════════════ */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-14 csreveal">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-sm text-cyan-400 mb-4">
              <Zap className="w-4 h-4" /> Core Capabilities
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">14 Modules. One Platform.</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Every tool your fleet needs — from AI chat to delivery tracking.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Bot, title: 'AI Chat Assistant', desc: 'AI-powered parts intelligence trained on 150,000,000+ parts. Ask natural questions, get instant answers with part numbers, pricing, and stock.', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
              { icon: Search, title: 'Smart Part Search', desc: 'Interactive 3D truck diagram + 5-level category drill-down. Click any zone to find parts for that system.', color: 'text-violet-400', bg: 'bg-violet-500/10' },
              { icon: Truck, title: 'Fleet Garage', desc: 'Digital garage with VIN decoding, maintenance scheduling, DOT compliance alerts, and parts-to-truck matching.', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
              { icon: Shield, title: 'Vendor Vault', desc: '200+ VENDOR PARTNERS with real logos, health scores, verification queues, and direct ordering integration.', color: 'text-amber-400', bg: 'bg-amber-500/10' },
              { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Real-time stats, weekly activity charts, cost savings vs MSRP, trending parts, and proactive alerts.', color: 'text-rose-400', bg: 'bg-rose-500/10' },
              { icon: MapPin, title: 'Delivery Tracking', desc: 'Live delivery tracking with ETAs, route alerts, weather impact analysis, and delay notifications.', color: 'text-blue-400', bg: 'bg-blue-500/10' },
            ].map((feat, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/20 hover:bg-white/[0.07] transition-all csreveal">
                <div className={`w-12 h-12 rounded-xl ${feat.bg} flex items-center justify-center mb-4`}>
                  <feat.icon className={`w-6 h-6 ${feat.color}`} />
                </div>
                <h3 className="text-lg font-bold mb-2">{feat.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          MOCKUPS — 4 CARDS
      ═══════════════════════════════════════════ */}
      <section className="py-20 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-14 csreveal">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-sm text-cyan-400 mb-4">
              <LayoutDashboard className="w-4 h-4" /> Platform Preview
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">See What's Inside</h2>
            <p className="text-gray-400 max-w-xl mx-auto">A glimpse of the Command Center, AI Chat, Part Search, and Vendor Vault.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Dashboard */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-cyan-500/20 transition-all csreveal">
              <div className="flex items-center gap-2 mb-4 text-xs text-gray-500">
                <div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /></div>
                <span>Command Center</span>
              </div>
              <div className="bg-black/30 rounded-xl p-4 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {[{l:'Total Parts',v:'150M+',t:'+12% this week'},{l:'Savings',v:'Price Transp.',t:'vs MSRP'},{l:'Deliveries',v:'8',t:'3 en route'},{l:'Searches',v:'87',t:'47 unique'}].map((s,i) => (
                    <div key={i} className="bg-white/[0.04] rounded-lg p-3">
                      <div className="text-[10px] text-gray-500">{s.l}</div>
                      <div className="text-sm font-bold font-mono">{s.v}</div>
                      <div className="text-[10px] text-emerald-400">{s.t}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-white/[0.03] rounded-lg p-3">
                  <div className="text-[10px] text-gray-500 mb-2">Weekly Activity</div>
                  <div className="flex items-end gap-1 h-10">
                    {[35,60,25,80,55,20,15].map((h,i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-cyan-500 to-cyan-500/30 rounded-t" style={{height:h+'%'}} />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/15 rounded-lg px-3 py-2 text-xs text-red-300">
                  <span>⚠️</span> AZ DOT Brake Blitz: May 14 — Stock up now
                </div>
              </div>
            </div>

            {/* AI Chat */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-cyan-500/20 transition-all csreveal">
              <div className="flex items-center gap-2 mb-4 text-xs text-gray-500">
                <div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /></div>
                <span>Parts Hero AI</span>
              </div>
              <div className="bg-black/30 rounded-xl p-4 space-y-3">
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-gray-400 shrink-0">U</div>
                  <div className="bg-white/5 rounded-lg px-3 py-2 text-xs text-gray-300 flex-1">What oil filter for a 2019 Freightliner Cascadia with DD15 engine?</div>
                </div>
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-[10px] text-white shrink-0">AI</div>
                  <div className="bg-violet-500/10 border border-violet-500/15 rounded-lg px-3 py-2 text-xs text-gray-300 flex-1">
                    For your Cascadia DD15, I recommend the <span className="text-cyan-400 font-semibold">Fleetguard LF14000NN</span>:<br />
                    Part # FLT-LF14000NN<br />
                    Hero Price <span className="text-emerald-400 font-bold">$24.50</span><br />
                    Stock: <span className="text-emerald-400">142 in stock</span>
                  </div>
                </div>
                <div className="flex gap-2 mt-2">
                  <div className="flex-1 bg-white/[0.04] rounded-lg px-3 py-2 text-xs text-gray-500">Ask about any truck part...</div>
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-xs">→</div>
                </div>
              </div>
            </div>

            {/* Search */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-cyan-500/20 transition-all csreveal">
              <div className="flex items-center gap-2 mb-4 text-xs text-gray-500">
                <div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /></div>
                <span>Part Search</span>
              </div>
              <div className="bg-black/30 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2 bg-white/[0.04] rounded-lg px-3 py-2">
                  <Search className="w-3.5 h-3.5 text-gray-500" />
                  <span className="text-xs text-gray-500">oil filter cascadia dd15</span>
                  <div className="w-0.5 h-3 bg-cyan-400 animate-pulse ml-1" />
                </div>
                {[
                  {n:'Fleetguard LF14000NN',m:'Oil Filter · Cummins ISX/DD15',p:'$24.50',o:'$38.00'},
                  {n:'Baldwin B7444',m:'Lube Spin-on · Heavy Duty',p:'$18.75',o:'$29.99'},
                  {n:'WIX 57702XP',m:'XP Filter · Extended Life',p:'$21.20',o:'$34.50'},
                ].map((part,i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/[0.03] rounded-lg p-2.5">
                    <div className="w-8 h-8 bg-gradient-to-br from-cyan-500/20 to-violet-500/15 rounded-lg flex items-center justify-center text-xs shrink-0">🔧</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-gray-200 truncate">{part.n}</div>
                      <div className="text-[10px] text-gray-500">{part.m}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs text-emerald-400 font-bold font-mono">{part.p}</div>
                      <div className="text-[10px] text-gray-500 line-through">{part.o}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vendor Vault */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-cyan-500/20 transition-all csreveal">
              <div className="flex items-center gap-2 mb-4 text-xs text-gray-500">
                <div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /></div>
                <span>Vendor Vault</span>
              </div>
              <div className="bg-black/30 rounded-xl p-4">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    {c:'CUM',n:'Cummins',h:'96%',co:'#ef4444'},
                    {c:'ETN',n:'Eaton',h:'94%',co:'#3b82f6'},
                    {c:'BDX',n:'Bendix',h:'93%',co:'#06b6d4'},
                    {c:'FG',n:'Fleetguard',h:'95%',co:'#f43f5e'},
                    {c:'MTR',n:'Meritor',h:'91%',co:'#ef4444'},
                    {c:'BOS',n:'Bosch',h:'97%',co:'#f59e0b'},
                  ].map((v,i) => (
                    <div key={i} className="bg-white/[0.04] rounded-lg p-2.5 text-center hover:bg-white/[0.08] hover:scale-105 transition-all">
                      <div className="w-8 h-8 bg-white/10 rounded-lg mx-auto mb-1.5 flex items-center justify-center text-[9px] font-bold" style={{color:v.co}}>{v.c}</div>
                      <div className="text-[10px] text-gray-400">{v.n}</div>
                      <div className="text-[10px] text-emerald-400">{v.h} health</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="flex flex-wrap justify-center gap-8 lg:gap-14 mt-16 csreveal">
            {[
              { value: '150M+', label: 'Parts Indexed' },
              { value: '17', label: 'Featured Vendors' },
              { value: '200+', label: 'Vendor Partners' },
              { value: '$3.2M', label: 'YTD Volume' },
              { value: '4.7', label: 'Avg Rating' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-cyan-400 font-mono">{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════ */}
      <footer className="py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 text-center">
          <div className="flex justify-center gap-4 mb-8">
            {[
              { icon: Linkedin, label: 'LinkedIn' },
              { icon: Mail, label: 'Email' },
              { icon: MessageSquare, label: 'Twitter' },
            ].map((s, i) => (
              <a key={i} href="#" className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:text-cyan-400 hover:border-cyan-500/30 transition-all" aria-label={s.label}>
                <s.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <p className="text-sm text-gray-500">
            © 2025 Powered by <img src="/orka-logo-transparent.png" alt="OrKa" className="h-3 w-auto inline-block mx-1 align-middle" /><span className="text-cyan-400">OrKa AI Labs</span>. All rights reserved. · Phoenix, AZ
          </p>
        </div>
      </footer>

      {/* Bottom padding for truck */}
      <div className="h-[120px]" />
    </div>
  );
}
