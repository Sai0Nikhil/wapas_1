import React, { createContext, useContext, useState } from 'react';
import confetti from 'canvas-confetti';
import { playPaytmChime, speakHindi } from '../utils/sound';

const StoreContext = createContext();

export function StoreProvider({ children }) {
  // 1. Catalog State
  const [catalog, setCatalog] = useState([
    { id: "prod_atta_5k", name: "Aashirvaad Shudh Chakki Atta (5kg)", cat: "staples", price: 245, stock: 18, emoji: "🌾" },
    { id: "prod_oil_1l", name: "Fortune Sunflower Oil (1L Pouch)", cat: "oil", price: 165, stock: 32, emoji: "🌻" },
    { id: "prod_maggi", name: "Maggi 2-Minute Masala Noodles (Pack of 4)", cat: "snacks", price: 56, stock: 45, emoji: "🍜" },
    { id: "prod_dal_toor", name: "Tata Sampann Unpolished Toor Dal (1kg)", cat: "staples", price: 175, stock: 14, emoji: "🥣" },
    { id: "prod_dettol", name: "Dettol Original Liquid Handwash (200ml)", cat: "personal", price: 99, stock: 24, emoji: "🧼" },
    { id: "prod_sugar", name: "Madhur Pure & Hygienic Sugar (1kg)", cat: "staples", price: 52, stock: 38, emoji: "🍬" },
    { id: "prod_rice", name: "Daawat Rozana Super Basmati Rice (5kg)", cat: "staples", price: 390, stock: 12, emoji: "🍚" },
    { id: "prod_salt", name: "Tata Salt Vacuum Evaporated (1kg)", cat: "staples", price: 28, stock: 50, emoji: "🧂" }
  ]);

  // 2. Cart State
  const [cart, setCart] = useState([]);

  // 3. Khata Accounts & Aging
  const [accounts, setAccounts] = useState([
    {
      id: "acc_ramesh",
      name: "Ramesh Kumar",
      phone: "+91 98450 12345",
      balance: 450,
      avatar: "RK",
      history: [
        { type: "DEBIT", title: "Aashirvaad Atta 5kg + Sugar", amt: 297, time: "Yesterday, 6:40 PM" },
        { type: "CREDIT", title: "UPI Repayment (Soundbox Verified)", amt: 200, time: "24 Nov, 11:15 AM" },
        { type: "DEBIT", title: "Fortune Sunflower Oil (1L)", amt: 165, time: "22 Nov, 8:20 PM" }
      ]
    },
    {
      id: "acc_suresh",
      name: "Suresh Gowda",
      phone: "+91 98860 67890",
      balance: 1240,
      avatar: "SG",
      history: [
        { type: "DEBIT", title: "Rice 5kg + Toor Dal 1kg", amt: 565, time: "18 Nov, 7:10 PM" },
        { type: "DEBIT", title: "Month-start General Grocery", amt: 675, time: "02 Nov, 5:30 PM" }
      ]
    },
    {
      id: "acc_priya",
      name: "Priya Traders (Catering)",
      phone: "+91 94480 34567",
      balance: 3850,
      avatar: "PT",
      history: [
        { type: "DEBIT", title: "Bulk Atta (5 bags) + Oil (10L)", amt: 2875, time: "14 Oct, 4:00 PM" },
        { type: "DEBIT", title: "Sugar (15kg)", amt: 975, time: "05 Oct, 6:15 PM" }
      ]
    },
    {
      id: "acc_girish",
      name: "Girish Hegde",
      phone: "+91 97410 89012",
      balance: 680,
      avatar: "GH",
      history: [
        { type: "DEBIT", title: "Dettol Refill + Maggi Pack", amt: 155, time: "Today, 10:30 AM" },
        { type: "DEBIT", title: "Sunflower Oil + Rice", amt: 525, time: "25 Nov, 8:15 PM" }
      ]
    },
    {
      id: "acc_ananya",
      name: "Ananya Sharma",
      phone: "+91 99000 54321",
      balance: 920,
      avatar: "AS",
      history: [
        { type: "DEBIT", title: "Old pending Kirana ledger balance", amt: 920, time: "15 Aug, 7:45 PM" }
      ]
    }
  ]);

  // 4. Recovery Control Tower Cases
  const [cases, setCases] = useState([
    {
      id: "CS-8921",
      customer: "Suresh Gupta",
      phone: "+91 98450 12345",
      amt: 6500,
      bank: "State Bank of India",
      reason: "Bank Server Timeout (PSP 504)",
      status: "AWAITING_OWNER",
      statusLabel: "Needs Approval",
      time: "12 mins ago",
      proposal: "Send relationship-preserving WhatsApp payment link with 24hr graceful hold.",
      policyNotice: "Amount ₹6,500 exceeds ₹5,000 auto-limit threshold. Escalated to owner.",
      hindiReminder: "नमस्ते सुरेश जी, आपकी ₹6,500 की पेमेंट बैंक टाइमआउट के कारण रुकी है। कृपया इस लिंक से दोबारा प्रयास करें: https://wapas.in/pay/CS8921 - धन्यवाद, वापस किराना स्टोर।"
    },
    {
      id: "CS-8919",
      customer: "Rahul Sharma",
      phone: "+91 98860 98765",
      amt: 2340,
      bank: "HDFC Bank",
      reason: "Duplicate Webhook Drop & Reconciliation",
      status: "RESOLVED_AUTONOMOUS",
      statusLabel: "Auto-Recovered",
      time: "48 mins ago",
      proposal: "Payment reconciled via server-to-server Paytm status probe.",
      policyNotice: "Under ₹5,000 threshold · Auto-resolved by autonomous policy engine.",
      hindiReminder: "नमस्ते राहुल जी, आपकी ₹2,340 की पेमेंट सफलतापूर्वक सत्यापित हो चुकी है। धन्यवाद!"
    },
    {
      id: "CS-8914",
      customer: "Ananya Rao",
      phone: "+91 97410 45678",
      amt: 420,
      bank: "ICICI Bank",
      reason: "Uncollected Counter Credit (Overdue)",
      status: "REMINDER_SENT",
      statusLabel: "Reminder Active",
      time: "2 hours ago",
      proposal: "Polite Kannada/Hindi reminder dispatched with UPI intent QR.",
      policyNotice: "Gentle Kirana cadence policy applied.",
      hindiReminder: "नमस्ते अनन्या जी, आपकी ₹420 की बकाया राशि के लिए यह एक विनम्र अनुस्मारक है। धन्यवाद।"
    }
  ]);

  // 5. Soundbox 4G Live Event Stream
  const [soundEvents, setSoundEvents] = useState([
    { id: "TXN-90214", amt: 245, customer: "Vikram Reddy", mode: "Paytm UPI QR", time: "Just now", status: "Verified" },
    { id: "TXN-90211", amt: 520, customer: "Sunita Devi", mode: "Counter POS Scan", time: "14 mins ago", status: "Verified" },
    { id: "TXN-90208", amt: 120, customer: "Mohammed Arif", mode: "Paytm Dynamic UPI", time: "38 mins ago", status: "Verified" }
  ]);

  // 6. Sarkar Copilot Chat
  const [sarkarHistory, setSarkarHistory] = useState([
    {
      sender: "bot",
      text: "नमस्ते! मैं 'सरकार' (Sarkar), आपका डिजिटल किराना सहायक हूँ। आप मुझसे बोलकर या लिखकर अपनी दुकान का हिसाब, उधारी (Khata), या कम स्टॉक की जानकारी ले सकते हैं।",
      time: "10:00 AM"
    }
  ]);

  // 7. Active Navigation Tab ('landing' | 'billing' | 'recovery' | 'khata' | 'sarkar' | 'soundbox')
  const [activeTab, setActiveTab] = useState("landing");

  // 8. Toast Banner
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3800);
  };

  // Cart Operations
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const updateCartQty = (productId, delta) => {
    setCart(prev => {
      return prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const clearCart = () => setCart([]);

  // Commit Voice Khata Entry
  const recordKhataEntry = ({ customerName, debitAmount, creditAmount, note }) => {
    const net = debitAmount - creditAmount;

    setAccounts(prev => {
      const idx = prev.findIndex(a => a.name.toLowerCase() === customerName.toLowerCase());
      if (idx >= 0) {
        const acc = prev[idx];
        const newBal = Math.max(0, acc.balance + net);
        const newHistory = [
          {
            type: net >= 0 ? "DEBIT" : "CREDIT",
            title: note || (net >= 0 ? "Voice Bol-Khata Udhaar" : "Voice Repayment"),
            amt: Math.abs(net),
            time: "Just now (Voice)"
          },
          ...acc.history
        ];
        const updated = [...prev];
        updated[idx] = { ...acc, balance: newBal, history: newHistory };
        return updated;
      } else {
        // Create new account
        const newAcc = {
          id: `acc_${Date.now()}`,
          name: customerName,
          phone: "+91 98000 00000",
          balance: Math.max(0, net),
          avatar: customerName.split(" ").map(p => p[0]).join("").toUpperCase().slice(0, 2),
          history: [
            {
              type: net >= 0 ? "DEBIT" : "CREDIT",
              title: note || "Voice Bol-Khata Entry",
              amt: Math.abs(net),
              time: "Just now (Voice)"
            }
          ]
        };
        return [newAcc, ...prev];
      }
    });

    if (creditAmount > 0) {
      playPaytmChime(creditAmount);
    }

    confetti({ particleCount: 45, spread: 60, origin: { y: 0.8 } });
    showToast(`✓ Ledger updated for ${customerName}: Net ${net >= 0 ? '+' : '-'}₹${Math.abs(net)}`);
  };

  // Complete POS Order
  const completeOrder = (total) => {
    playPaytmChime(total);
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
    setSoundEvents(prev => [
      {
        id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
        amt: total,
        customer: "Counter Customer",
        mode: "Paytm Dynamic UPI QR",
        time: "Just now",
        status: "Verified"
      },
      ...prev
    ]);
    clearCart();
    showToast(`✓ Received ₹${total} via Paytm Soundbox!`);
  };

  // Approve Recovery Case
  const approveCase = (caseId) => {
    setCases(prev => prev.map(c => {
      if (c.id === caseId) {
        return {
          ...c,
          status: "RESOLVED_AUTONOMOUS",
          statusLabel: "Approved & Reconciled",
          proposal: "Owner manually approved recovery hold. Token signed."
        };
      }
      return c;
    }));
    playPaytmChime(50);
    showToast(`✓ Case ${caseId} approved by Owner token!`);
  };

  // Computed Totals
  const totalKhataDue = accounts.reduce((sum, a) => sum + a.balance, 0);

  return (
    <StoreContext.Provider value={{
      catalog,
      cart,
      addToCart,
      updateCartQty,
      clearCart,
      accounts,
      totalKhataDue,
      recordKhataEntry,
      cases,
      approveCase,
      soundEvents,
      completeOrder,
      sarkarHistory,
      setSarkarHistory,
      activeTab,
      setActiveTab,
      toast,
      showToast
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
