import { useState } from 'react';
import { Package, Clock, CheckCircle, Truck, XCircle, Search, Filter } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: number;
  total: number;
  vendor: string;
  eta?: string;
}

const mockOrders: Order[] = [
  { id: '1', orderNumber: 'PH-2024-0891', date: '2024-12-15', status: 'Delivered', items: 8, total: 1247.50, vendor: 'Fleetguard Direct', eta: 'Delivered Dec 18' },
  { id: '2', orderNumber: 'PH-2024-0890', date: '2024-12-14', status: 'Shipped', items: 4, total: 489.99, vendor: 'Cummins Parts', eta: 'Dec 20-22' },
  { id: '3', orderNumber: 'PH-2024-0885', date: '2024-12-10', status: 'Processing', items: 12, total: 2845.00, vendor: 'Detroit Diesel', eta: 'Dec 28-30' },
  { id: '4', orderNumber: 'PH-2024-0880', date: '2024-12-05', status: 'Pending', items: 2, total: 189.00, vendor: 'PACCAR Parts', eta: 'Jan 05-08' },
  { id: '5', orderNumber: 'PH-2024-0875', date: '2024-11-28', status: 'Delivered', items: 6, total: 945.75, vendor: 'Bendix Brakes', eta: 'Delivered Dec 02' },
  { id: '6', orderNumber: 'PH-2024-0870', date: '2024-11-20', status: 'Cancelled', items: 3, total: 324.50, vendor: 'WIX Filters', eta: 'N/A' },
];

const statusConfig = {
  Pending: { icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
  Processing: { icon: Package, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  Shipped: { icon: Truck, color: 'text-sky-500', bg: 'bg-sky-500/10', border: 'border-sky-500/20' },
  Delivered: { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  Cancelled: { icon: XCircle, color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20' },
};

export default function Orders() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [filter, setFilter] = useState<string>('All');
  const [search, setSearch] = useState('');

  const filtered = mockOrders.filter(o => {
    const matchesFilter = filter === 'All' || o.status === filter;
    const matchesSearch = o.orderNumber.toLowerCase().includes(search.toLowerCase()) || o.vendor.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const cardBg = isLight ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)]' : 'bg-white/5 backdrop-blur-md';
  const headingColor = isLight ? 'text-[#111827]' : 'text-white';
  const bodyColor = isLight ? 'text-[#4B5563]' : 'text-gray-400';
  const borderColor = isLight ? 'border-gray-200' : 'border-white/10';
  const inputBg = isLight ? 'bg-gray-50 border-gray-200 focus:border-blue-400' : 'bg-white/5 border-white/10 focus:border-cyan-400/50';

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className={`text-2xl font-bold ${headingColor} mb-1`}>Orders & Builds</h1>
        <p className={bodyColor}>Track your parts orders, deliveries, and build history.</p>
      </div>

      <div className={`rounded-2xl ${cardBg} border ${borderColor} p-5 mb-6`}>
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${inputBg} transition-colors w-full sm:w-72`}>
            <Search className={`w-4 h-4 ${isLight ? 'text-gray-400' : 'text-gray-500'}`} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search orders or vendors..."
              className={`bg-transparent outline-none text-sm w-full ${isLight ? 'text-gray-900 placeholder:text-gray-400' : 'text-white placeholder:text-gray-500'}`}
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className={`w-4 h-4 ${bodyColor}`} />
            {['All', 'Pending', 'Processing', 'Shipped', 'Delivered'].map(s => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filter === s
                    ? isLight ? 'bg-blue-600 text-white' : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : isLight ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/5'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className={`text-center py-16 rounded-2xl ${cardBg} border ${borderColor}`}>
            <Package className={`w-10 h-10 mx-auto mb-3 ${isLight ? 'text-gray-300' : 'text-gray-700'}`} />
            <p className={bodyColor}>No orders found.</p>
          </div>
        )}
        {filtered.map(order => {
          const cfg = statusConfig[order.status];
          const StatusIcon = cfg.icon;
          return (
            <div key={order.id} className={`rounded-xl ${cardBg} border ${borderColor} p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 transition-all hover:scale-[1.005]`}>
              <div className={`w-10 h-10 rounded-lg ${cfg.bg} border ${cfg.border} flex items-center justify-center flex-shrink-0`}>
                <StatusIcon className={`w-5 h-5 ${cfg.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={`font-semibold text-sm ${headingColor}`}>{order.orderNumber}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${cfg.bg} ${cfg.color} ${cfg.border}`}>{order.status}</span>
                </div>
                <p className={`text-xs ${bodyColor}`}>{order.vendor} &middot; {order.items} items &middot; {order.date}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className={`font-bold text-sm ${headingColor}`}>${order.total.toFixed(2)}</p>
                <p className={`text-xs ${bodyColor}`}>{order.eta}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
