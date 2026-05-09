import { X, Minus, Plus, Trash2, Wrench, FileText, Copy, Check, ShoppingCart} from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/contexts/ToastContext';
import { useState } from 'react';

export default function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalItems, totalPrice } = useCart();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const copyForDMS = () => {
    const lines = items.map(i =>
      `${i.quantity}\t${i.partNumber}\t${i.name}\t${i.brand}\t$${i.price.toFixed(2)}`
    );
    const text = [
      'PARTS HERO - QUICK BUILD SHEET',
      new Date().toLocaleDateString(),
      '',
      'QTY\tPART #\tNAME\tBRAND\tPRICE',
      ...lines,
      '',
      `TOTAL: $${totalPrice.toFixed(2)}`,
    ].join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    showToast('Copied for Karmak / Procede / CDK / DSI', 'success');
  };

  return (
    <>
      {/* Backdrop */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[440px] bg-[#0B1121] border-l border-white/10 z-50 transform transition-transform duration-300 ease-out shadow-2xl ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <ShoppingCart className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Quick Build Sheet</h2>
              <p className="text-[11px] text-gray-500">
                {totalItems > 0 ? `${totalItems} item${totalItems > 1 ? 's' : ''}` : 'Empty'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex flex-col h-[calc(100%-180px)] overflow-y-auto p-4 space-y-2">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-16">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                <Wrench className="w-8 h-8 text-gray-600" />
              </div>
              <p className="text-gray-400 text-sm font-medium">Your build sheet is empty</p>
              <p className="text-gray-600 text-xs mt-1 max-w-[200px]">
                Add parts from search or garage to see them here.
              </p>
            </div>
          ) : (
            items.map(item => (
              <div
                key={item.id + (item.truckId || '')}
                className="group bg-white/[0.03] hover:bg-white/[0.05] border border-white/5 hover:border-white/10 rounded-xl p-3 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                    <Wrench className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{item.name}</p>
                    <p className="text-[11px] text-gray-500 font-mono mt-0.5">{item.partNumber} • {item.brand}</p>
                    {item.truckId && (
                      <p className="text-[10px] text-amber-400 mt-1">Truck: {item.truckId}</p>
                    )}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1.5 text-gray-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-white/5">
                  <div className="flex items-center gap-1 bg-white/5 rounded-lg border border-white/10">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1.5 text-gray-400 hover:text-white transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-semibold text-white w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1.5 text-gray-400 hover:text-white transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white font-mono">${(item.price * item.quantity).toFixed(2)}</p>
                    <p className="text-[10px] text-gray-600">${item.price.toFixed(2)} each</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10 bg-[#0B1121]">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-xs text-gray-500">{totalItems} item{totalItems > 1 ? 's' : ''}</span>
              <span className="text-lg font-bold text-cyan-400 font-mono">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={copyForDMS}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-xs font-medium hover:border-white/20 transition-all"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'DMS Copy'}
              </button>
              <button
                onClick={() => { setIsCartOpen(false); showToast('Opening full build sheet...', 'info'); }}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-semibold hover:brightness-110 transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                Full Sheet
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}