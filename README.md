# Wapas: Voice Bol-Khata & Autonomous Merchant OS

[![Wispr Flow Track](https://img.shields.io/badge/Wispr%20Flow-Build%20for%20India%20Voice%20Track-00BAF2?style=for-the-badge)](https://hackos.scaler.com/wispr/dashboard.html)
[![Vercel Deployment](https://img.shields.io/badge/Vercel-Production%20Live-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://wapas-merchant-portal.vercel.app)
[![Standalone Frontend](https://img.shields.io/badge/Architecture-Zero%20Dependency%20Static%20OS-16A34A?style=for-the-badge)](#zero-configuration-vercel-hosting)
[![Video Walkthrough](https://img.shields.io/badge/Walkthrough-1080p%20Full%20HD-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](wapas_live_website_walkthrough.mp4)

> **Wispr Flow × Scaler AI Hackathon · Build for India (Voice Track)**  
> **Team:** Rushmanth Nalluri · Sai Nikhil Vukka (KL University)  
> **Pitch Deck PDF:** [`Wapas_Wispr_Voice_Khata_Pitch_Deck.pdf`](Wapas_Wispr_Voice_Khata_Pitch_Deck.pdf) *(0.87 MB vector PDF, 10 text-dense slides following evaluator guidelines)*  
> **Live Demo Video (<= 3 min):** [`wapas_live_website_walkthrough.mp4`](wapas_live_website_walkthrough.mp4) *(2m 14s Full HD 1080p live browser walkthrough, playable directly on GitHub)*  
> **Video Transcripts:** Plaintext [`demo_transcript.txt`](demo_transcript.txt) · Subtitles [`demo_transcript.srt`](demo_transcript.srt)  
> **Live Production Web Portal:** [https://wapas-merchant-portal.vercel.app](https://wapas-merchant-portal.vercel.app)  

---

## ⚡ Zero-Configuration Vercel Hosting

This repository (`wapas_1`) is an **independent, zero-dependency frontend bundle** engineered specifically for effortless static hosting on **Vercel**:

- **Instant 1-Click Import:** Simply link this GitHub repository (`Sai0Nikhil/wapas_1`) in the Vercel dashboard. No build command or install command is required.
- **Root-Level Static Assets:** `index.html` sits directly at the root alongside `app.css`, `app.js`, and `payment-chime.wav`.
- **Zero Login Friction:** Boots straight into the 5-module merchant workspace with preloaded mock Kirana store data.
- **Fail-Safe Offline-First State:** The entire business logic (itemized cart drawer, credit ledger calculations, Sarkar AI copilot multi-lingual responses, and voice transcription simulation) runs completely client-side in the browser, even if no backend server is connected.
- **Seamless Cloud Proxying:** Preconfigured `vercel.json` automatically proxies `/api/*` and `/khata/*` to the live cloud backend (`https://wapas-backend.onrender.com`) when available, and gracefully falls back to deterministic client-side evaluation when offline.

---

## 🎙️ The Voice-First Innovation: Bol-Khata

At a busy Kirana counter, a merchant's hands are constantly occupied measuring staples, weighing produce, and packing groceries. Typing credit entries on a touchscreen halts checkout flow.

**Wapas Bol-Khata** enables hands-free ledger recording via a 2-second voice flow:

```
[Merchant Speaks at Counter]
"Ramesh bhai ko 250 ka tel udhaar diya, aur unhone pichla 50 rupaye jama karwaya"
                           │
                           ▼
             [Wispr Flow Voice Ingestion]
        (Ultra-low latency vernacular speech capture)
                           │
                           ▼
          [Sarvam Indic Semantic Parsing]
   (Extracts: Customer: Ramesh, Debit: ₹250, Credit: ₹50, Net: +₹200)
                           │
                           ▼
             [Append-Only Ledger Sync]
        (Balances updated, credit aging re-projected)
                           │
                           ▼
          [Loud Paytm Soundbox / Audio Confirmation]
 "Ramesh Kumar ke khate mein net ₹200 joda gaya. Ab kul baaki ₹650 hai."
```

### Try Sample Voice Dictations in the Portal:
In the web portal under the **Khata** tab, click **`🎙️ Bol-Khata (Voice)`**:
1. *"Ramesh bhai ko 250 ka tel udhaar diya, aur unhone pichla 50 rupaye jama karwaya"*
2. *"Suresh Gowda ne 500 rupaye pichla udhaar jama kiya"*
3. *"Girish Hegde ko 300 ka rashan udhaar likho"*

*(You can speak through your microphone via the Web Speech API or click the instant sample phrase buttons for 1-click evaluation without a microphone).*

---

## 📱 5-Module Merchant Operating System

| Module | What It Does | Key Technology |
|---|---|---|
| **1. Counter POS Billing** | Rapid item checkout with instant product catalog, live camera barcode scanning, and dynamic Paytm QR code generation. | HTML5 Canvas QR, Web Audio Chime, Dynamic SVG |
| **2. Recovery Control Tower** | Autonomous revenue recovery engine tracking failed UPI payments and uncollected credit with relationship-preserving Indic reminders. | Multi-dialect drafting, Fail-Closed Policy Engine |
| **3. Bol-Khata Ledger** | Append-only credit ledger tracking customer debt, transaction history, and 0-30/31-60/61-90/90+ day credit aging buckets. | Wispr Flow Voice ASR, Sarvam Indic Parsing, SQLite |
| **4. Sarkar AI Copilot** | Conversational business manager answering queries in Hindi, Telugu, Tamil, and English (*"Aaj ka hisaab batao"*). | Sarvam Indic model, SpeechSynthesis, Real store queries |
| **5. Soundbox Live** | Live 4G telemetry simulation broadcasting verified payment audio alerts for mutual merchant-customer trust. | Web Audio API, Paytm Soundbox Chime Engine |

---

## 🎥 Demo Video & Pitch Deck Deliverables

- **Git-Playable Walkthrough Video:** [`wapas_live_website_walkthrough.mp4`](wapas_live_website_walkthrough.mp4) (2m 14s, 1080p Full HD with Indian English voiceover)
- **Official Pitch Deck:** [`Wapas_Wispr_Voice_Khata_Pitch_Deck.pdf`](Wapas_Wispr_Voice_Khata_Pitch_Deck.pdf) (0.87 MB vector PDF, 10 text-dense slides following evaluator rules)
- **Narration Transcript:** [`demo_transcript.txt`](demo_transcript.txt) (Plaintext)
- **Subtitle Captions:** [`demo_transcript.srt`](demo_transcript.srt) (Synced SubRip format)

---

## 📂 Repository File Structure

```
wapas_1/
├── index.html                             # Main 5-module merchant portal (Billing, Recovery, Khata, Sarkar, Soundbox)
├── app.css                                # Kirana design system tokens & responsive layouts
├── app.js                                 # Complete client state, voice parsing, cart math & audio chimes
├── commerce_shop.html                     # Customer-facing storefront
├── login.html                             # Store authentication interface
├── login.js                               # Authentication state management
├── payment-chime.wav                      # Authentic Paytm Soundbox audio notification
├── vercel.json                            # Vercel deployment configuration & API proxying
├── Wapas_Wispr_Voice_Khata_Pitch_Deck.pdf # Official 10-slide Hackathon Pitch Deck
├── wapas_live_website_walkthrough.mp4     # 1080p Live Walkthrough Video (2m 14s)
├── demo_transcript.txt                    # Plaintext video narration transcript
├── demo_transcript.srt                    # Synced SubRip subtitle file
└── README.md                              # Project documentation & evaluator guide
```

---

## 👥 Team & Submission Info

- **Hackathon:** Wispr Flow × Scaler AI Hackathon · Build for India (Voice Track)
- **Team Lead:** Rushmanth Nalluri
- **Team Member:** Sai Nikhil Vukka
- **Institution:** KL University, India
- **Live Portal:** [https://wapas-merchant-portal.vercel.app](https://wapas-merchant-portal.vercel.app)
- **GitHub Repository:** [https://github.com/Sai0Nikhil/wapas_1](https://github.com/Sai0Nikhil/wapas_1)
