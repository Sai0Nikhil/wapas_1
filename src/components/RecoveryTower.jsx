import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, Clock, Send, MessageCircle, AlertTriangle, KeyRound, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function RecoveryTower() {
  const { cases, approveCase } = useStore();
  const [selectedCase, setSelectedCase] = useState(null);
  const [showReminderModal, setShowReminderModal] = useState(false);

  const pendingCount = cases.filter(c => c.status === "AWAITING_OWNER").length;
  const resolvedCount = cases.filter(c => c.status === "RESOLVED_AUTONOMOUS").length;
  const totalValue = cases.reduce((sum, c) => sum + c.amt, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">Under Active Recovery</div>
            <div className="text-2xl font-black text-slate-900 mt-1">₹{totalValue.toLocaleString('en-IN')}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">{cases.length} total customer cases</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">Awaiting Owner Token</div>
            <div className="text-2xl font-black text-amber-600 mt-1">{pendingCount} cases</div>
            <div className="text-[11px] text-amber-500 mt-0.5">Rule R-OWNER-LIMIT triggers</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">Autonomous Recovered</div>
            <div className="text-2xl font-black text-emerald-600 mt-1">{resolvedCount} cases</div>
            <div className="text-[11px] text-emerald-500 mt-0.5">100% fail-closed policy</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Cases List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Autonomous Recovery Incident Queue</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Failed UPI callbacks, webhook timeouts, and relationship-preserving payment links
            </p>
          </div>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-slate-100 text-slate-700">
            Realtime Policy Guard
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {cases.map(c => {
            const isAwaiting = c.status === "AWAITING_OWNER";
            const isResolved = c.status === "RESOLVED_AUTONOMOUS";

            return (
              <div key={c.id} className="p-6 hover:bg-slate-50/70 transition space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start sm:items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${
                      isAwaiting ? 'bg-amber-100 text-amber-800' : isResolved ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {c.id.split("-")[1]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-slate-900">{c.customer}</h4>
                        <span className="text-xs text-slate-400">({c.phone})</span>
                        <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                          isAwaiting
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : isResolved
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-blue-100 text-blue-800 border border-blue-300'
                        }`}>
                          {c.statusLabel}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {c.reason} · Bank: <span className="font-semibold text-slate-700">{c.bank}</span> · {c.time}
                      </div>
                    </div>
                  </div>

                  <div className="text-right sm:self-center">
                    <div className="text-lg font-extrabold text-slate-900">₹{c.amt.toLocaleString('en-IN')}</div>
                    <div className="text-[11px] text-slate-400">Transaction Value</div>
                  </div>
                </div>

                {/* Policy Notice Box */}
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 text-xs flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <div className="flex-1 text-slate-700 leading-relaxed">
                    <span className="font-bold text-slate-900">Autonomous Proposal: </span>
                    {c.proposal}
                    <div className="text-slate-500 text-[11px] mt-0.5">
                      <span className="font-semibold text-amber-700">Policy Guard: </span>
                      {c.policyNotice}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                  <button
                    onClick={() => {
                      setSelectedCase(c);
                      setShowReminderModal(true);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Preview WhatsApp Reminder</span>
                  </button>

                  {isAwaiting && (
                    <button
                      onClick={() => approveCase(c.id)}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#0051D5] hover:bg-blue-700 text-white shadow-sm transition"
                    >
                      <KeyRound className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Approve with Owner Token</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* WhatsApp Preview Modal */}
      {showReminderModal && selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl relative">
            <button
              onClick={() => setShowReminderModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">WhatsApp Reminder Preview</h4>
                <p className="text-[11px] text-slate-500">Relationship-preserving vernacular message</p>
              </div>
            </div>

            {/* Simulated WhatsApp Chat Bubble */}
            <div className="bg-[#EFEAE2] p-4 rounded-xl border border-slate-200/60 mb-5 relative">
              <div className="bg-white rounded-lg p-3 text-xs text-slate-800 shadow-xs max-w-[90%] leading-relaxed">
                {selectedCase.hindiReminder}
                <div className="text-[9px] text-slate-400 text-right mt-1.5">
                  10:14 AM · Sent via Wapas Gateway ✓✓
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowReminderModal(false)}
                className="flex-1 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowReminderModal(false);
                  if (selectedCase.status === "AWAITING_OWNER") {
                    approveCase(selectedCase.id);
                  }
                }}
                className="flex-1 py-2 rounded-xl text-xs font-bold bg-[#0051D5] hover:bg-blue-700 text-white flex items-center justify-center gap-1.5 transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Confirm & Send Link</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
