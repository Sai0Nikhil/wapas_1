import React, { useState } from 'react';
import { Radio, Volume2, ShieldCheck, Wifi, Sparkles, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { playPaytmChime } from '../utils/sound';

export default function SoundboxLive() {
  const { soundEvents } = useStore();
  const [isPlaying, setIsPlaying] = useState(false);

  const handleTestChime = (amt = 150) => {
    setIsPlaying(true);
    playPaytmChime(amt);
    setTimeout(() => setIsPlaying(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Soundbox Device Simulation Banner */}
      <div className="bg-gradient-to-r from-[#071220] to-[#0B1C30] rounded-3xl p-6 sm:p-8 text-white border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Device Visual */}
        <div className="flex items-center gap-6">
          {/* Animated 3D-styled Soundbox */}
          <div className="relative w-28 h-36 bg-gradient-to-b from-[#0051D5] to-[#003896] rounded-2xl p-3 shadow-2xl border-2 border-white/20 flex flex-col justify-between items-center overflow-hidden">
            <div className="flex justify-between items-center w-full px-1">
              <span className="text-[9px] font-extrabold tracking-wider text-cyan-300">WAPAS</span>
              <Wifi className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            </div>

            {/* Speaker Grille */}
            <div className={`w-16 h-16 rounded-full bg-slate-900/60 border border-white/10 flex items-center justify-center transition-transform ${isPlaying ? 'scale-110 shadow-lg shadow-cyan-400/50' : ''}`}>
              <div className="w-10 h-10 rounded-full border-2 border-dashed border-cyan-400/60 flex items-center justify-center">
                <Volume2 className={`w-5 h-5 text-cyan-300 ${isPlaying ? 'animate-bounce' : ''}`} />
              </div>
            </div>

            <div className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">
              4G Telemetry
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs uppercase font-extrabold tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Live 4G Telemetry
              </span>
              <span className="text-xs text-slate-400">Lat: 85ms</span>
            </div>
            <h3 className="text-2xl font-black text-white">Mutual Trust Soundbox Engine</h3>
            <p className="text-xs text-slate-300 max-w-md mt-1 leading-relaxed">
              When a customer scans a QR at the counter, a loud audio broadcast prevents payment friction and ensures instant merchant verification.
            </p>
          </div>
        </div>

        {/* Test Audio Trigger */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => handleTestChime(250)}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold bg-[#00BAF2] hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20 transition active:scale-95"
          >
            <Volume2 className="w-4 h-4 fill-current" />
            <span>Test Soundbox Chime (₹250)</span>
          </button>
        </div>
      </div>

      {/* Verified Telemetry Broadcast Feed */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Recent Verified Soundbox Telemetry Events</h4>
            <p className="text-xs text-slate-500 mt-0.5">Realtime stream of verified payment chime broadcasts</p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
            {soundEvents.length} broadcasts logged
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {soundEvents.map((evt, idx) => (
            <div key={idx} className="p-4 sm:p-5 flex items-center justify-between hover:bg-slate-50 transition">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0051D5] flex items-center justify-center font-bold text-xs">
                  <Volume2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900">{evt.customer}</span>
                    <span className="text-xs font-mono text-slate-400">({evt.id})</span>
                    <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      <ShieldCheck className="w-3 h-3" />
                      <span>{evt.status}</span>
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {evt.mode} · <span className="text-slate-400">{evt.time}</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-base font-extrabold text-emerald-600">+₹{evt.amt.toFixed(2)}</div>
                <div className="text-[10px] text-slate-400">Audio Broadcasted</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
