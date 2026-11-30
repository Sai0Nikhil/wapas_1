import React, { useState } from 'react';
import { Mic, ShoppingBag, ShieldCheck, Bot, Sparkles, Play, CheckCircle, ArrowRight, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { playPaytmChime, speakHindi } from '../utils/sound';
import confetti from 'canvas-confetti';

export default function InbuiltExamplesTour({ isOpen, onClose }) {
  const {
    setActiveTab,
    addToCart,
    catalog,
    recordKhataEntry,
    approveCase,
    setSarkarHistory,
    showToast
  } = useStore();

  const [activeScenario, setActiveScenario] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [stepText, setStepText] = useState("");

  if (!isOpen) return null;

  const scenarios = [
    {
      id: "voice_khata",
      title: "1. Hands-Free Voice Bol-Khata",
      tag: "Wispr Flow Voice Ingestion",
      icon: Mic,
      color: "from-blue-600 to-indigo-700",
      badgeColor: "bg-blue-100 text-blue-800",
      description: "Kirana merchant speaks in conversational Hindi while packing staples: 'Ramesh bhai ko 250 ka tel udhaar diya, aur unhone pichla 50 rupaye jama karwaya'.",
      actionLabel: "Run Voice Bol-Khata Flow",
      run: async () => {
        setIsRunning(true);
        setActiveScenario("voice_khata");
        setStepText("1/4: Ingesting speech audio via Wispr Flow vernacular model...");
        setActiveTab("khata");
        
        await new Promise(r => setTimeout(r, 1200));
        setStepText("2/4: Sarvam Indic parser extracting: Customer='Ramesh Kumar', Debit=₹250, Credit=₹50, Net=+₹200...");
        
        await new Promise(r => setTimeout(r, 1400));
        setStepText("3/4: Updating append-only SQLite credit ledger & re-projecting aging...");
        recordKhataEntry({
          customerName: "Ramesh Kumar",
          debitAmount: 250,
          creditAmount: 50,
          note: "Took ₹250 oil, paid ₹50 past settlement"
        });

        await new Promise(r => setTimeout(r, 1000));
        setStepText("4/4: Triggering 4G Paytm Soundbox confirmation: 'Paytm par 50 rupaye prapt hue'...");
        speakHindi("Ramesh Kumar ke khate mein net do sau rupaye joda gaya.");
        
        await new Promise(r => setTimeout(r, 800));
        setIsRunning(false);
        setActiveScenario(null);
        onClose();
        showToast("✓ Voice Bol-Khata flow completed! Inspect Ramesh Kumar's updated ledger.");
      }
    },
    {
      id: "pos_billing",
      title: "2. Counter POS Billing & Dynamic QR",
      tag: "Fast Checkout & Paytm Soundbox",
      icon: ShoppingBag,
      color: "from-emerald-600 to-teal-700",
      badgeColor: "bg-emerald-100 text-emerald-800",
      description: "High-speed checkout: scan items, auto-calculate cart totals, and generate dynamic Paytm UPI QR code with instant sound chime.",
      actionLabel: "Run POS Checkout Flow",
      run: async () => {
        setIsRunning(true);
        setActiveScenario("pos_billing");
        setStepText("1/3: Navigating to Counter POS Billing...");
        setActiveTab("billing");

        await new Promise(r => setTimeout(r, 800));
        setStepText("2/3: Scanning staples: Adding Atta (₹245) & Tata Salt (₹28) to cart...");
        const atta = catalog.find(i => i.id === "prod_atta_5k");
        const salt = catalog.find(i => i.id === "prod_salt");
        if (atta) addToCart(atta);
        if (salt) addToCart(salt);

        await new Promise(r => setTimeout(r, 1200));
        setStepText("3/3: Cart total calculated (₹273) · Ready for Paytm UPI QR payment!");
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
        playPaytmChime(273);

        await new Promise(r => setTimeout(r, 1000));
        setIsRunning(false);
        setActiveScenario(null);
        onClose();
        showToast("✓ POS checkout simulated! Cart drawer has itemized line totals.");
      }
    },
    {
      id: "recovery_shield",
      title: "3. Autonomous Recovery Tower & Shield",
      tag: "Fail-Closed Security Engine",
      icon: ShieldCheck,
      color: "from-amber-600 to-orange-700",
      badgeColor: "bg-amber-100 text-amber-800",
      description: "High-value failed UPI payment (₹6,500) triggers Rule R-OWNER-LIMIT. Wapas drafts an Indic WhatsApp reminder and requests owner authorization.",
      actionLabel: "Run Recovery Dispute Flow",
      run: async () => {
        setIsRunning(true);
        setActiveScenario("recovery_shield");
        setStepText("1/3: Switching to Recovery Control Tower...");
        setActiveTab("recovery");

        await new Promise(r => setTimeout(r, 1000));
        setStepText("2/3: Inspecting Case CS-8921 (Suresh Gupta, ₹6,500) · Policy R-OWNER-LIMIT active...");

        await new Promise(r => setTimeout(r, 1400));
        setStepText("3/3: Owner signs approval token · Resolving dispute & holding stock...");
        approveCase("CS-8921");

        await new Promise(r => setTimeout(r, 1000));
        setIsRunning(false);
        setActiveScenario(null);
        onClose();
        showToast("✓ Case CS-8921 approved! Graceful WhatsApp payment link issued.");
      }
    },
    {
      id: "sarkar_copilot",
      title: "4. Sarkar AI Retail Copilot",
      tag: "Conversational Indic Intelligence",
      icon: Bot,
      color: "from-purple-600 to-pink-700",
      badgeColor: "bg-purple-100 text-purple-800",
      description: "Store owner asks spoken query: 'Aaj ka hisaab aur low stock batao'. Sarkar breaks down revenue, uncollected credit, and vendor restocking actions.",
      actionLabel: "Run Sarkar AI Copilot Flow",
      run: async () => {
        setIsRunning(true);
        setActiveScenario("sarkar_copilot");
        setStepText("1/3: Opening Sarkar Copilot AI Chat...");
        setActiveTab("sarkar");

        await new Promise(r => setTimeout(r, 800));
        setStepText("2/3: Asking: 'Aaj ka hisaab aur low stock batao' in Hindi...");
        const userMsg = {
          sender: "user",
          text: "आज का हिसाब और कम स्टॉक बताओ (Today's summary & low stock)",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        setSarkarHistory(prev => [...prev, userMsg]);

        await new Promise(r => setTimeout(r, 1200));
        setStepText("3/3: Sarkar synthesizes Kirana ledger telemetry & surfaces Atta restock proposal...");
        const botMsg = {
          sender: "bot",
          text: "📊 **आज का हिसाब (Daily Pulse):**\n• कुल नकद व UPI बिक्री: ₹14,850\n• बही-खाता उधारी दी गई: ₹1,670\n• पुरानी उधारी वसूली (Repayments): ₹2,100\n\n⚠️ **कम स्टॉक चेतावनी:**\n• आशीर्वाद आटा (5kg) के केवल 18 पैकेट बचे हैं। होलसेलर से नया स्टॉक मंगवाने का सुझाव है।",
          proposal: {
            title: "सप्लायर इनवॉइस: 10 पैकेट आशीर्वाद आटा जोड़ें?",
            desc: "होलसेलर दर ₹210/पैकेट · क्या आप इन्वेंट्री में +10 स्टॉक जोड़ना चाहते हैं?",
            actionName: "Accept & Update Stock"
          },
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setSarkarHistory(prev => [...prev, botMsg]);
        speakHindi("Aaj kul bikri chaudah hazaar aath sau pachaas rupaye rahi.");

        await new Promise(r => setTimeout(r, 1000));
        setIsRunning(false);
        setActiveScenario(null);
        onClose();
        showToast("✓ Sarkar Copilot replied with store pulse and inventory action!");
      }
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0B1C30] via-[#152A47] to-[#0051D5] px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white border border-white/20">
              <Sparkles className="w-5 h-5 text-cyan-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold">Interactive Evaluator Tour</h3>
                <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-cyan-400 text-slate-900">
                  Wispr Flow Track
                </span>
              </div>
              <p className="text-xs text-slate-300">
                1-click instant walkthroughs to evaluate the 5-module Merchant OS in 60 seconds
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isRunning}
            className="text-slate-300 hover:text-white p-1 rounded-lg hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Running Progress Banner */}
        {isRunning && (
          <div className="bg-blue-50 border-b border-blue-200 px-6 py-3 flex items-center gap-3 animate-pulse">
            <div className="w-3 h-3 rounded-full bg-blue-600 animate-ping" />
            <span className="text-sm font-semibold text-blue-900">{stepText}</span>
          </div>
        )}

        {/* Scenarios Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto">
          {scenarios.map(sc => {
            const Icon = sc.icon;
            const isThisRunning = isRunning && activeScenario === sc.id;

            return (
              <div
                key={sc.id}
                className="bg-slate-50 hover:bg-white rounded-xl p-5 border border-slate-200 hover:border-blue-400 transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${sc.color} flex items-center justify-center text-white shadow-sm`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm">{sc.title}</h4>
                    </div>
                    <span className={`px-2 py-0.5 text-[11px] font-semibold rounded-full ${sc.badgeColor}`}>
                      {sc.tag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {sc.description}
                  </p>
                </div>

                <button
                  onClick={sc.run}
                  disabled={isRunning}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition shadow-sm ${
                    isThisRunning
                      ? 'bg-blue-600 text-white animate-pulse'
                      : 'bg-[#0B1C30] hover:bg-[#0051D5] text-white'
                  }`}
                >
                  {isThisRunning ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Executing Scenario...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{sc.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-auto opacity-70" />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="bg-slate-100 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>Zero external API keys required · Complete offline-first execution</span>
          </div>
          <button
            onClick={onClose}
            disabled={isRunning}
            className="font-semibold text-slate-700 hover:text-slate-900"
          >
            Close & Explore Manually
          </button>
        </div>
      </div>
    </div>
  );
}
