import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { useToast } from '@/contexts/ToastContext';
import {
  GraduationCap, Search, Trophy, Star, Play, CheckCircle,
  ChevronRight, Flame, Zap, Target, BookOpen, Monitor,
  Link2, Smartphone, Award, TrendingUp, Users, ChevronLeft,
  X, CircleDot, Crown, Gem, Gift, ArrowRight, BarChart3,
  AlertTriangle, BrainCircuit, DollarSign
} from 'lucide-react';

/* ═════════════════════════════════════════════════════════════════
   TYPES
   ═════════════════════════════════════════════════════════════════ */

type View = 'home' | 'player' | 'quiz' | 'win' | 'pounce' | 'dashboard' | 'rewards';
type Rank = 'green' | 'road' | 'parts' | 'fleet' | 'hero';
type QuizType = 'multiple' | 'truefalse' | 'picture';

interface CourseModule {
  id: string; title: string; duration: string; type: 'video' | 'slides' | 'resource';
  completed: boolean; score?: number; videoUrl?: string;
}

interface Course {
  id: string; title: string; description: string; track: string;
  modules: CourseModule[]; totalCredits: number; sponsor?: string;
  thumbnail: string; required?: boolean; deadline?: string;
}

interface QuizQuestion {
  id: string; type: QuizType; question: string;
  options: string[]; correct: number; image?: string;
  explanation: string;
}

interface LeaderboardEntry {
  name: string; role: string; credits: number; courses: number; rank: Rank;
}

interface RewardItem {
  id: string; name: string; tier: 'bronze' | 'silver' | 'gold'; credits: number;
  image: string; available: boolean;
}

/* ═════════════════════════════════════════════════════════════════
   DATA
   ═════════════════════════════════════════════════════════════════ */

