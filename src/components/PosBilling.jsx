import React, { useState } from 'react';
import { Search, Plus, Minus, Trash2, QrCode, Camera, CheckCircle2, ArrowRight, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function PosBilling() {
  const { catalog, cart, addToCart, updateCartQty, clearCart, completeOrder, showToast } = useStore();
  const [selectedCat, setSelectedCat] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showQrModal, setShowQrModal] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const categories = [
    { id: "all", label: "All Items" },
    { id: "staples", label: "Staples & Grains" },
    { id: "oil", label: "Cooking Oil" },
    { id: "snacks", label: "Instant Foods" },
    { id: "personal", label: "Personal Care" }
  ];

  const filteredItems = catalog.filter(item => {
    const matchesCat = selectedCat === "all" || item.cat === selectedCat;
    const matchesQuery = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSimulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      const randomItem = catalog[Math.floor(Math.random() * catalog.length)];
      addToCart(randomItem);
      setIsScanning(false);
      showToast(`📷 Barcode Scanned: ${randomItem.name}`);
    }, 900);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Product Catalog (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          {/* Top Bar: Search & Scanner */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search Atta, Oil, Maggi, Toor Dal..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 bg-slate-50 focus:bg-white transition"
              />
            </div>

            <button
              onClick={handleSimulateScan}
              disabled={isScanning}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white transition shadow-sm"
            >
              <Camera className="w-4 h-4 text-cyan-400" />
              <span>{isScanning ? "Scanning Barcode..." : "Scan Item Barcode"}</span>
            </button>
          </div>

          {/* Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                  selectedCat === cat.id
                    ? 'bg-[#0051D5] text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filteredItems.map(item => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 border border-slate-200 hover:border-blue-300 hover:shadow-md transition group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-2xl mb-3 group-hover:scale-105 transition-transform">
                    {item.emoji}
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs line-clamp-2 mb-1">
                    {item.name}
                  </h4>
                  <div className="text-[11px] text-slate-500 mb-3">
                    Stock: <span className="font-semibold text-slate-700">{item.stock} in store</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <div className="font-extrabold text-sm text-[#0B1C30]">
                    ₹{item.price.toFixed(2)}
                  </div>
                  <button
                    onClick={() => addToCart(item)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-50 text-blue-700 hover:bg-[#0051D5] hover:text-white transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Itemized Cart Drawer (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm sticky top-24">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-sm">Itemized Checkout Cart</h3>
              {cartItemCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-blue-100 text-blue-800">
                  {cartItemCount}
                </span>
              )}
            </div>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-rose-500 hover:text-rose-700 flex items-center gap-1 font-semibold"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {/* Cart Items List */}
          {cart.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
                <Search className="w-5 h-5 text-slate-300" />
              </div>
              <p className="text-xs font-medium">Cart is currently empty</p>
              <p className="text-[11px] text-slate-400 mt-1">Tap items on the catalog or scan barcodes to begin billing</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cart.map(item => (
                <div key={item.product.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex-1 pr-2">
                    <h5 className="font-bold text-xs text-slate-800 line-clamp-1">{item.product.name}</h5>
                    <div className="text-[11px] text-slate-500">
                      ₹{item.product.price} × {item.quantity} = <span className="font-bold text-slate-700">₹{(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Quantity Pills */}
                  <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg p-0.5 shadow-xs">
                    <button
                      onClick={() => updateCartQty(item.product.id, -1)}
                      className="p-1 rounded text-slate-500 hover:text-rose-600 hover:bg-slate-100 transition"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-xs font-bold text-slate-900">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQty(item.product.id, 1)}
                      className="p-1 rounded text-slate-500 hover:text-blue-600 hover:bg-slate-100 transition"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bill Summary */}
          {cart.length > 0 && (
            <div className="pt-4 border-t border-slate-200 mt-4 space-y-2">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Subtotal ({cartItemCount} items)</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>GST (Kirana Staples 0%)</span>
                <span>₹0.00</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-dashed border-slate-200">
                <span>Total Payable</span>
                <span className="text-[#0051D5]">₹{cartTotal.toFixed(2)}</span>
              </div>

              {/* Action Buttons */}
              <button
                onClick={() => setShowQrModal(true)}
                className="w-full mt-3 py-3 px-4 rounded-xl font-bold text-xs bg-[#0051D5] hover:bg-blue-700 text-white flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-transform active:scale-98"
              >
                <QrCode className="w-4 h-4" />
                <span>Issue Bill & Paytm QR (₹{cartTotal.toFixed(2)})</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Dynamic Paytm QR Code Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Brand Header */}
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-xs font-black tracking-wider text-[#0051D5]">PAYTM DYNAMIC UPI</span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-1">₹{cartTotal.toFixed(2)}</h3>
            <p className="text-xs text-slate-500 mb-5">Scan with any UPI app (Paytm, PhonePe, GPay)</p>

            {/* Simulated Animated QR SVG */}
            <div className="w-56 h-56 mx-auto bg-slate-50 border-2 border-slate-900/10 rounded-2xl p-4 shadow-inner flex items-center justify-center relative overflow-hidden group">
              <svg className="w-full h-full text-slate-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="6" y="6" width="1" height="1" fill="currentColor" />
                <rect x="17" y="6" width="1" height="1" fill="currentColor" />
                <rect x="6" y="17" width="1" height="1" fill="currentColor" />
                <path d="M14 14h3v3h-3zM17 17h3v3h-3zM14 20h3M20 14v3" />
              </svg>
              <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#00BAF2] to-transparent animate-pulse top-1/2 -translate-y-1/2" />
            </div>

            <p className="text-[11px] text-slate-400 mt-4 mb-5">
              Simulated 4G Soundbox Gateway · Automatic verification
            </p>

            {/* Simulate Customer Payment Completion */}
            <button
              onClick={() => {
                completeOrder(cartTotal);
                setShowQrModal(false);
              }}
              className="w-full py-3 px-4 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simulate Customer Payment Received</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
