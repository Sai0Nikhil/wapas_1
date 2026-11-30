# Wapas: Voice Bol-Khata & Autonomous Merchant OS

[![Framework](https://img.shields.io/badge/Framework-Vite%20%2B%20React%2019-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Styling](https://img.shields.io/badge/Styling-Tailwind%20CSS%20v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Wispr Flow Track](https://img.shields.io/badge/Wispr%20Flow-Build%20for%20India%20Voice%20Track-00BAF2?style=for-the-badge)](https://hackos.scaler.com/wispr/dashboard.html)
[![Vercel Deployment](https://img.shields.io/badge/Vercel-Production%20Live-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://wapas-merchant-portal.vercel.app)
[![Walkthrough Video](https://img.shields.io/badge/Walkthrough-1080p%20Full%20HD-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](wapas_live_website_walkthrough.mp4)

> **Wispr Flow × Scaler AI Hackathon · Build for India (Voice Track)**  
> **Team:** Rushmanth Nalluri · Sai Nikhil Vukka (KL University)  
> **Pitch Deck PDF:** [`Wapas_Wispr_Voice_Khata_Pitch_Deck.pdf`](Wapas_Wispr_Voice_Khata_Pitch_Deck.pdf) *(0.87 MB vector PDF, 10 text-dense slides following evaluator guidelines)*  
> **Live Demo Video (<= 3 min):** [`wapas_live_website_walkthrough.mp4`](wapas_live_website_walkthrough.mp4) *(2m 14s Full HD 1080p live browser walkthrough, playable directly on GitHub)*  
> **Video Transcripts:** Plaintext [`demo_transcript.txt`](demo_transcript.txt) · Subtitles [`demo_transcript.srt`](demo_transcript.srt)  
> **Live Production Web Portal:** [https://wapas-merchant-portal.vercel.app](https://wapas-merchant-portal.vercel.app)  

---

## ✨ Inbuilt Interactive Evaluator Tour (Try in 60s)

To allow judges to experience the voice-first merchant teammates without setup or typing, the portal features a **1-Click Guided Evaluator Tour** (click the **"✨ Try Inbuilt Examples"** button in the header):

| Scenario | What It Simulates | Expected Output |
|---|---|---|
| **1. Hands-Free Voice Bol-Khata** | Merchant speaks: *"Ramesh bhai ko 250 ka tel udhaar diya, aur unhone pichla 50 rupaye jama karwaya"* | Realtime wave ingestion → Sarvam semantic parsing → Debit ₹250 / Credit ₹50 / Net +₹200 → Ramesh Kumar ledger updated → 4G Soundbox chime |
| **2. Soundbox 4G Telemetry Alert** | Simulated verified customer repayment (₹500 from Suresh Gowda) | Instant dual-tone electronic bell chime → Hindi voice alert: *"Paytm par 500 rupaye prapt hue"* → Verified telemetry logged |
| **3. Autonomous Recovery Tower** | High-value failed payment Case `#CS-8921` (₹6,500 by Suresh Gupta) | Triggers Rule `R-OWNER-LIMIT` (>₹5,000 threshold) → Relationship-preserving Hindi WhatsApp reminder preview → 1-click owner approval token |
| **4. Sarkar AI Retail Copilot** | Spoken inquiry: *"Aaj ka hisaab aur low stock batao"* | Bilingual pulse breakdown (sales, uncollected credit) → Low stock alert for Atta → Interactive vendor restocking card |

---

## 🎙️ The Voice-First Innovation: Bol-Khata

At an Indian grocery counter, a merchant's hands are physically occupied measuring lentils, pouring oil, and packing staples. When customers say *"khate mein likh lena"* (put it on my tab), typing on a touchscreen keyboard halts checkout. 

**Wapas Bol-Khata** replaces fragile paper slips (*parchis*) with a 2-second hands-free voice flow:

```
[Merchant Speaks at Counter]
"Ramesh bhai ko 250 ka tel udhaar diya, aur unhone pichla 50 rupaye jama karwaya"
                           │
                           ▼
             [Wispr Flow Voice Ingestion]
        (Ultra-low latency streaming vernacular ASR)
                           │
                           ▼
          [Sarvam-105B Indic Semantic Parsing]
   (Extracts: Customer, Debit ₹250, Credit ₹50, Net +₹200)
                           │
                           ▼
             [Append-Only SQLite Ledger Sync]
        (Balances updated, credit aging re-projected)
                           │
                           ▼
          [Loud Paytm Soundbox / TTS Confirmation]
 "Ramesh Kumar ke khate mein net ₹200 joda gaya. Ab kul baaki ₹650 hai."
```

### Try Sample Voice Dictations in the Portal:
In the web portal under the **Khata** tab, click **`🎙️ Bol-Khata (Voice Entry)`**:
1. *"Ramesh bhai ko 250 ka tel udhaar diya, aur unhone pichla 50 rupaye jama karwaya"*
2. *"Suresh Gowda ne 500 rupaye pichla udhaar jama kiya"*
3. *"Girish Hegde ko 300 ka rashan udhaar likho"*

*(You can either speak through your microphone or click the instant sample phrase buttons for 1-click evaluation without a microphone).*

---

## 📱 4 Voice & Autonomy Pillars

| Module | What It Does | Key Technology |
|---|---|---|
| **1. Bol-Khata Ledger** | Append-only credit ledger tracking customer debt, transaction history, and 0-30/31-60/61-90/90+ day credit aging buckets. | Wispr Flow Voice ASR, Sarvam Indic Parsing, SQLite |
| **2. Recovery Control Tower** | Autonomous revenue recovery engine tracking failed UPI payments and uncollected credit with relationship-preserving Indic reminders. | Multi-dialect drafting, Fail-Closed Policy Engine |
| **3. Sarkar AI Copilot** | Conversational business manager answering queries in Hindi, Telugu, Tamil, and English (*"Aaj ka hisaab batao"*). | Sarvam Indic model, SpeechSynthesis, Real store queries |
| **4. Soundbox Live** | Live 4G telemetry simulation broadcasting verified payment audio alerts for mutual merchant-customer trust. | Web Audio API, Paytm Soundbox Chime Engine |

---

## 🚀 Easy Hosting on Vercel

This repository is optimized for zero-config Vercel deployment:

1. Import this repository (`Sai0Nikhil/wapas_1`) into **[Vercel](https://vercel.com/new)**.
2. Vercel automatically detects **Vite**:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Click **Deploy**. Complete build and deployment finishes in ~15 seconds.

---

## 🐳 1-Command Local Docker Run

For evaluators or judges who prefer running via Docker with zero host dependencies (no Node.js required):

```bash
# 1. Clone the repository
git clone https://github.com/Sai0Nikhil/wapas_1.git
cd wapas_1

# 2. Boot production container (Multi-stage build with lightweight Nginx)
docker compose up -d

# 3. Open in browser:
http://localhost:8085
```

- **Multi-stage build**: Compiles Vite React 19 app and serves with Nginx Alpine.
- **Zero Secrets Needed**: Runs 100% offline-first out of the box.
- **Integrated Healthcheck**: Automatically monitors container readiness.

---

## 📂 Repository File Structure

```
wapas_1/
├── index.html                             # Vite HTML entry point
├── package.json                           # Dependencies (React 19, Lucide, Tailwind, Vite)
├── vite.config.js                         # Vite + Tailwind + React configuration
├── vercel.json                            # Vercel deployment & API proxying rules
├── public/
│   ├── payment-chime.wav                  # Authentic Paytm Soundbox audio notification
│   ├── Wapas_Wispr_Voice_Khata_Pitch_Deck.pdf # Pitch Deck PDF (0.87 MB)
│   └── wapas_live_website_walkthrough.mp4     # Demo Walkthrough Video (1080p)
├── src/
│   ├── main.jsx                           # React root mount
│   ├── App.jsx                            # Core shell, navbar, tabs, toasts & footer
│   ├── index.css                          # Tailwind CSS imports & Kirana animations
│   ├── context/
│   │   └── StoreContext.jsx               # Unified state (khata, recovery, soundbox, sarkar)
│   ├── components/
│   │   ├── LandingPage.jsx                # Starting/Overview Hero Page with 1-line pitch
│   │   ├── InbuiltExamplesTour.jsx        # 1-Click Interactive Guided Tour Modal
│   │   ├── Navbar.jsx                     # Top navigation, status pill & tour trigger
│   │   ├── KhataLedger.jsx                # Module 1: Bol-Khata Ledger & Voice Modal
│   │   ├── RecoveryTower.jsx              # Module 2: Recovery Control Tower & Reminders
│   │   ├── SarkarCopilot.jsx              # Module 3: Sarkar AI Copilot Chat (Multi-lingual)
│   │   └── SoundboxLive.jsx               # Module 4: Soundbox 4G Telemetry Stream
│   └── utils/
│       ├── sound.js                       # Web Audio API Paytm chime synth & TTS
│       └── voiceParser.js                 # Client-side phonetic & regex voice parser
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
