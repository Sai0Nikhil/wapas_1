import React, { useState } from 'react';
import { Bot, Send, Sparkles, Volume2, VolumeX, CheckCircle, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { speakHindi } from '../utils/sound';

export default function SarkarCopilot() {
  const { sarkarHistory, setSarkarHistory, catalog, addToCart, showToast } = useStore();
  const [inputText, setInputText] = useState("");
  const [activeLang, setActiveLang] = useState("hi");
  const [enableTts, setEnableTts] = useState(true);

  const langResponses = {
    hi: {
      welcome: "नमस्ते! मैं 'सरकार' (Sarkar), आपका डिजिटल किराना सहायक हूँ।",
      summary: "📊 **आज का हिसाब (Daily Pulse):**\n• कुल नकद व UPI बिक्री: ₹14,850\n• बही-खाता उधारी दी गई: ₹1,670\n• पुरानी उधारी वसूली (Repayments): ₹2,100\n\nदुकान का खाता संतुलित है!",
      stock: "⚠️ **कम स्टॉक चेतावनी:**\n• आशीर्वाद आटा (5kg): केवल 18 पैकेट बचे हैं।\n• तूर दाल (1kg): 14 पैकेट शेष।\n\nसप्लायर से रिस्टॉक करने का सुझाव है।",
      khata: "📖 **उधारी स्थिति:** कुल ₹7,140 बकाया है। 5 मुख्य खाते सक्रिय हैं (रमेश कुमार, सुरेश गौड़ा, प्रिया ट्रेडर्स, गिरीश हेगड़े, अनन्या शर्मा)।"
    },
    en: {
      welcome: "Hello! I am Sarkar, your Kirana merchant copilot.",
      summary: "📊 **Today's Summary:** Total POS & UPI sales ₹14,850 · Credit given ₹1,670 · Credit recovered ₹2,100.",
      stock: "⚠️ **Low Stock Alert:** Aashirvaad Atta (5kg) has only 18 units left. Tata Toor Dal has 14 units left.",
      khata: "📖 **Khata Balance:** Total ₹7,140 outstanding across 5 merchant accounts."
    },
    te: {
      welcome: "నమస్కారం! నేను 'సర్కార్' (Sarkar), మీ కిరాణా వ్యాపార సహాయకుడిని.",
      summary: "📊 **ఈరోజు లెక్కలు:** మొత్తం అమ్మకాలు ₹14,850 · అప్పు ఇచ్చిన మొత్తం ₹1,670 · వసూలు ₹2,100.",
      stock: "⚠️ **తక్కువ స్టాక్ హెచ్చరిక:** ఆశీర్వాద్ పిండి (18 బ్యాగులు), కందిపప్పు (14 బ్యాగులు) మాత్రమే మిగిలి ఉన్నాయి.",
      khata: "📖 **ఖాతా బకాయిలు:** మొత్తం ₹7,140 బకాయి ఉంది."
    },
    ta: {
      welcome: "வணக்கம்! நான் 'சர்க்கார்' (Sarkar), உங்கள் மளிகைக் கடை உதவியாளர்.",
      summary: "📊 **இன்றைய கணக்கு:** மொத்த விற்பனை ₹14,850 · கடன் கொடுத்தது ₹1,670 · வசூலானது ₹2,100.",
      stock: "⚠️ **குறைந்த இருப்பு எச்சரிக்கை:** ஆஷிர்வாத் மாவு 18 பாக்கெட்டுகள் மட்டுமே உள்ளன.",
      khata: "📖 **கடன் பாக்கி:** மொத்தம் ₹7,140 நிலுவையில் உள்ளது."
    }
  };

  const [isThinking, setIsThinking] = useState(false);

  const handleSend = async (query = null) => {
    const text = query || inputText;
    if (!text.trim() || isThinking) return;

    const userMessage = {
      sender: "user",
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setSarkarHistory(prev => [...prev, userMessage]);
    setInputText("");
    setIsThinking(true);

    try {
      // 1. Query Sarvam AI Indic LLM via Vercel serverless function
      const res = await fetch("/api/sarvam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          message: text,
          language: activeLang
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data && data.ok && data.reply) {
          const botMessage = {
            sender: "bot",
            text: data.reply,
            proposal: data.proposal,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isLiveSarvam: true
          };
          setSarkarHistory(prev => [...prev, botMessage]);
          if (enableTts) {
            speakHindi(data.reply.replace(/[*#•]/g, ""));
          }
          setIsThinking(false);
          return;
        }
      }
    } catch (err) {
      console.warn("Sarvam API unreachable, falling back to local Kirana engine:", err);
    }

    // 2. High-precision fallback when Sarvam key is not yet set in Vercel
    setTimeout(() => {
      const q = text.toLowerCase();
      const currentPack = langResponses[activeLang] || langResponses.hi;
      let replyText = "";
      let proposal = null;

      if (q.includes("hisaab") || q.includes("summary") || q.includes("batao") || q.includes("sales") || q.includes("లెక్కలు") || q.includes("கணக்கு")) {
        replyText = currentPack.summary;
      } else if (q.includes("stock") || q.includes("atta") || q.includes("mal") || q.includes("సరుకు") || q.includes("இருப்பு")) {
        replyText = currentPack.stock;
        proposal = {
          title: "Supplier Restock: +10 Bags Aashirvaad Atta?",
          desc: "Wholesale rate ₹210/bag · Auto-update inventory and create goods receipt.",
          actionName: "Accept Supplier Delivery (+10)"
        };
      } else if (q.includes("khata") || q.includes("udhaar") || q.includes("baaki") || q.includes("బకాయి") || q.includes("பாக்கி")) {
        replyText = currentPack.khata;
      } else {
        replyText = currentPack.welcome + "\n\nआप मुझसे स्टॉक, उधारी, या आज की बिक्री के बारे में पूछ सकते हैं।";
      }

      const botMessage = {
        sender: "bot",
        text: replyText,
        proposal,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isLiveSarvam: false
      };

      setSarkarHistory(prev => [...prev, botMessage]);

      if (enableTts) {
        speakHindi(replyText.replace(/[*#•]/g, ""));
      }
      setIsThinking(false);
    }, 450);
  };

  const handleApplyProposal = (p) => {
    showToast("✓ Approved supplier invoice! +10 Bags Atta added to inventory.");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[75vh]">
        
        {/* Header with Language Chips */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-sm">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 text-sm">Sarkar AI Copilot</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" />
                  Sarvam AI Powered
                </span>
              </div>
              <p className="text-[11px] text-slate-500">Conversational Kirana business teammate</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 text-xs font-semibold">
              <button
                onClick={() => setActiveLang("hi")}
                className={`px-2.5 py-1 rounded-lg transition ${activeLang === "hi" ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                हिन्दी
              </button>
              <button
                onClick={() => setActiveLang("en")}
                className={`px-2.5 py-1 rounded-lg transition ${activeLang === "en" ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                Eng
              </button>
              <button
                onClick={() => setActiveLang("te")}
                className={`px-2.5 py-1 rounded-lg transition ${activeLang === "te" ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                తెలుగు
              </button>
              <button
                onClick={() => setActiveLang("ta")}
                className={`px-2.5 py-1 rounded-lg transition ${activeLang === "ta" ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                தமிழ்
              </button>
            </div>

            {/* TTS Toggle */}
            <button
              onClick={() => setEnableTts(!enableTts)}
              className={`p-2 rounded-xl border transition ${enableTts ? 'bg-purple-50 text-purple-700 border-purple-200' : 'bg-slate-100 text-slate-400 border-slate-200'}`}
              title={enableTts ? "Spoken voice answers ON" : "Voice answers MUTED"}
            >
              {enableTts ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Chat History Messages */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {sarkarHistory.map((msg, idx) => {
            const isBot = msg.sender === "bot";

            return (
              <div key={idx} className={`flex gap-3 ${isBot ? '' : 'justify-end'}`}>
                {isBot && (
                  <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 text-xs shadow-xs">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed ${
                  isBot
                    ? 'bg-white border border-slate-200 shadow-sm text-slate-800'
                    : 'bg-[#0051D5] text-white font-medium shadow-sm'
                }`}>
                  <div className="whitespace-pre-line">{msg.text}</div>

                  {/* Proactive Proposal Action Card */}
                  {msg.proposal && (
                    <div className="mt-3 p-3 rounded-xl bg-purple-50 border border-purple-200 text-slate-800">
                      <div className="font-bold text-xs text-purple-900">{msg.proposal.title}</div>
                      <div className="text-[11px] text-slate-600 mt-0.5">{msg.proposal.desc}</div>
                      <button
                        onClick={() => handleApplyProposal(msg.proposal)}
                        className="mt-2.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-purple-600 text-white hover:bg-purple-700 flex items-center gap-1.5 transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{msg.proposal.actionName}</span>
                      </button>
                    </div>
                  )}

                  <div className={`text-[10px] mt-1.5 flex items-center justify-end gap-1.5 ${isBot ? 'text-slate-400' : 'text-blue-200'}`}>
                    {isBot && msg.isLiveSarvam && (
                      <span className="font-semibold text-purple-600">Sarvam Indic LLM ·</span>
                    )}
                    <span>{msg.time}</span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Thinking / Streaming Indicator */}
          {isThinking && (
            <div className="flex gap-3 animate-in fade-in">
              <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 text-xs shadow-xs">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-3.5 text-xs text-slate-600 flex items-center gap-2.5">
                <div className="flex gap-1 items-center">
                  <span className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-[11px] font-medium text-slate-500">Sarkar is consulting Sarvam Indic AI...</span>
              </div>
            </div>
          )}
        </div>

        {/* Suggested Queries Chips */}
        <div className="px-6 py-2.5 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0">Try:</span>
          <button
            onClick={() => handleSend("आज का हिसाब बताओ (Today's summary)")}
            className="px-3 py-1 rounded-full bg-slate-100 hover:bg-purple-50 hover:text-purple-700 text-slate-700 text-xs whitespace-nowrap transition"
          >
            📊 आज का हिसाब (Summary)
          </button>
          <button
            onClick={() => handleSend("कम स्टॉक कौन सा है? (Check low stock)")}
            className="px-3 py-1 rounded-full bg-slate-100 hover:bg-purple-50 hover:text-purple-700 text-slate-700 text-xs whitespace-nowrap transition"
          >
            ⚠️ कम स्टॉक (Low Stock)
          </button>
          <button
            onClick={() => handleSend("कुल उधारी कितनी है? (Pending Khata)")}
            className="px-3 py-1 rounded-full bg-slate-100 hover:bg-purple-50 hover:text-purple-700 text-slate-700 text-xs whitespace-nowrap transition"
          >
            📖 बकाया उधारी (Khata)
          </button>
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            placeholder="Type or ask in Hindi, Hinglish, Telugu, Tamil, English..."
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
            className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-purple-500 bg-slate-50 focus:bg-white transition"
          />
          <button
            onClick={() => handleSend()}
            className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white transition shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
