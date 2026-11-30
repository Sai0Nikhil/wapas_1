import React from 'react';
import { Home, ShoppingBag, ShieldAlert, BookOpen, Bot, Radio, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Navbar({ onOpenTour }) {
  const { activeTab, setActiveTab, cart, cases } = useStore();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const pendingCasesCount = cases.filter(c => c.status === "AWAITING_OWNER").length;

  const tabs = [
    { id: "landing", label: "Overview", icon: Home },
    { id: "billing", label: "POS Billing", icon: ShoppingBag, badge: cartCount > 0 ? cartCount : null },
    { id: "recovery", label: "Recovery Tower", icon: ShieldAlert, badge: pendingCasesCount > 0 ? pendingCasesCount : null, badgeColor: "bg-amber-500" },
    { id: "khata", label: "Bol-Khata Ledger", icon: BookOpen },
    { id: "sarkar", label: "Sarkar AI Copilot", icon: Bot },
    { id: "soundbox", label: "Soundbox Live", icon: Radio }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0B1C30] text-white border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand (clickable to home) */}
          <div
            onClick={() => setActiveTab("landing")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0051D5] to-[#00BAF2] flex items-center justify-center font-black text-white text-lg shadow-sm group-hover:scale-105 transition-transform">
              W
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-white text-base">WAPAS</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#00BAF2]/20 text-[#00BAF2] border border-[#00BAF2]/30">
                  Wispr Flow Track
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Autonomous Voice Bol-Khata & Kirana Merchant OS
              </p>
            </div>
          </div>

          {/* Center Tabs (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition relative ${
                    isActive
                      ? 'bg-white/10 text-white shadow-inner border border-white/10'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#00BAF2]' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className={`px-1.5 py-0.2 text-[10px] font-bold rounded-full ${tab.badgeColor || 'bg-[#00BAF2] text-[#0B1C30]'}`}>
                      {tab.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#00BAF2] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {/* 1-Click Evaluator Tour Pill */}
            <button
              onClick={onOpenTour}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 shadow-md shadow-orange-500/20 transition-transform active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span className="hidden sm:inline">Try Inbuilt Examples</span>
              <span className="sm:hidden">Examples</span>
            </button>

            {/* Live Status Pill */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Wapas Kirana · Synced</span>
            </div>
          </div>
        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="lg:hidden flex items-center justify-between py-2 border-t border-slate-800 overflow-x-auto gap-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition relative ${
                  isActive ? 'text-[#00BAF2] font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="relative">
                  <Icon className="w-4 h-4" />
                  {tab.badge && (
                    <span className="absolute -top-1 -right-2 px-1 text-[9px] font-bold rounded-full bg-[#00BAF2] text-[#0B1C30]">
                      {tab.badge}
                    </span>
                  )}
                </div>
                <span>{tab.label.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