const RANKS: { key: Rank; label: string; minCourses: number; minCredits: number; color: string; bg: string; border: string; icon: React.ElementType }[] = [
  { key: 'green', label: 'Green Learner', minCourses: 0, minCredits: 0, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: CircleDot },
  { key: 'road', label: 'Road Warrior', minCourses: 5, minCredits: 100, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: Zap },
  { key: 'parts', label: 'Parts Pro', minCourses: 10, minCredits: 500, color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20', icon: Star },
  { key: 'fleet', label: 'Fleet Expert', minCourses: 20, minCredits: 1000, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: Trophy },
  { key: 'hero', label: 'Hero Rank', minCourses: 50, minCredits: 5000, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', icon: Crown },
];

const TRACKS = [
  { id: 'identifying', name: 'Identifying All Makes', icon: Target, count: 12 },
  { id: 'sales', name: 'Sales Training', icon: TrendingUp, count: 8 },
  { id: 'manufacturer', name: 'Manufacturer Sponsored', icon: Award, count: 6 },
];

const COURSES: Course[] = [
  {
    id: 'c1', title: 'ISX vs DD15: Visual ID Guide', description: 'Learn to identify Cummins ISX and Detroit DD15 engines at a glance. Valve covers, serial locations, sound differences.', track: 'identifying', totalCredits: 15, sponsor: 'Cummins', thumbnail: '/ai-intelligence.jpg', required: true, deadline: 'May 15',
    modules: [
      { id: 'm1', title: 'Valve Cover Shapes & Markers', duration: '2:30', type: 'video', completed: true, score: 100, videoUrl: 'dQw4w9WgXcQ' },
      { id: 'm2', title: 'Serial Number Locations', duration: '1:45', type: 'video', completed: true, score: 90 },
      { id: 'm3', title: 'Picture ID Quiz', duration: '3 min', type: 'slides', completed: false },
      { id: 'm4', title: 'Sound & Visual Differences', duration: '2:15', type: 'video', completed: false },
    ],
  },
  {
    id: 'c2', title: 'Eaton Fuller vs Allison Quick ID', description: 'Bolt patterns, PTO openings, housing logic. Know the difference in under 60 seconds.', track: 'identifying', totalCredits: 12, sponsor: 'Eaton', thumbnail: '/command-center.jpg',
    modules: [
      { id: 'm1', title: 'Housing Shape Overview', duration: '1:30', type: 'video', completed: false },
      { id: 'm2', title: 'PTO Opening Logic', duration: '2:00', type: 'slides', completed: false },
    ],
  },
  {
    id: 'c3', title: 'Fleet Survey with Pounce', description: 'How to do a complete fleet survey using the Parts Hero Pounce tool. Suggested orders from yard walks.', track: 'sales', totalCredits: 20, thumbnail: '/parts-counter.jpg', required: true,
    modules: [
      { id: 'm1', title: 'The Pounce Workflow', duration: '3:00', type: 'video', completed: true, score: 100 },
      { id: 'm2', title: 'Objection Handling', duration: '2:45', type: 'slides', completed: false },
      { id: 'm3', title: 'Role Play: Pricing Pushback', duration: '4:00', type: 'video', completed: false },
    ],
  },
  {
    id: 'c4', title: 'Cummins ISX15 Overhaul Basics', description: 'Manufacturer-sponsored deep dive into ISX15 maintenance schedules and common failure points.', track: 'manufacturer', totalCredits: 25, sponsor: 'Cummins', thumbnail: '/hero-truck.jpg',
    modules: [
      { id: 'm1', title: 'ISX15 Overview', duration: '2:00', type: 'video', completed: false },
      { id: 'm2', title: 'Maintenance Intervals', duration: '3:30', type: 'slides', completed: false },
      { id: 'm3', title: 'Common Failures & Signs', duration: '2:15', type: 'video', completed: false },
    ],
  },
  {
    id: 'c5', title: 'Brake & Wheel End Measurements', description: 'Three signs of failure, web notch identification, proper measurement techniques.', track: 'identifying', totalCredits: 15, sponsor: 'Meritor', thumbnail: '/delivery-driver.jpg',
    modules: [
      { id: 'm1', title: 'Three Signs of Brake Failure', duration: '2:00', type: 'video', completed: false },
      { id: 'm2', title: 'Web Notch ID Guide', duration: '1:30', type: 'slides', completed: false },
    ],
  },
  {
    id: 'c6', title: 'Vendor Vault for New Manufacturers', description: 'How to use the Vendor Vault to find new suppliers and expand your parts catalog.', track: 'sales', totalCredits: 10, thumbnail: '/vendor-vault.jpg',
    modules: [
      { id: 'm1', title: 'Navigating Vendor Vault', duration: '2:30', type: 'video', completed: false },
      { id: 'm2', title: 'Adding Manufacturers', duration: '1:45', type: 'slides', completed: false },
    ],
  },
];

const QUIZ_QUESTIONS: Record<string, QuizQuestion[]> = {
  c1_m3: [
    { id: 'q1', type: 'picture', question: 'Which of these is a Cummins ISX15 valve cover?', options: ['ISX15', 'DD15', 'CAT C15', 'PACCAR MX'], correct: 0, explanation: 'The ISX15 has a distinctive tall, rectangular valve cover with the Cummins logo embossed on the side.' },
    { id: 'q2', type: 'multiple', question: 'Where is the Cummins ISX serial number typically located?', options: ['On the oil pan', 'On the driver side of the engine block near the front', 'Under the valve cover', 'On the transmission housing'], correct: 1, explanation: 'ISX serial numbers are stamped on the driver side of the engine block, near the front, just below the head gasket.' },
    { id: 'q3', type: 'truefalse', question: 'The Detroit DD15 has a round oil fill cap on the valve cover.', options: ['True', 'False'], correct: 1, explanation: 'False. The DD15 has a rectangular/square oil fill cap integrated into the valve cover design.' },
    { id: 'q4', type: 'multiple', question: 'Which engine uses a gear-driven water pump?', options: ['Cummins ISX', 'Detroit DD15', 'Volvo D13', 'All of the above'], correct: 0, explanation: 'The Cummins ISX uses a gear-driven water pump, while the DD13/DD15 uses a belt-driven pump.' },
  ],
};

const LEADERBOARD: LeaderboardEntry[] = [
  { name: 'Jordan P.', role: 'Inside Sales', credits: 340, courses: 12, rank: 'parts' },
  { name: 'Sarah M.', role: 'Outside Sales', credits: 285, courses: 9, rank: 'road' },
  { name: 'Mike R.', role: 'Technician', credits: 220, courses: 8, rank: 'road' },
  { name: 'Connor T.', role: 'Inside Sales', credits: 180, courses: 6, rank: 'road' },
  { name: 'Danny K.', role: 'Parts Manager', credits: 150, courses: 5, rank: 'green' },
];

const REWARDS: RewardItem[] = [
  { id: 'r1', name: '$25 Amazon Gift Card', tier: 'bronze', credits: 100, image: '/rewards/amazon-25.jpg', available: true },
  { id: 'r2', name: 'Parts Hero Hat', tier: 'bronze', credits: 150, image: '/rewards/hat.jpg', available: true },
  { id: 'r3', name: 'Coffee Gift Card', tier: 'bronze', credits: 80, image: '/rewards/coffee.jpg', available: true },
  { id: 'r4', name: 'Tool Kit (47pc)', tier: 'silver', credits: 500, image: '/rewards/toolkit.jpg', available: true },
  { id: 'r5', name: 'JBL Bluetooth Speaker', tier: 'silver', credits: 600, image: '/rewards/speaker.jpg', available: true },
  { id: 'r6', name: 'Gear Bag Pro', tier: 'silver', credits: 450, image: '/rewards/bag.jpg', available: true },
  { id: 'r7', name: 'DJI Mini Drone', tier: 'gold', credits: 2000, image: '/rewards/drone.jpg', available: false },
  { id: 'r8', name: 'Apple Watch SE', tier: 'gold', credits: 3500, image: '/rewards/watch.jpg', available: false },
  { id: 'r9', name: 'Tool Chest 72"', tier: 'gold', credits: 5000, image: '/rewards/chest.jpg', available: false },
];

const POUNCE_SYSTEMS = [
  { id: 'engine', name: 'Engine', icon: Zap, steps: ['Check valve cover shape', 'Find serial number location', 'Listen for sound patterns', 'Verify fuel system layout'] },
  { id: 'transmission', name: 'Transmission', icon: Target, steps: ['Check housing shape', 'Count PTO openings', 'Identify bolt pattern', 'Eaton vs Allison quick check'] },
  { id: 'brakes', name: 'Brakes / Wheel End', icon: CircleDot, steps: ['Measure lining thickness', 'Check for web notch', 'Look for 3 failure signs', 'Verify S-cam condition'] },
  { id: 'frontend', name: 'Front End', icon: Monitor, steps: ['Inspect tie rod ends', 'Check king pin play', 'Verify shock condition', 'Measure tire wear pattern'] },
];

/* ═════════════════════════════════════════════════════════════════
   COMPONENT
   ═════════════════════════════════════════════════════════════════ */

export default function Academy() {
  const { theme } = useTheme();
  const { showToast } = useToast();
  const isLight = theme === 'light';

  const [view, setView] = useState<View>('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [heroCredits, setHeroCredits] = useState(340);
  const [coursesCompleted, setCoursesCompleted] = useState(12);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<string>('all');
  const [showQuiz, setShowQuiz] = useState(false);
  const [pounceSystem, setPounceSystem] = useState<string | null>(null);

  const bg = isLight ? 'bg-[#F9FAFB] text-[#111827]' : 'bg-[#0A0F1C] text-white';
  const cardBg = isLight ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]' : 'bg-white/5 backdrop-blur-md';
  const cardBorder = isLight ? 'border-[#E5E7EB]' : 'border-white/10';
  const mutedText = isLight ? 'text-[#6B7280]' : 'text-gray-400';
  const accentText = isLight ? 'text-blue-600' : 'text-cyan-400';
  const subCard = isLight ? 'bg-[#F9FAFB]' : 'bg-white/[0.02]';

  const currentRank = RANKS.slice().reverse().find(r => coursesCompleted >= r.minCourses && heroCredits >= r.minCredits) || RANKS[0];
  const nextRank = RANKS.find(r => r.minCourses > coursesCompleted || r.minCredits > heroCredits);
  const rankProgress = nextRank ? Math.min(100, ((coursesCompleted / nextRank.minCourses) * 50 + (heroCredits / nextRank.minCredits) * 50)) : 100;

  const filteredCourses = COURSES.filter(c => {
    const matchTrack = selectedTrack === 'all' || c.track === selectedTrack;
    const matchSearch = !searchQuery || c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.sponsor?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTrack && matchSearch;
  });

  const currentQuizQuestions = selectedCourse ? (QUIZ_QUESTIONS[`${selectedCourse.id}_m${activeModuleIdx + 1}`] || QUIZ_QUESTIONS['c1_m3'] || []) : [];

  const navTo = (v: View) => { setView(v); };

  const startCourse = (course: Course) => {
    setSelectedCourse(course);
    setActiveModuleIdx(course.modules.findIndex(m => !m.completed));
    setQuizAnswers({});
    setQuizSubmitted(false);
    setShowQuiz(false);
    navTo('player');
  };

  const handleQuizAnswer = (qid: string, optIdx: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [qid]: optIdx }));
  };

  const submitQuiz = () => {
    if (Object.keys(quizAnswers).length < currentQuizQuestions.length) {
      showToast('Answer all questions before submitting', 'error');
      return;
    }
    let score = 0;
    currentQuizQuestions.forEach(q => { if (quizAnswers[q.id] === q.correct) score++; });
    const pct = Math.round((score / currentQuizQuestions.length) * 100);
    setQuizScore(pct);
    setQuizSubmitted(true);
    if (pct >= 70) {
      setHeroCredits(prev => prev + 15);
      showToast(`Quiz passed! +15 Hero Credits earned`, 'success');
    }
  };

  const finishModule = () => {
    if (!selectedCourse || quizScore < 70) return;
    if (activeModuleIdx < selectedCourse.modules.length - 1) {
      setActiveModuleIdx(prev => prev + 1);
      setQuizAnswers({});
      setQuizSubmitted(false);
      setShowQuiz(false);
    } else {
      setCoursesCompleted(prev => prev + 1);
      setHeroCredits(prev => prev + selectedCourse!.totalCredits);
      navTo('win');
    }
  };

  /* ═════ HOME VIEW ═════ */
  if (view === 'home') return (
    <div className={`min-h-screen ${bg}`}>
      {/* Header */}
      <div className="border-b border-cyan-500/10 bg-gradient-to-r from-cyan-500/5 to-blue-500/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Truck Parts Learning Academy</h1>
                <p className={`text-sm ${mutedText}`}>Train. Certify. Reward. No more "I didn't know."</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* Credits */}
              <div className={`px-4 py-2.5 rounded-xl border ${cardBorder} ${cardBg} flex items-center gap-2`}>
                <Flame className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-bold font-mono">{heroCredits}</span>
                <span className={`text-[10px] ${mutedText} uppercase font-bold`}>Hero Credits</span>
              </div>
              {/* Rank Badge */}
              <div className={`px-4 py-2.5 rounded-xl border ${currentRank.border} ${currentRank.bg} flex items-center gap-2`}>
                <currentRank.icon className={`w-4 h-4 ${currentRank.color}`} />
                <span className={`text-xs font-bold ${currentRank.color}`}>{currentRank.label}</span>
              </div>
            </div>
          </div>

          {/* Search + Track filters + Quick nav */}
          <div className="flex flex-wrap items-center gap-3 mt-5">
            <div className={`relative flex-1 min-w-[200px] ${isLight ? 'bg-white border-[#E5E7EB]' : 'bg-white/5 border-white/10'} rounded-xl border`}>
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${mutedText}`} />
              <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search courses, tracks, manufacturers..." className={`w-full bg-transparent pl-10 pr-4 py-2.5 text-sm outline-none rounded-xl ${isLight ? 'text-[#111827]' : 'text-white'}`} />
            </div>
            <div className="flex gap-1">
              <button onClick={() => setSelectedTrack('all')} className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${selectedTrack === 'all' ? 'bg-cyan-500 text-black' : isLight ? 'bg-white text-gray-600 border border-gray-200' : 'bg-white/5 text-gray-400 border border-white/10'}`}>All</button>
              {TRACKS.map(t => (
                <button key={t.id} onClick={() => setSelectedTrack(t.id)} className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${selectedTrack === t.id ? 'bg-cyan-500 text-black' : isLight ? 'bg-white text-gray-600 border border-gray-200' : 'bg-white/5 text-gray-400 border border-white/10'}`}>{t.name}</button>
              ))}
            </div>
            <button onClick={() => navTo('pounce')} className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${isLight ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'}`}>
              <Smartphone className="w-3.5 h-3.5" /> Field Pounce
            </button>
            <button onClick={() => navTo('rewards')} className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${isLight ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'}`}>
              <Gift className="w-3.5 h-3.5" /> Rewards
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 space-y-6">
        {/* Rank Progress */}
        <div className={`rounded-2xl border ${cardBorder} ${cardBg} p-5`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <currentRank.icon className={`w-6 h-6 ${currentRank.color}`} />
              <div>
                <h3 className={`text-sm font-bold ${isLight ? 'text-[#111827]' : 'text-white'}`}>Your Rank: {currentRank.label}</h3>
                <p className={`text-xs ${mutedText}`}>{coursesCompleted} courses • {heroCredits} credits</p>
              </div>
            </div>
            {nextRank && (
              <div className="text-right">
                <p className={`text-xs ${mutedText}`}>Next: {nextRank.label}</p>
                <p className={`text-xs font-bold ${accentText}`}>{nextRank.minCourses - coursesCompleted} more courses or {nextRank.minCredits - heroCredits} credits</p>
              </div>
            )}
          </div>
          <div className={`w-full h-3 ${isLight ? 'bg-gray-100' : 'bg-white/10'} rounded-full overflow-hidden`}>
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all" style={{ width: `${rankProgress}%` }} />
          </div>
          <div className="flex justify-between mt-2">
            {RANKS.map((r, i) => (
              <div key={r.key} className={`flex flex-col items-center ${i <= RANKS.indexOf(currentRank) ? '' : 'opacity-30'}`}>
                <r.icon className={`w-3 h-3 ${r.color}`} />
                <span className={`text-[8px] ${mutedText} mt-0.5`}>{r.label.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Required Training Banner */}
        {COURSES.filter(c => c.required && !c.modules.every(m => m.completed)).length > 0 && (
          <div className={`rounded-2xl border ${isLight ? 'border-amber-200 bg-amber-50' : 'border-amber-500/20 bg-amber-500/5'} p-4 flex items-center gap-3`}>
            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
            <div className="flex-1">
              <p className={`text-sm font-bold ${isLight ? 'text-amber-800' : 'text-amber-300'}`}>Required Training Pending</p>
              <p className={`text-xs ${mutedText}`}>{COURSES.filter(c => c.required && !c.modules.every(m => m.completed)).length} course(s) marked as required. Complete before deadline.</p>
            </div>
            <button onClick={() => setSelectedTrack('all')} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${isLight ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>View</button>
          </div>
        )}

        {/* Course Grid */}
        <div>
          <h3 className={`text-sm font-bold mb-3 flex items-center gap-2`}><BookOpen className={`w-4 h-4 ${accentText}`} /> Courses ({filteredCourses.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCourses.map(course => {
              const completed = course.modules.filter(m => m.completed).length;
              const pct = Math.round((completed / course.modules.length) * 100);
              return (
                <div key={course.id} className={`rounded-2xl border ${cardBorder} ${cardBg} overflow-hidden hover:border-cyan-500/20 transition-all group cursor-pointer`} onClick={() => startCourse(course)}>
                  <div className="h-36 overflow-hidden relative">
                    <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <div className={`absolute inset-0 ${isLight ? 'bg-gradient-to-t from-gray-900/60' : 'bg-gradient-to-t from-[#0A0F1C]/80'}`} />
                    {course.sponsor && <span className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full border ${isLight ? 'bg-white/90 text-gray-700' : 'bg-white/10 text-white border-white/20'}`}>{course.sponsor}</span>}
                    {course.required && <span className={`absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full border ${isLight ? 'bg-red-100 text-red-700 border-red-200' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>Required</span>}
                    <div className="absolute bottom-2 left-3 right-3">
                      <div className={`w-full h-1.5 ${isLight ? 'bg-white/20' : 'bg-white/10'} rounded-full overflow-hidden`}>
                        <div className="h-full rounded-full bg-cyan-400" style={{ width: `${pct}%` }} />
                      </div>
                      <p className="text-[10px] text-white/80 mt-1">{completed}/{course.modules.length} modules • {pct}%</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className={`text-sm font-bold ${isLight ? 'text-[#111827]' : 'text-white'}`}>{course.title}</h4>
                    <p className={`text-xs ${mutedText} mt-1 line-clamp-2`}>{course.description}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className={`text-xs ${accentText} font-bold`}>+{course.totalCredits} credits</span>
                      <span className={`text-[10px] ${mutedText}`}>{course.modules.reduce((a, m) => a + (m.type === 'video' ? 3 : 2), 0)} min total</span>
                    </div>
                    {course.deadline && (
                      <p className={`text-[10px] mt-2 ${isLight ? 'text-red-600' : 'text-red-400'}`}>Complete by {course.deadline}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Leaderboard */}
        <div className={`rounded-2xl border ${cardBorder} ${cardBg} p-5`}>
          <h3 className={`text-sm font-bold mb-3 flex items-center gap-2`}><Trophy className="w-4 h-4 text-amber-400" /> Leaderboard</h3>
          <div className="space-y-2">
            {LEADERBOARD.map((entry, i) => {
              const rank = RANKS.find(r => r.key === entry.rank) || RANKS[0];
              return (
                <div key={entry.name} className={`flex items-center gap-3 p-3 rounded-xl ${subCard} border ${cardBorder}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-amber-100 text-amber-700' : i === 1 ? 'bg-gray-200 text-gray-600' : i === 2 ? 'bg-orange-100 text-orange-700' : isLight ? 'bg-gray-100 text-gray-500' : 'bg-white/5 text-gray-500'}`}>{i + 1}</div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-bold ${isLight ? 'text-[#111827]' : 'text-white'}`}>{entry.name}</p>
                    <p className={`text-[10px] ${mutedText}`}>{entry.role}</p>
                  </div>
                  <div className="flex items-center gap-1"><rank.icon className={`w-3 h-3 ${rank.color}`} /><span className={`text-[10px] ${rank.color}`}>{rank.label}</span></div>
                  <div className="text-right"><p className={`text-xs font-bold font-mono ${isLight ? 'text-[#111827]' : 'text-white'}`}>{entry.credits}</p><p className={`text-[10px] ${mutedText}`}>credits</p></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom nav */}
        <div className="flex justify-center gap-3 pb-6">
          <button onClick={() => navTo('pounce')} className={`px-5 py-2.5 rounded-xl text-xs font-bold border ${cardBorder} ${cardBg} flex items-center gap-2 hover:border-cyan-500/30 transition-all`}>
            <Smartphone className="w-4 h-4 text-emerald-400" /> Field Pounce
          </button>
          <button onClick={() => navTo('rewards')} className={`px-5 py-2.5 rounded-xl text-xs font-bold border ${cardBorder} ${cardBg} flex items-center gap-2 hover:border-cyan-500/30 transition-all`}>
            <Gift className="w-4 h-4 text-amber-400" /> Rewards Catalog
          </button>
          <button onClick={() => navTo('dashboard')} className={`px-5 py-2.5 rounded-xl text-xs font-bold border ${cardBorder} ${cardBg} flex items-center gap-2 hover:border-cyan-500/30 transition-all`}>
            <BarChart3 className="w-4 h-4 text-blue-400" /> Manager Dashboard
          </button>
        </div>
      </div>
    </div>
  );

  /* ═════ COURSE PLAYER VIEW ═════ */
  if (view === 'player' && selectedCourse) {
    const module = selectedCourse.modules[activeModuleIdx];
    const completedCount = selectedCourse.modules.filter(m => m.completed).length;
    return (
      <div className={`min-h-screen ${bg}`}>
        <div className="max-w-5xl mx-auto px-4 lg:px-6 py-6 space-y-4">
          {/* Header */}
          <div className="flex items-center gap-3">
            <button onClick={() => navTo('home')} className={`p-2 rounded-xl border ${cardBorder} ${cardBg}`}><ChevronLeft className="w-4 h-4" /></button>
            <div className="flex-1">
              <h2 className={`text-lg font-bold`}>{selectedCourse.title}</h2>
              <p className={`text-xs ${mutedText}`}>Module {activeModuleIdx + 1} of {selectedCourse.modules.length}: {module.title}</p>
            </div>
            <div className={`px-3 py-1.5 rounded-lg border ${cardBorder} ${subCard}`}>
              <span className={`text-xs font-bold ${accentText}`}>{completedCount}/{selectedCourse.modules.length} complete</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className={`w-full h-2 ${isLight ? 'bg-gray-100' : 'bg-white/10'} rounded-full overflow-hidden`}>
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" style={{ width: `${(completedCount / selectedCourse.modules.length) * 100}%` }} />
          </div>

          {/* Video / Content Area */}
          <div className={`rounded-2xl border ${cardBorder} ${cardBg} overflow-hidden`}>
            {module.type === 'video' ? (
              <div className="aspect-video bg-black relative flex items-center justify-center">
                <div className="text-center">
                  <Play className="w-16 h-16 text-white/30 mx-auto mb-3" />
                  <p className="text-white/50 text-sm">YouTube Video Embed</p>
                  <p className="text-white/30 text-xs mt-1">{module.title} — {module.duration}</p>
                  {module.videoUrl && (
                    <p className={`text-xs ${accentText} mt-2`}>Video ID: {module.videoUrl}</p>
                  )}
                </div>
                {/* Simulate playing overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <div className={`w-full h-1 ${isLight ? 'bg-white/20' : 'bg-white/10'} rounded-full overflow-hidden`}>
                    <div className="h-full bg-cyan-400 rounded-full" style={{ width: '65%' }} />
                  </div>
                  <div className="flex items-center justify-between mt-2 text-white/60 text-xs">
                    <span>1:35 / {module.duration}</span>
                    <span>{module.duration} total</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className={`p-8 ${subCard}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isLight ? 'bg-blue-50' : 'bg-cyan-500/10'}`}>
                    {module.type === 'slides' ? <Monitor className={`w-5 h-5 ${accentText}`} /> : <Link2 className={`w-5 h-5 ${accentText}`} />}
                  </div>
                  <div>
                    <h3 className="font-bold">{module.title}</h3>
                    <p className={`text-xs ${mutedText}`}>{module.type === 'slides' ? 'Interactive Slides' : 'Self-Teaching Resource'} — {module.duration}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    'Key learning point: Identify the component by visual markers',
                    'Look for serial number locations shown in the diagram',
                    'Compare against reference images from manufacturer data',
                  ].map((point, i) => (
                    <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${isLight ? 'bg-white border border-gray-100' : 'bg-white/5 border border-white/5'}`}>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${isLight ? 'bg-cyan-100 text-cyan-700' : 'bg-cyan-500/20 text-cyan-400'}`}>{i + 1}</div>
                      <p className={`text-sm ${isLight ? 'text-[#4B5563]' : 'text-gray-300'}`}>{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Module list */}
          <div className={`rounded-2xl border ${cardBorder} ${cardBg} p-4`}>
            <h4 className={`text-xs font-bold uppercase tracking-wider ${mutedText} mb-3`}>Course Modules</h4>
            <div className="space-y-2">
              {selectedCourse.modules.map((m, i) => (
                <div key={m.id} className={`flex items-center gap-3 p-2.5 rounded-xl transition-all ${i === activeModuleIdx ? (isLight ? 'bg-cyan-50 border border-cyan-200' : 'bg-cyan-500/10 border border-cyan-500/20') : isLight ? 'bg-gray-50 border border-gray-100' : 'bg-white/[0.02] border border-white/5'} ${m.completed ? 'opacity-60' : ''}`}>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${m.completed ? (isLight ? 'bg-emerald-100' : 'bg-emerald-500/10') : (isLight ? 'bg-gray-100' : 'bg-white/5')}`}>
                    {m.completed ? <CheckCircle className={`w-4 h-4 ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} /> : <span className={`text-xs font-bold ${mutedText}`}>{i + 1}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-medium ${isLight ? 'text-[#111827]' : 'text-white'}`}>{m.title}</p>
                    <p className={`text-[10px] ${mutedText}`}>{m.duration} • {m.type === 'video' ? 'Video' : m.type === 'slides' ? 'Interactive' : 'Resource'}</p>
                  </div>
                  {m.completed && m.score && <span className={`text-[10px] font-bold ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`}>{m.score}%</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            {!showQuiz ? (
              <button onClick={() => setShowQuiz(true)} className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${isLight ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:shadow-lg' : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:brightness-110'}`}>
                <BrainCircuit className="w-4 h-4 inline mr-2" /> Take Quiz
              </button>
            ) : (
              <button onClick={() => setShowQuiz(false)} className={`px-4 py-3 rounded-xl text-sm font-bold border ${cardBorder} ${cardBg}`}>
                <ChevronLeft className="w-4 h-4 inline mr-1" /> Back to Content
              </button>
            )}
          </div>

          {/* Quiz Panel */}
          {showQuiz && (
            <div className={`rounded-2xl border ${cardBorder} ${cardBg} p-5 space-y-4`}>
              <h3 className={`text-sm font-bold flex items-center gap-2`}><Target className={`w-4 h-4 ${accentText}`} /> Module Quiz</h3>
              {currentQuizQuestions.map((q, qi) => (
                <div key={q.id} className={`p-4 rounded-xl ${subCard} border ${cardBorder}`}>
                  <p className={`text-sm font-medium mb-3`}><span className={`text-xs ${accentText} font-bold mr-2`}>Q{qi + 1}</span>{q.question}</p>
                  {q.type === 'picture' && (
                    <div className={`h-32 ${isLight ? 'bg-gray-100' : 'bg-white/5'} rounded-xl mb-3 flex items-center justify-center`}>
                      <span className={`text-xs ${mutedText}`}>[Picture Identification Image]</span>
                    </div>
                  )}
                  <div className="space-y-2">
                    {q.options.map((opt, oi) => (
                      <button key={oi} onClick={() => handleQuizAnswer(q.id, oi)} disabled={quizSubmitted}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-all border ${
                          quizSubmitted
                            ? oi === q.correct ? (isLight ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400')
                              : quizAnswers[q.id] === oi ? (isLight ? 'bg-red-50 border-red-300 text-red-700' : 'bg-red-500/10 border-red-500/30 text-red-400')
                              : (isLight ? 'bg-white border-gray-100' : 'bg-white/5 border-white/5')
                            : quizAnswers[q.id] === oi
                              ? (isLight ? 'bg-cyan-50 border-cyan-300 text-cyan-700' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400')
                              : (isLight ? 'bg-white border-gray-100 hover:border-gray-300' : 'bg-white/5 border-white/5 hover:border-white/20')
                        }`}
                      >
                        {quizSubmitted && oi === q.correct && <CheckCircle className="w-3.5 h-3.5 inline mr-2 text-emerald-500" />}
                        {quizSubmitted && quizAnswers[q.id] === oi && oi !== q.correct && <X className="w-3.5 h-3.5 inline mr-2 text-red-500" />}
                        {opt}
                      </button>
                    ))}
                  </div>
                  {quizSubmitted && (
                    <p className={`text-xs mt-2 ${isLight ? 'text-blue-600' : 'text-cyan-400'}`}><strong>Explanation:</strong> {q.explanation}</p>
                  )}
                </div>
              ))}

              {!quizSubmitted ? (
                <button onClick={submitQuiz} className={`w-full py-3 rounded-xl text-sm font-bold transition-all ${isLight ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white' : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'}`}>
                  Submit Quiz
                </button>
              ) : (
                <div className="flex items-center justify-between">
                  <div className={`px-4 py-2 rounded-xl ${quizScore >= 70 ? (isLight ? 'bg-emerald-50 border border-emerald-200' : 'bg-emerald-500/10 border border-emerald-500/20') : (isLight ? 'bg-red-50 border border-red-200' : 'bg-red-500/10 border border-red-500/20')}`}>
                    <span className={`text-sm font-bold ${quizScore >= 70 ? 'text-emerald-600' : 'text-red-600'}`}>{quizScore}% — {quizScore >= 70 ? 'Passed' : 'Failed'}</span>
                  </div>
                  {quizScore >= 70 ? (
                    <button onClick={finishModule} className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${isLight ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'}`}>
                      Continue <ArrowRight className="w-4 h-4 inline ml-1" />
                    </button>
                  ) : (
                    <button onClick={() => { setQuizSubmitted(false); setQuizAnswers({}); }} className={`px-6 py-3 rounded-xl text-sm font-bold border ${cardBorder} ${cardBg}`}>
                      Retry Once
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ═════ WIN SCREEN ═════ */
  if (view === 'win' && selectedCourse) {
    return (
      <div className={`min-h-screen ${bg} flex items-center justify-center px-4`}>
        <div className={`max-w-md w-full rounded-3xl border ${cardBorder} ${cardBg} p-8 text-center`}>
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/30">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h2 className={`text-2xl font-bold mb-1`}>You Now Know!</h2>
          <p className={`text-sm ${mutedText} mb-4`}>{selectedCourse.title} completed successfully</p>

          <div className={`rounded-2xl p-4 mb-4 ${isLight ? 'bg-cyan-50 border border-cyan-200' : 'bg-cyan-500/10 border border-cyan-500/20'}`}>
            <p className={`text-xs ${accentText} font-bold uppercase tracking-wider`}>Credits Earned</p>
            <p className={`text-4xl font-bold font-mono mt-1`}>+{selectedCourse.totalCredits}</p>
            <p className={`text-xs ${mutedText} mt-1`}>Total: {heroCredits} Hero Credits</p>
          </div>

          <div className={`rounded-2xl p-4 mb-6 ${subCard} border ${cardBorder}`}>
            <p className={`text-xs ${mutedText} uppercase font-bold tracking-wider mb-2`}>Badge Unlocked</p>
            <div className="flex items-center justify-center gap-2">
              <currentRank.icon className={`w-5 h-5 ${currentRank.color}`} />
              <span className={`text-sm font-bold ${currentRank.color}`}>{currentRank.label}</span>
            </div>
          </div>

          <div className="space-y-2">
            <button onClick={() => { setSelectedCourse(null); navTo('home'); }} className={`w-full py-3 rounded-xl text-sm font-bold transition-all ${isLight ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white' : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'}`}>
              Continue Learning
            </button>
            <button onClick={() => { setSelectedCourse(null); navTo('rewards'); }} className={`w-full py-3 rounded-xl text-sm font-bold border ${cardBorder} ${cardBg}`}>
              <Gift className="w-4 h-4 inline mr-2" /> Browse Rewards
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ═════ FIELD POUNCE VIEW ═════ */
  if (view === 'pounce') {
    return (
      <div className={`min-h-screen ${bg}`}>
        <div className="max-w-4xl mx-auto px-4 lg:px-6 py-6 space-y-5">
          <div className="flex items-center gap-3">
            <button onClick={() => navTo('home')} className={`p-2 rounded-xl border ${cardBorder} ${cardBg}`}><ChevronLeft className="w-4 h-4" /></button>
            <div>
              <h2 className={`text-xl font-bold flex items-center gap-2`}><Smartphone className={`w-5 h-5 ${accentText}`} /> Field Pounce</h2>
              <p className={`text-xs ${mutedText}`}>Mobile part identification. Works offline. Just-in-time intelligence.</p>
            </div>
          </div>

          {/* Workflow steps */}
          <div className={`rounded-2xl border ${cardBorder} ${cardBg} p-5`}>
            <h3 className={`text-sm font-bold mb-3`}>The Workflow</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['Open Parts Hero', 'Select System', 'Identify Part', 'Price & Order'].map((step, i) => (
                <div key={i} className={`text-center p-3 rounded-xl ${subCard} border ${cardBorder}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mx-auto mb-1 ${isLight ? 'bg-cyan-100 text-cyan-700' : 'bg-cyan-500/20 text-cyan-400'}`}>{i + 1}</div>
                  <p className={`text-xs font-medium`}>{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* System selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {POUNCE_SYSTEMS.map(sys => {
              const Icon = sys.icon;
              const isActive = pounceSystem === sys.id;
              return (
                <button key={sys.id} onClick={() => setPounceSystem(isActive ? null : sys.id)}
                  className={`text-left rounded-2xl border p-4 transition-all ${isActive ? (isLight ? 'border-cyan-300 bg-cyan-50' : 'border-cyan-500/30 bg-cyan-500/10') : `${cardBorder} ${cardBg} hover:border-cyan-500/20`}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isLight ? 'bg-blue-50' : 'bg-cyan-500/10'}`}>
                      <Icon className={`w-5 h-5 ${accentText}`} />
                    </div>
                    <div className="flex-1">
                      <h4 className={`text-sm font-bold`}>{sys.name}</h4>
                      <p className={`text-xs ${mutedText}`}>{sys.steps.length} identification steps</p>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${mutedText} transition-transform ${isActive ? 'rotate-90' : ''}`} />
                  </div>
                  {isActive && (
                    <div className="mt-3 space-y-2 pl-13">
                      {sys.steps.map((step, i) => (
                        <div key={i} className={`flex items-center gap-2 p-2 rounded-lg ${subCard}`}>
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${isLight ? 'bg-cyan-100 text-cyan-700' : 'bg-cyan-500/20 text-cyan-400'}`}>{i + 1}</div>
                          <span className={`text-xs ${isLight ? 'text-[#4B5563]' : 'text-gray-300'}`}>{step}</span>
                        </div>
                      ))}
                      <button className={`w-full mt-2 py-2 rounded-xl text-xs font-bold ${isLight ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white' : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'}`}>
                        Launch Identification Tool
                      </button>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Offline indicator */}
          <div className={`rounded-2xl border ${isLight ? 'border-emerald-200 bg-emerald-50' : 'border-emerald-500/20 bg-emerald-500/5'} p-4 flex items-center gap-3`}>
            <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
            <div>
              <p className={`text-sm font-bold ${isLight ? 'text-emerald-800' : 'text-emerald-400'}`}>Offline Mode Ready</p>
              <p className={`text-xs ${mutedText}`}>All identification data cached for field reps in low-signal fleet yards.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ═════ REWARDS VIEW ═════ */
  if (view === 'rewards') {
    const tiers = ['bronze', 'silver', 'gold'] as const;
    return (
      <div className={`min-h-screen ${bg}`}>
        <div className="max-w-5xl mx-auto px-4 lg:px-6 py-6 space-y-5">
          <div className="flex items-center gap-3">
            <button onClick={() => navTo('home')} className={`p-2 rounded-xl border ${cardBorder} ${cardBg}`}><ChevronLeft className="w-4 h-4" /></button>
            <div>
              <h2 className={`text-xl font-bold flex items-center gap-2`}><Gift className={`w-5 h-5 text-amber-400`} /> Rewards Catalog</h2>
              <p className={`text-xs ${mutedText}`}>Redeem Hero Credits for real prizes</p>
            </div>
            <div className={`ml-auto px-4 py-2 rounded-xl border ${cardBorder} ${cardBg} flex items-center gap-2`}>
              <Flame className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-bold font-mono">{heroCredits}</span>
              <span className={`text-[10px] ${mutedText}`}>credits</span>
            </div>
          </div>

          {tiers.map(tier => {
            const tierRewards = REWARDS.filter(r => r.tier === tier);
            return (
              <div key={tier}>
                <h3 className={`text-sm font-bold mb-3 flex items-center gap-2 uppercase tracking-wider`}>
                  <Gem className={`w-4 h-4 ${tier === 'bronze' ? 'text-amber-500' : tier === 'silver' ? 'text-gray-400' : 'text-yellow-400'}`} />
                  {tier === 'bronze' ? '$10–50' : tier === 'silver' ? '$50–150' : '$150–500'}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {tierRewards.map(reward => (
                    <div key={reward.id} className={`rounded-2xl border ${cardBorder} ${cardBg} p-4 text-center`}>
                      <div className={`h-24 rounded-xl mb-3 flex items-center justify-center ${isLight ? 'bg-gray-100' : 'bg-white/5'}`}>
                        <Gift className={`w-8 h-8 ${tier === 'bronze' ? 'text-amber-400' : tier === 'silver' ? 'text-gray-400' : 'text-yellow-400'}`} />
                      </div>
                      <h4 className={`text-xs font-bold mb-1`}>{reward.name}</h4>
                      <p className={`text-sm font-bold font-mono ${accentText} mb-3`}>{reward.credits} credits</p>
                      <button onClick={() => { if (heroCredits >= reward.credits) { showToast(`${reward.name} redeemed!`, 'success'); setHeroCredits(prev => prev - reward.credits); } else { showToast(`Need ${reward.credits - heroCredits} more credits`, 'error'); } }}
                        className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${heroCredits >= reward.credits ? (isLight ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white' : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white') : `opacity-50 cursor-not-allowed ${isLight ? 'bg-gray-100 text-gray-400' : 'bg-white/5 text-gray-600'}`}`}>
                        {heroCredits >= reward.credits ? 'Redeem' : 'Locked'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* ═════ MANAGER DASHBOARD VIEW ═════ */
  if (view === 'dashboard') {
    const teamData = [
      { name: 'Jordan P.', role: 'Inside Sales', courses: 12, credits: 340, requiredDone: 2, requiredTotal: 2, lastActive: '2 min ago' },
      { name: 'Sarah M.', role: 'Outside Sales', courses: 9, credits: 285, requiredDone: 1, requiredTotal: 2, lastActive: '15 min ago' },
      { name: 'Mike R.', role: 'Technician', courses: 8, credits: 220, requiredDone: 2, requiredTotal: 2, lastActive: '1 hr ago' },
      { name: 'Connor T.', role: 'Inside Sales', courses: 6, credits: 180, requiredDone: 0, requiredTotal: 2, lastActive: '3 hrs ago' },
      { name: 'Danny K.', role: 'Parts Manager', courses: 5, credits: 150, requiredDone: 1, requiredTotal: 2, lastActive: '5 hrs ago' },
    ];
    return (
      <div className={`min-h-screen ${bg}`}>
        <div className="max-w-6xl mx-auto px-4 lg:px-6 py-6 space-y-5">
          <div className="flex items-center gap-3">
            <button onClick={() => navTo('home')} className={`p-2 rounded-xl border ${cardBorder} ${cardBg}`}><ChevronLeft className="w-4 h-4" /></button>
            <div>
              <h2 className={`text-xl font-bold flex items-center gap-2`}><BarChart3 className={`w-5 h-5 ${accentText}`} /> Manager Dashboard</h2>
              <p className={`text-xs ${mutedText}`}>Team completion, required training, budget tracking</p>
            </div>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: 'Team Members', value: teamData.length, icon: Users },
              { label: 'Avg Completion', value: '73%', icon: TrendingUp },
              { label: 'Total Credits Earned', value: teamData.reduce((a, t) => a + t.credits, 0), icon: Flame },
              { label: 'Required Pending', value: teamData.filter(t => t.requiredDone < t.requiredTotal).length, icon: AlertTriangle },
            ].map((s, i) => (
              <div key={i} className={`rounded-2xl border ${cardBorder} ${cardBg} p-4 text-center`}>
                <s.icon className={`w-5 h-5 ${accentText} mx-auto mb-2`} />
                <p className={`text-2xl font-bold font-mono`}>{s.value}</p>
                <p className={`text-[10px] ${mutedText} uppercase tracking-wider font-bold mt-1`}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Team table */}
          <div className={`rounded-2xl border ${cardBorder} ${cardBg} overflow-hidden`}>
            <div className={`px-5 py-4 border-b ${cardBorder} flex items-center justify-between`}>
              <h3 className={`text-sm font-bold`}>Team Completions</h3>
              <button className={`text-xs font-bold ${accentText}`}>Export to Excel</button>
            </div>
            <div className={`divide-y ${isLight ? 'divide-gray-100' : 'divide-white/5'}`}>
              {teamData.map(member => (
                <div key={member.name} className={`flex items-center gap-4 px-5 py-3 ${isLight ? 'hover:bg-gray-50' : 'hover:bg-white/[0.02]'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${isLight ? 'bg-blue-100 text-blue-700' : 'bg-cyan-500/20 text-cyan-400'}`}>{member.name.charAt(0)}</div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-bold`}>{member.name}</p>
                    <p className={`text-[10px] ${mutedText}`}>{member.role}</p>
                  </div>
                  <div className="hidden sm:block text-center">
                    <p className={`text-xs font-bold font-mono`}>{member.courses}</p>
                    <p className={`text-[10px] ${mutedText}`}>courses</p>
                  </div>
                  <div className="hidden sm:block text-center">
                    <p className={`text-xs font-bold font-mono`}>{member.credits}</p>
                    <p className={`text-[10px] ${mutedText}`}>credits</p>
                  </div>
                  <div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border ${member.requiredDone >= member.requiredTotal ? (isLight ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20') : (isLight ? 'bg-red-100 text-red-700 border-red-200' : 'bg-red-500/10 text-red-400 border-red-500/20')}`}>
                      {member.requiredDone}/{member.requiredTotal} required
                    </span>
                  </div>
                  <div className="hidden md:block">
                    <p className={`text-[10px] ${mutedText}`}>{member.lastActive}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Budget tracker */}
          <div className={`rounded-2xl border ${cardBorder} ${cardBg} p-5`}>
            <h3 className={`text-sm font-bold mb-3 flex items-center gap-2`}><DollarSign className={`w-4 h-4 ${accentText}`} /> Prize Budget</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className={`w-full h-3 ${isLight ? 'bg-gray-100' : 'bg-white/10'} rounded-full overflow-hidden`}>
                  <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500" style={{ width: '62%' }} />
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold font-mono`}>$310 / $500</p>
                <p className={`text-[10px] ${mutedText}`}>spent this month</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ═════ QUIZ VIEW (standalone redirect) ═════ */
  return (
    <div className={`min-h-screen ${bg} flex items-center justify-center`}>
      <button onClick={() => navTo('home')} className={`px-6 py-3 rounded-xl text-sm font-bold ${isLight ? 'bg-blue-600 text-white' : 'bg-cyan-500 text-white'}`}>
        Return to Academy
      </button>
    </div>
  );
}
