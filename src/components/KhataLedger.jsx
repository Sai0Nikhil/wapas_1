import React, { useState } from 'react';
import { Mic, BookOpen, Clock, Plus, Phone, Calendar, ArrowUpRight, ArrowDownLeft, X, Sparkles, Check, Volume2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { parseSpokenKhata } from '../utils/voiceParser';
import { speakHindi } from '../utils/sound';

export default function KhataLedger() {
  const { accounts, totalKhataDue, recordKhataEntry, showToast } = useStore();
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [parsedResult, setParsedResult] = useState(null);
  const [isParsing, setIsParsing] = useState(false);

  // Sample quick phrases for 1-click evaluation without microphone
  const samplePhrases = [
    "Ramesh bhai ko 250 ka tel udhaar diya, aur unhone pichla 50 rupaye jama karwaya",
    "Suresh Gowda ne 500 rupaye pichla udhaar jama kiya",
    "Girish Hegde ko 300 ka rashan udhaar likho"
  ];

  // Aging Buckets Calculations
  const aging = {
    zeroToThirty: 450 + 680,
    thirtyOneToSixty: 1240,
    sixtyOneToNinety: 3850,
    ninetyPlus: 920
  };

  const handleStartVoice = () => {
    setParsedResult(null);
    setTranscript("");
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      setTranscript(samplePhrases[0]);
      triggerParse(samplePhrases[0]);
      return;
    }

    try {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "hi-IN";

      rec.onstart = () => setIsListening(true);
      rec.onresult = (e) => {
        const text = e.results[0][0].transcript;
        setTranscript(text);
        triggerParse(text);
      };
      rec.onerror = () => {
        setIsListening(false);
        // Fallback to sample phrase
        setTranscript(samplePhrases[0]);
        triggerParse(samplePhrases[0]);
      };
      rec.onend = () => setIsListening(false);
      rec.start();
    } catch (_) {
      setIsListening(false);
      setTranscript(samplePhrases[0]);
      triggerParse(samplePhrases[0]);
    }
  };

  const triggerParse = async (text) => {
    setIsParsing(true);
    const res = await parseSpokenKhata(text, accounts);
    setParsedResult(res);
    setIsParsing(false);
  };

  const handleCommitVoice = () => {
    if (!parsedResult) return;
    recordKhataEntry({
      customerName: parsedResult.customer_name,
      debitAmount: parsedResult.debit_amount,
      creditAmount: parsedResult.credit_amount,
      note: parsedResult.note
    });

    const speakMsg = `${parsedResult.customer_name} ke khate mein net ${Math.abs(parsedResult.net_amount)} rupaye ${parsedResult.net_amount >= 0 ? 'joda gaya' : 'jama hua'}.`;
    speakHindi(speakMsg);

    setShowVoiceModal(false);
    setParsedResult(null);
    setTranscript("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Banner: Total Ledger & Voice Button */}
      <div className="bg-gradient-to-r from-[#0B1C30] via-[#152A47] to-[#0051D5] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-[#00BAF2]/20 text-[#00BAF2] border border-[#00BAF2]/30">
              Voice Bol-Khata
            </span>
            <span className="text-xs text-slate-300">Wispr Flow & Sarvam-105B</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black">
            Total Outstanding: ₹{totalKhataDue.toLocaleString('en-IN')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Hands-free vernacular ledger recording. Speak customer credit and repayments at the counter with 0 typing.
          </p>
        </div>

        <button
          onClick={() => {
            setShowVoiceModal(true);
            setParsedResult(null);
            setTranscript("");
          }}
          className="relative z-10 flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-orange-500/30 transition-transform active:scale-95"
        >
          <Mic className="w-5 h-5 fill-current animate-pulse" />
          <span>🎙️ Bol-Khata (Voice Entry)</span>
        </button>

        {/* Decorative background circle */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Credit Aging Breakdown Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">0–30 Days (Active)</div>
          <div className="text-xl font-extrabold text-slate-900 mt-1">₹{aging.zeroToThirty.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Fresh Kirana credit</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">31–60 Days</div>
          <div className="text-xl font-extrabold text-slate-900 mt-1">₹{aging.thirtyOneToSixty.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Gentle WhatsApp due</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">61–90 Days</div>
          <div className="text-xl font-extrabold text-slate-900 mt-1">₹{aging.sixtyOneToNinety.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Follow-up cadence</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div className="text-[11px] font-bold text-rose-600 uppercase tracking-wider">90+ Days (Overdue)</div>
          <div className="text-xl font-extrabold text-slate-900 mt-1">₹{aging.ninetyPlus.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Recovery Tower review</div>
        </div>
      </div>

      {/* Accounts List & Ledger Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Customer Accounts (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Kirana Customer Khata Accounts</h3>
              <p className="text-[11px] text-slate-500">Tap an account to inspect past Udhaar & Jama history</p>
            </div>
            <span className="text-xs font-semibold text-slate-500">{accounts.length} active</span>
          </div>

          <div className="divide-y divide-slate-100">
            {accounts.map(acc => (
              <div
                key={acc.id}
                onClick={() => setSelectedAccount(acc)}
                className={`p-4 flex items-center justify-between hover:bg-slate-50 transition cursor-pointer ${
                  selectedAccount?.id === acc.id ? 'bg-blue-50/60 border-l-4 border-[#0051D5]' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
                    {acc.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{acc.name}</h4>
                    <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3" />
                      <span>{acc.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm font-extrabold text-[#0B1C30]">₹{acc.balance.toLocaleString('en-IN')}</div>
                  <div className="text-[10px] font-semibold text-amber-600">Pending Due</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Customer History (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm sticky top-24">
          {selectedAccount ? (
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{selectedAccount.name}</h4>
                  <p className="text-xs text-slate-500">{selectedAccount.phone}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400">Total Balance</div>
                  <div className="text-base font-black text-[#0051D5]">₹{selectedAccount.balance.toLocaleString('en-IN')}</div>
                </div>
              </div>

              <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Ledger Transaction History</h5>
              
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {selectedAccount.history.map((tx, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                        tx.type === "DEBIT" ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        {tx.type === "DEBIT" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800 line-clamp-1">{tx.title}</div>
                        <div className="text-[10px] text-slate-400">{tx.time}</div>
                      </div>
                    </div>

                    <div className={`font-mono font-bold text-xs ${
                      tx.type === "DEBIT" ? 'text-amber-700' : 'text-emerald-600'
                    }`}>
                      {tx.type === "DEBIT" ? `+₹${tx.amt}` : `-₹${tx.amt}`}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-16 text-center text-slate-400">
              <BookOpen className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p className="text-xs font-medium">Select an account to view transaction history</p>
            </div>
          )}
        </div>
      </div>

      {/* Voice Bol-Khata Dictation Modal */}
      {showVoiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setShowVoiceModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center">
                <Mic className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900">Bol-Khata (Voice Input)</h3>
                <p className="text-xs text-slate-500">Powered by Wispr Flow Vernacular Ingestion & Sarvam</p>
              </div>
            </div>

            {/* Microphone Listening State */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-center mb-4">
              {isListening ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-1.5 h-8">
                    <span className="w-1.5 bg-blue-600 rounded-full wave-bar-1" />
                    <span className="w-1.5 bg-blue-600 rounded-full wave-bar-2" />
                    <span className="w-1.5 bg-blue-600 rounded-full wave-bar-3" />
                    <span className="w-1.5 bg-blue-600 rounded-full wave-bar-4" />
                    <span className="w-1.5 bg-blue-600 rounded-full wave-bar-5" />
                  </div>
                  <div className="text-xs font-bold text-blue-700 animate-pulse">
                    Listening at counter... Speak clearly in Hindi, Hinglish, or English
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleStartVoice}
                  className="py-2.5 px-5 rounded-xl text-xs font-bold bg-[#0051D5] text-white hover:bg-blue-700 flex items-center justify-center gap-2 mx-auto shadow-sm"
                >
                  <Mic className="w-4 h-4" />
                  <span>Tap to Speak Microphone</span>
                </button>
              )}

              {transcript && (
                <div className="mt-3 p-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 text-left font-medium">
                  "{transcript}"
                </div>
              )}
            </div>

            {/* 1-Click Evaluation Presets */}
            <div className="mb-4">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Instant Evaluation Presets (Click to Test):</span>
              </div>
              <div className="space-y-1.5">
                {samplePhrases.map((phrase, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setTranscript(phrase);
                      triggerParse(phrase);
                    }}
                    className="w-full text-left p-2 rounded-xl text-xs bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border border-transparent hover:border-blue-200 transition line-clamp-1"
                  >
                    "{phrase}"
                  </button>
                ))}
              </div>
            </div>

            {/* Extracted Semantic Values Preview */}
            {isParsing ? (
              <div className="py-4 text-center text-xs text-blue-600 font-semibold animate-pulse">
                Parsing Indic semantics & calculating net balance...
              </div>
            ) : parsedResult ? (
              <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200 mb-5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600">Customer Detected:</span>
                  <span className="font-extrabold text-slate-900">{parsedResult.customer_name}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-emerald-200/60 text-xs">
                  <div>
                    <div className="text-[10px] text-slate-500">Udhaar (Debit)</div>
                    <div className="font-bold text-amber-700">₹{parsedResult.debit_amount}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500">Jama (Credit)</div>
                    <div className="font-bold text-emerald-700">₹{parsedResult.credit_amount}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500">Net Ledger</div>
                    <div className="font-extrabold text-slate-900">
                      {parsedResult.net_amount >= 0 ? `+₹${parsedResult.net_amount}` : `-₹${Math.abs(parsedResult.net_amount)}`}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Confirm & Commit Button */}
            {parsedResult && (
              <button
                onClick={handleCommitVoice}
                className="w-full py-3 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition"
              >
                <Check className="w-4 h-4" />
                <span>Confirm & Commit to Ledger</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
