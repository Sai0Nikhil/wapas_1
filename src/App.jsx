import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import PosBilling from './components/PosBilling';
import RecoveryTower from './components/RecoveryTower';
import KhataLedger from './components/KhataLedger';
import SarkarCopilot from './components/SarkarCopilot';
import SoundboxLive from './components/SoundboxLive';
import LandingPage from './components/LandingPage';
import InbuiltExamplesTour from './components/InbuiltExamplesTour';
import { FileText, Video, Sparkles, CheckCircle, GitBranch } from 'lucide-react';

function AppContent() {
  const { activeTab, toast } = useStore();
  const [isTourOpen, setIsTourOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar onOpenTour={() => setIsTourOpen(true)} />

      {/* Evaluator Quick Action Callout Ribbon */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-[#0B1C30] text-white py-2.5 px-4 text-xs shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-300"></span>
            </span>
            <span className="font-bold text-cyan-200">Evaluator Note:</span>
            <span className="text-slate-200">
              New to Wapas? Try our 1-click guided interactive tour to test Bol-Khata, POS, Recovery & Copilot in 60s.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsTourOpen(true)}
              className="font-bold underline text-cyan-300 hover:text-white flex items-center gap-1 transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Launch 1-Click Tour</span>
            </button>
            <span className="text-white/40">|</span>
            <a
              href="/Wapas_Wispr_Voice_Khata_Pitch_Deck.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 hover:text-white flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Pitch Deck (PDF)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main View Area */}
      <main className="flex-1">
        {activeTab === "landing" && <LandingPage onOpenTour={() => setIsTourOpen(true)} />}
        {activeTab === "billing" && <PosBilling />}
        {activeTab === "recovery" && <RecoveryTower />}
        {activeTab === "khata" && <KhataLedger />}
        {activeTab === "sarkar" && <SarkarCopilot />}
        {activeTab === "soundbox" && <SoundboxLive />}
      </main>

      {/* Evaluator Guided Tour Modal */}
      <InbuiltExamplesTour
        isOpen={isTourOpen}
        onClose={() => setIsTourOpen(false)}
      />

      {/* Toast Notification Banner */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-700 animate-in slide-in-from-bottom-5 duration-200">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold">{toast.message}</span>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-lg bg-[#0051D5] text-white flex items-center justify-center font-bold text-xs">
              W
            </div>
            <div>
              <span className="font-bold text-slate-800">Wapas Merchant OS</span> · Wispr Flow × Scaler AI Hackathon (Build for India - Voice Track)
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/Wapas_Wispr_Voice_Khata_Pitch_Deck.pdf"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 flex items-center gap-1 transition"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Pitch Deck PDF (0.87 MB)</span>
            </a>
            <a
              href="/wapas_live_website_walkthrough.mp4"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 flex items-center gap-1 transition"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Demo Walkthrough (1080p)</span>
            </a>
            <a
              href="https://github.com/Sai0Nikhil/wapas_1"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900 flex items-center gap-1 transition"
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
