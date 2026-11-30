import React from 'react';
import { Mic, ShoppingBag, ShieldCheck, Bot, Sparkles, ArrowRight, Play, FileText, CheckCircle2, Radio, Zap } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function LandingPage({ onOpenTour }) {
  const { setActiveTab } = useStore();

  return (
    <div className="min-h-[85vh] flex flex-col justify-between">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-500/10 via-cyan-500/10 to-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold mb-6 shadow-xs animate-in fade-in duration-300">
            <Sparkles className="w-3.5 h-3.5 text-cyan-500 fill-current" />
            <span>Wispr Flow × Scaler AI Hackathon · Build for India (Voice Track)</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0B1C30] tracking-tight leading-[1.15] mb-6">
            Autonomous Voice Bol-Khata & <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#0051D5] via-[#00BAF2] to-indigo-600 bg-clip-text text-transparent">
              Kirana Merchant OS
            </span>
          </h1>

          {/* The Clean 1-Line App Pitch */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed mb-10">
            Replace paper slips with <strong>2-second hands-free vernacular voice dictation</strong>, recover failed UPI payments autonomously, and run your grocery store with zero touchscreen friction.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-14">
            <button
              onClick={() => setActiveTab("billing")}
              className="px-7 py-3.5 rounded-2xl bg-[#0B1C30] hover:bg-[#0051D5] text-white font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-blue-900/15 transition-all transform hover:-translate-y-0.5 active:scale-95"
            >
              <span>Launch Merchant OS Console</span>
              <ArrowRight className="w-4 h-4 text-cyan-300" />
            </button>

            <button
              onClick={onOpenTour}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-orange-500/20 transition-all transform hover:-translate-y-0.5 active:scale-95"
            >
              <Sparkles className="w-4 h-4 fill-current" />
              <span>✨ Try 1-Click Interactive Tour</span>
            </button>

            <a
              href="/Wapas_Wispr_Voice_Khata_Pitch_Deck.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xs transition"
            >
              <FileText className="w-4 h-4 text-blue-600" />
              <span>Pitch Deck (PDF)</span>
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm text-left">
            <div className="p-2 border-r border-slate-100 last:border-0">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Voice Latency</div>
              <div className="text-xl font-black text-[#0051D5] mt-0.5">2.1s</div>
              <div className="text-[10px] text-slate-500">Wispr Flow Ingestion</div>
            </div>

            <div className="p-2 border-r border-slate-100 last:border-0">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Dialects</div>
              <div className="text-xl font-black text-slate-900 mt-0.5">4 Languages</div>
              <div className="text-[10px] text-slate-500">Hindi, Telugu, Tamil, Eng</div>
            </div>

            <div className="p-2 border-r border-slate-100 last:border-0">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Security</div>
              <div className="text-xl font-black text-emerald-600 mt-0.5">100% Fail-Closed</div>
              <div className="text-[10px] text-slate-500">Rule R-OWNER-LIMIT</div>
            </div>

            <div className="p-2">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Telemetry</div>
              <div className="text-xl font-black text-[#00BAF2] mt-0.5">4G Soundbox</div>
              <div className="text-[10px] text-slate-500">Instant Audio Broadcast</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Interactive Pillars (Bento Grid) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-8">
          <h2 className="text-xs font-bold text-[#0051D5] uppercase tracking-widest mb-1">
            Autonomous Retail System
          </h2>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900">
            5 Integrated Modules Engineered for Kirana Realities
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Bol-Khata */}
          <div
            onClick={() => setActiveTab("khata")}
            className="group bg-white rounded-2xl p-5 border border-slate-200 hover:border-blue-400 shadow-xs hover:shadow-md transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0051D5] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <Mic className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 mb-1 group-hover:text-[#0051D5] transition">
                1. Voice Bol-Khata
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Speak credit entries hands-free while weighing lentils. Extracts customer, debit, credit & net balance with zero typing.
              </p>
            </div>
            <div className="pt-4 flex items-center text-xs font-bold text-blue-600">
              <span>Open Khata Ledger</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Counter POS */}
          <div
            onClick={() => setActiveTab("billing")}
            className="group bg-white rounded-2xl p-5 border border-slate-200 hover:border-emerald-400 shadow-xs hover:shadow-md transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 mb-1 group-hover:text-emerald-600 transition">
                2. Counter POS Billing
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Rapid barcode scanning, itemized cart drawer, and dynamic Paytm UPI QR code generation with sound chime.
              </p>
            </div>
            <div className="pt-4 flex items-center text-xs font-bold text-emerald-600">
              <span>Open POS Billing</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: Recovery Tower */}
          <div
            onClick={() => setActiveTab("recovery")}
            className="group bg-white rounded-2xl p-5 border border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-md transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 mb-1 group-hover:text-amber-600 transition">
                3. Recovery Control Tower
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Automated resolution of bank timeouts and uncollected credit with polite, relationship-preserving WhatsApp links.
              </p>
            </div>
            <div className="pt-4 flex items-center text-xs font-bold text-amber-600">
              <span>Open Recovery Tower</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 4: Sarkar AI Copilot */}
          <div
            onClick={() => setActiveTab("sarkar")}
            className="group bg-white rounded-2xl p-5 border border-slate-200 hover:border-purple-400 shadow-xs hover:shadow-md transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <Bot className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 mb-1 group-hover:text-purple-600 transition">
                4. Sarkar AI Copilot
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Conversational business copilot in Hindi, Telugu, Tamil, and English. Answers daily hisaab and manages inventory orders.
              </p>
            </div>
            <div className="pt-4 flex items-center text-xs font-bold text-purple-600">
              <span>Talk to Sarkar AI</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
