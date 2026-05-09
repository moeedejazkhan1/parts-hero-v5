import { Link, useLocation } from 'react-router';
import { useState } from 'react';
import {
  LayoutDashboard, Search, MessageSquare, ShoppingCart, ClipboardList,
  Truck, Database, Tag, GraduationCap, Newspaper, LogOut,
  ChevronDown, Star, Sun, Moon, FileText
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useCart } from '@/contexts/CartContext';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  badge?: number;
}

const mainNav: NavItem[] = [
  { icon: LayoutDashboard, label: 'Command Center', path: '/dashboard' },
  { icon: Search, label: 'Part Search', path: '/search' },
  { icon: MessageSquare, label: 'Chat / AI', path: '/chat' },
  { icon: ClipboardList, label: 'Orders & Builds', path: '/orders' },
  { icon: ShoppingCart, label: 'Build Sheet', path: '/cart', badge: 0 },
];

const dataNav: NavItem[] = [
  { icon: Truck, label: 'Garage / Fleets', path: '/garage' },
  { icon: Database, label: 'Vendor Vault', path: '/vault' },
  { icon: Tag, label: 'Promos & Deals', path: '/promos' },
  { icon: GraduationCap, label: 'Academy', path: '/academy' },
  { icon: Newspaper, label: 'Newsroom', path: '/news' },
  { icon: Truck, label: 'Delivery Hero', path: '/delivery' },
];

export default function Navigation() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { totalItems } = useCart();
  const location = useLocation();
  const [expanded, setExpanded] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);

  const isLight = theme === 'light';

  const navLinkClass = (path: string) => {
    const active = location.pathname === path;
    return `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
      active
        ? isLight
          ? 'bg-blue-50 text-blue-700 shadow-sm border border-blue-100'
          : 'bg-white/10 text-white border border-white/10'
        : isLight
          ? 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
          : 'text-gray-400 hover:bg-white/5 hover:text-white'
    }`;
  };

  const iconClass = (path: string) => {
    const active = location.pathname === path;
    return active
      ? isLight ? 'text-blue-600' : 'text-cyan-400'
      : isLight ? 'text-gray-400 group-hover:text-gray-600' : 'text-gray-500 group-hover:text-gray-300';
  };

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={`lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg ${isLight ? 'bg-white text-gray-800 shadow-lg border border-gray-200' : 'bg-white/10 text-white backdrop-blur-md border border-white/10'}`}
      >
        {expanded ? <span className="text-sm font-bold">✕</span> : <span className="text-sm font-bold">☰</span>}
      </button>

      <nav
        className={`fixed top-0 left-0 h-full z-40 flex flex-col transition-all duration-300 border-r ${
          isLight
            ? 'bg-white border-gray-200 shadow-xl'
            : 'bg-[#0B1121]/95 backdrop-blur-xl border-white/10'
        } ${expanded ? 'w-64 translate-x-0' : 'w-0 -translate-x-full lg:w-16 lg:translate-x-0'}`}
      >
        {/* Logo */}
        <div className={`p-5 border-b ${isLight ? 'border-gray-100' : 'border-white/10'}`}>
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center flex-shrink-0">
              <Star className="w-5 h-5 text-white" />
            </div>
            {expanded && (
              <div>
                <div className={`text-sm font-bold tracking-tight ${isLight ? 'text-gray-900' : 'text-white'}`}>
                  <span className={isLight ? 'text-blue-600' : 'text-cyan-400'}>PARTS</span>HERO
                </div>
                <div className={`text-[10px] font-mono ${isLight ? 'text-gray-400' : 'text-gray-600'}`}>COMMAND CENTER</div>
              </div>
            )}
          </Link>
        </div>

        {/* Main nav */}
        <div className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
          {mainNav.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={navLinkClass(item.path)}
            >
              <item.icon className={`w-[18px] h-[18px] ${iconClass(item.path)}`} />
              {expanded && (
                <>
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.label === 'Build Sheet' && totalItems > 0 && (
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${isLight ? 'bg-blue-600 text-white' : 'bg-cyan-500 text-white'}`}>
                      {totalItems}
                    </span>
                  )}
                </>
              )}
            </Link>
          ))}

          {expanded && (
            <div className={`pt-4 mt-4 border-t ${isLight ? 'border-gray-100' : 'border-white/10'}`}>
              <div className={`px-3 mb-2 text-[10px] font-bold uppercase tracking-wider ${isLight ? 'text-gray-400' : 'text-gray-600'}`}>
                Data & Intel
              </div>
            </div>
          )}

          {dataNav.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={navLinkClass(item.path)}
            >
              <item.icon className={`w-[18px] h-[18px] ${iconClass(item.path)}`} />
              {expanded && <span className="flex-1 truncate">{item.label}</span>}
            </Link>
          ))}

          {/* ═══ ABOUT / INVESTOR PAGE LINK ═══ */}
          {expanded && (
            <div className={`pt-4 mt-4 border-t ${isLight ? 'border-gray-100' : 'border-white/10'}`}>
              <div className={`px-3 mb-2 text-[10px] font-bold uppercase tracking-wider ${isLight ? 'text-gray-400' : 'text-gray-600'}`}>
                Company
              </div>
            </div>
          )}

          <Link
            to="/about"
            className={navLinkClass('/about')}
          >
            <FileText className={`w-[18px] h-[18px] ${iconClass('/about')}`} />
            {expanded && <span className="flex-1 truncate">About / Investor</span>}
          </Link>
        </div>

        {/* Bottom section */}
        <div className={`p-3 border-t ${isLight ? 'border-gray-100' : 'border-white/10'} space-y-2`}>
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              isLight
                ? 'text-gray-600 hover:bg-gray-100'
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {isLight ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
            {expanded && <span>{isLight ? 'Dark Mode' : 'Light Mode'}</span>}
          </button>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isLight
                  ? 'text-gray-600 hover:bg-gray-100'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className={`w-[18px] h-[18px] rounded-full flex items-center justify-center text-[10px] font-bold ${
                isLight ? 'bg-blue-100 text-blue-700' : 'bg-cyan-500/20 text-cyan-400'
              }`}>
                {user?.name?.charAt(0) || 'U'}
              </div>
              {expanded && (
                <>
                  <span className="flex-1 truncate text-left">{user?.name || 'User'}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                </>
              )}
            </button>

            {profileOpen && expanded && (
              <div className={`absolute bottom-full left-0 right-0 mb-1 rounded-xl border shadow-lg overflow-hidden ${
                isLight
                  ? 'bg-white border-gray-200'
                  : 'bg-[#0B1121] border-white/10'
              }`}>
                <div className={`px-3 py-2 text-xs ${isLight ? 'text-gray-500 border-b border-gray-100' : 'text-gray-500 border-b border-white/10'}`}>
                  {user?.email || 'user@example.com'}
                </div>
                <button
                  onClick={() => { logout(); setProfileOpen(false); }}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${
                    isLight
                      ? 'text-red-600 hover:bg-red-50'
                      : 'text-red-400 hover:bg-red-500/10'
                  }`}
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
