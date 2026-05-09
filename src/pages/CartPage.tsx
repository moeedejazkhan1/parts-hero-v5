import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/contexts/ToastContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Wrench, Trash2, Minus, Plus, Copy, Check, FileDown, Printer, ShoppingCart, AlertTriangle, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, totalItems, totalPrice } = useCart();
  const { showToast } = useToast();
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [copied, setCopied] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);

  const cardBg = isLight ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)]' : 'bg-white/5 backdrop-blur-md';
  const headingColor = isLight ? 'text-[#111827]' : 'text-white';
  const bodyColor = isLight ? 'text-[#4B5563]' : 'text-gray-400';
  const borderColor = isLight ? 'border-gray-200' : 'border-white/10';
  const tableHeaderBg = isLight ? 'bg-gray-50' : 'bg-white/5';
  const tableRowHover = isLight ? 'hover:bg-gray-50' : 'hover:bg-white/5';
  const inputBg = isLight ? 'bg-gray-50 border-gray-200' : 'bg-white/5 border-white/10';
  const btnPrimary = isLight ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-cyan-500 hover:bg-cyan-400 text-black';
  const btnSecondary = isLight ? 'bg-gray-100 hover:bg-gray-200 text-gray-700' : 'bg-white/10 hover:bg-white/20 text-white';

  const copyForDMS = () => {
    const lines = items.map(i => `${i.quantity}\t${i.partNumber}\t${i.name}\t${i.brand}\t$${i.price.toFixed(2)}\t$${(i.price * i.quantity).toFixed(2)}`);
    const text = `PARTS HERO BUILD SHEET\t${new Date().toLocaleDateString()}\n\nQTY\tPART #\tNAME\tBRAND\tPRICE\tTOTAL\n${lines.join('\n')}\n\n\t\t\t\tTOTAL:\t$${totalPrice.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    showToast('Copied tab-delimited for DMS (Karmak/Procede/CDK)', 'success');
  };

  const exportCSV = () => {
    const headers = ['Quantity', 'Part Number', 'Name', 'Brand', 'Price', 'Line Total'];
    const rows = items.map(i => [i.quantity, i.partNumber, i.name, i.brand, i.price.toFixed(2), (i.price * i.quantity).toFixed(2)]);
    const csv = [headers.join(','), ...rows.map(r => r.map(c => `"${c}"`).join(',')), `",,,,Total,$${totalPrice.toFixed(2)}"`].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `build-sheet-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('CSV exported', 'success');
  };

  const printSheet = () => {
    window.print();
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className={`text-2xl font-bold ${headingColor} mb-1`}>Build Sheet</h1>
          <p className={bodyColor}>Manage parts lists, export to DMS, and send RFQs.</p>
        </div>
        <div className="flex items-center gap-2">
          {items.length > 0 && (
            <>
              <button onClick={copyForDMS} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${btnSecondary}`}>
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy for DMS'}
              </button>
              <button onClick={exportCSV} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${btnSecondary}`}>
                <FileDown className="w-4 h-4" /> CSV
              </button>
              <button onClick={printSheet} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${btnSecondary}`}>
                <Printer className="w-4 h-4" /> Print
              </button>
            </>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div className={`rounded-2xl ${cardBg} border ${borderColor} p-12 text-center`}>
          <ShoppingCart className={`w-12 h-12 mx-auto mb-4 ${isLight ? 'text-gray-300' : 'text-gray-700'}`} />
          <h3 className={`text-lg font-semibold ${headingColor} mb-1`}>Your build sheet is empty</h3>
          <p className={`text-sm ${bodyColor} mb-6`}>Browse Part Search and add parts to start a build.</p>
          <a href="/search" className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${btnPrimary}`}>
            <ArrowRight className="w-4 h-4" /> Go to Part Search
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className={`rounded-2xl ${cardBg} border ${borderColor} overflow-hidden`}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className={`${tableHeaderBg} border-b ${borderColor}`}>
                      <th className={`text-left px-4 py-3 font-semibold ${bodyColor}`}>Part</th>
                      <th className={`text-left px-4 py-3 font-semibold ${bodyColor}`}>Brand</th>
                      <th className={`text-left px-4 py-3 font-semibold ${bodyColor}`}>Price</th>
                      <th className={`text-center px-4 py-3 font-semibold ${bodyColor}`}>Qty</th>
                      <th className={`text-right px-4 py-3 font-semibold ${bodyColor}`}>Total</th>
                      <th className={`px-4 py-3 w-10`}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map(item => (
                      <tr key={item.id + (item.truckId || '')} className={`border-b ${borderColor} ${tableRowHover} transition-colors`}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            {item.image ? (
                              <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover border border-gray-200/20" />
                            ) : (
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isLight ? 'bg-gray-100' : 'bg-white/5'}`}>
                                <Wrench className={`w-4 h-4 ${isLight ? 'text-gray-400' : 'text-gray-500'}`} />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className={`font-medium truncate ${headingColor}`}>{item.name}</p>
                              <p className={`text-xs ${bodyColor}`}>{item.partNumber}</p>
                            </div>
                          </div>
                        </td>
                        <td className={`px-4 py-3 ${bodyColor}`}>{item.brand}</td>
                        <td className={`px-4 py-3 ${bodyColor}`}>${item.price.toFixed(2)}</td>
                        <td className="px-4 py-3">
                          <div className={`flex items-center justify-center gap-1 rounded-lg border ${inputBg} p-0.5 w-fit mx-auto`}>
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className={`w-7 h-7 flex items-center justify-center rounded-md ${isLight ? 'hover:bg-gray-200 text-gray-600' : 'hover:bg-white/10 text-gray-400'} transition-colors`}>
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className={`w-7 text-center text-xs font-semibold ${headingColor}`}>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className={`w-7 h-7 flex items-center justify-center rounded-md ${isLight ? 'hover:bg-gray-200 text-gray-600' : 'hover:bg-white/10 text-gray-400'} transition-colors`}>
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                        <td className={`px-4 py-3 text-right font-semibold ${headingColor}`}>${(item.price * item.quantity).toFixed(2)}</td>
                        <td className="px-4 py-3">
                          <button onClick={() => removeFromCart(item.id)} className={`p-1.5 rounded-lg transition-colors ${isLight ? 'text-gray-400 hover:text-red-500 hover:bg-red-50' : 'text-gray-500 hover:text-red-400 hover:bg-red-500/10'}`}>
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className={`rounded-2xl ${cardBg} border ${borderColor} p-5`}>
              <h3 className={`font-semibold ${headingColor} mb-4`}>Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className={`flex justify-between ${bodyColor}`}>
                  <span>Items</span>
                  <span className={headingColor}>{totalItems}</span>
                </div>
                <div className={`flex justify-between ${bodyColor}`}>
                  <span>Subtotal</span>
                  <span className={headingColor}>${totalPrice.toFixed(2)}</span>
                </div>
                <div className={`flex justify-between ${bodyColor}`}>
                  <span>Shipping</span>
                  <span className={headingColor}>Calculated at checkout</span>
                </div>
                <div className={`border-t ${borderColor} pt-2 mt-2 flex justify-between font-bold text-base ${headingColor}`}>
                  <span>Estimated Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
              <button className={`w-full mt-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${btnPrimary}`}>
                Request Quote (RFQ)
              </button>
              <button onClick={() => setShowClearModal(true)} className={`w-full mt-2 py-2 rounded-xl text-xs font-medium transition-colors ${isLight ? 'text-red-600 hover:bg-red-50' : 'text-red-400 hover:bg-red-500/10'}`}>
                Clear Build Sheet
              </button>
            </div>

            <div className={`rounded-2xl ${cardBg} border ${borderColor} p-5`}>
              <h3 className={`font-semibold ${headingColor} mb-2`}>DMS Export Tips</h3>
              <p className={`text-xs ${bodyColor} leading-relaxed`}>
                Copy tab-delimited format and paste directly into Karmak, Procede, CDK, or DSI. CSV export works with Excel and Google Sheets.
              </p>
            </div>
          </div>
        </div>
      )}

      {showClearModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowClearModal(false)} />
          <div className={`relative rounded-2xl ${cardBg} border ${borderColor} p-6 max-w-sm w-full shadow-2xl`}>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${isLight ? 'bg-red-100' : 'bg-red-500/10'}`}>
              <AlertTriangle className={`w-6 h-6 ${isLight ? 'text-red-600' : 'text-red-400'}`} />
            </div>
            <h3 className={`text-lg font-bold text-center ${headingColor} mb-1`}>Clear Build Sheet?</h3>
            <p className={`text-sm text-center ${bodyColor} mb-6`}>This will remove all {totalItems} items. This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowClearModal(false)} className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${btnSecondary}`}>Cancel</button>
              <button onClick={() => { clearCart(); setShowClearModal(false); }} className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all bg-red-600 hover:bg-red-700 text-white`}>Clear All</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
