#!/usr/bin/env python3
"""
Wapas 2.0 · 1080p Full HD Walkthrough Recording Bot
Vite + React 19 Frontend Walkthrough
"""

import os
import sys
import time
import shutil
import subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE_DIR = Path("/home/sai-nikhil/wapas_1")
WORK_DIR = BASE_DIR / "browser_video_build"
OUTPUT_VIDEO_PUBLIC = BASE_DIR / "public" / "wapas_live_website_walkthrough.mp4"
OUTPUT_VIDEO_ROOT = BASE_DIR / "wapas_live_website_walkthrough.mp4"
OUTPUT_SRT = BASE_DIR / "public" / "demo_transcript.srt"
OUTPUT_TXT = BASE_DIR / "public" / "demo_transcript.txt"

CHROME_BIN = "/usr/bin/google-chrome"
EDGE_TTS_BIN = "/home/sai-nikhil/.local/bin/edge-tts"
VOICE = "en-IN-PrabhatNeural"
RATE = "+10%"
URL = "http://localhost:3000"

SEGMENTS = [
    {
        "id": "01_landing_pitch",
        "title": "Autonomous Kirana Merchant OS",
        "narration": "Forty thousand rupees lost every single month — that is the harsh reality for thirteen million Indian Kirana store owners drowning in informal counter credit. At a busy Indian checkout, a merchant's hands are occupied weighing grains and handling cash; typing on a glass touchscreen is impossible. Meet Wapas: the voice-first Kirana Merchant OS built for Bharat.",
        "actions": [
            ("wait", 2.0),
            ("scroll", 400),
            ("wait", 1.5),
            ("scroll", 900),
            ("wait", 1.5),
            ("scroll", 0),
            ("wait", 1.0),
            ("click_text", "Try Inbuilt Examples"),
            ("wait", 3.0),
            ("click_text", "Close & Explore Manually"),
            ("wait", 1.5)
        ]
    },
    {
        "id": "02_bol_khata_voice",
        "title": "Bol-Khata Hands-Free Voice Ledger",
        "narration": "Meet Bol-Khata, the world's first voice-native Kirana ledger. At the counter, the shopkeeper simply speaks naturally in everyday Hindi: Ramesh bhai ko do sau pachas ka tel udhaar diya, aur unhone pichla pachas rupaye jama karwaya. Powered by Wispr Flow speech ingestion and Sarvam Indic AI, Wapas extracts the customer, splits the debit of two-fifty, the credit of fifty, and calculates a net balance addition in under two seconds — completely hands-free.",
        "actions": [
            ("click_text", "Bol-Khata Ledger"),
            ("wait", 2.0),
            ("click_text", "Bol-Khata (Voice Entry)"),
            ("wait", 2.0),
            ("click_text", "Ramesh bhai ko 250 ka tel"),
            ("wait", 2.5),
            ("click_text", "Confirm & Commit to Ledger"),
            ("wait", 3.0),
            ("click_text", "Ramesh Kumar"),
            ("wait", 2.5)
        ]
    },
    {
        "id": "03_soundbox_live",
        "title": "Mutual Trust 4G Soundbox",
        "narration": "Immediate mutual trust is critical. The moment a customer settles credit or scans a QR, Wapas triggers a loud 4G Soundbox audio broadcast directly at the counter in vernacular Hindi. No disputes, no payment anxiety, verified in real-time.",
        "actions": [
            ("click_text", "Soundbox Live"),
            ("wait", 2.5),
            ("click_text", "Test Soundbox Chime (₹250)"),
            ("wait", 3.5),
            ("scroll", 300),
            ("wait", 2.0)
        ]
    },
    {
        "id": "04_recovery_tower",
        "title": "Autonomous Recovery Tower",
        "narration": "When UPI transactions fail or credit goes unpaid, Wapas's Autonomous Recovery Control Tower steps in. Operating under a strict fail-closed safety policy, Rule R-OWNER-LIMIT protects merchant cashflow by monitoring incident cases and drafting polite, relationship-preserving WhatsApp payment links.",
        "actions": [
            ("click_text", "Recovery Tower"),
            ("wait", 2.5),
            ("click_text", "Preview WhatsApp Reminder"),
            ("wait", 3.0),
            ("click_selector", "button:has-text('Close')"),
            ("wait", 1.5),
            ("click_text", "Approve with Owner Token"),
            ("wait", 2.5)
        ]
    },
    {
        "id": "05_sarkar_copilot",
        "title": "Sarkar AI Indic Copilot",
        "narration": "Merchants never have to navigate complicated menus. They simply ask Sarkar Copilot in Hindi, Telugu, Tamil, or English: Aaj ka hisaab batao. Powered by Sarvam AI, Sarkar delivers instant sales pulses, overdue credit breakdown, and inventory restocking proposals on the fly. Wapas: voice-first, built for Bharat, and production ready.",
        "actions": [
            ("click_text", "Sarkar AI Copilot"),
            ("wait", 2.0),
            ("click_text", "आज का हिसाब (Summary)"),
            ("wait", 3.5),
            ("click_text", "कम स्टॉक (Low Stock)"),
            ("wait", 3.5),
            ("click_text", "Accept & Update Stock"),
            ("wait", 3.0)
        ]
    }
]


def setup():
    if WORK_DIR.exists():
        shutil.rmtree(WORK_DIR)
    WORK_DIR.mkdir(parents=True)


def format_srt_time(seconds):
    hrs = int(seconds // 3600)
    mins = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    millis = int((seconds - int(seconds)) * 1000)
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{millis:03d}"


def generate_audio_and_transcripts():
    full_audio_files = []
    current_time = 0.0
    srt_entries = []
    txt_entries = []

    print("🎙️ Generating neural narration via edge-tts (en-IN-PrabhatNeural)...")
    for i, seg in enumerate(SEGMENTS):
        audio_path = WORK_DIR / f"{seg['id']}.mp3"
        cmd = [EDGE_TTS_BIN, "--rate", RATE, "--voice", VOICE, "--text", seg["narration"], "--write-media", str(audio_path)]
        subprocess.run(cmd, check=True)

        probe = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(audio_path)],
            capture_output=True, text=True, check=True
        )
        duration = float(probe.stdout.strip())
        seg["duration"] = duration
        full_audio_files.append(audio_path)

        start_srt = format_srt_time(current_time)
        end_srt = format_srt_time(current_time + duration)
        srt_entries.append(f"{i + 1}\n{start_srt} --> {end_srt}\n{seg['narration']}\n")
        txt_entries.append(f"[{seg['title']}]\n{seg['narration']}\n")
        print(f"  Segment {i+1} ({seg['id']}): {duration:.1f}s")
        current_time += duration

    concat_list = WORK_DIR / "audio_concat.txt"
    with open(concat_list, "w") as f:
        for p in full_audio_files:
            f.write(f"file '{p.resolve()}'\n")

    master_audio = WORK_DIR / "master_narration.mp3"
    subprocess.run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_list), "-c", "copy", str(master_audio)], check=True)

    with open(OUTPUT_SRT, "w", encoding="utf-8") as f:
        f.write("\n".join(srt_entries))

    with open(OUTPUT_TXT, "w", encoding="utf-8") as f:
        f.write("\n".join(txt_entries))

    print(f"  ✓ Subtitles saved to: {OUTPUT_SRT}")
    print(f"  ✓ Transcript saved to: {OUTPUT_TXT}")
    return master_audio, current_time


def record_browser_actions():
    raw_video_dir = WORK_DIR / "raw_video"
    raw_video_dir.mkdir(parents=True, exist_ok=True)

    print("🌐 Launching Chromium in 1920x1080 Full HD...")
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=CHROME_BIN,
            headless=True,
            args=[
                "--no-sandbox",
                "--disable-setuid-sandbox",
                "--disable-dev-shm-usage",
                "--autoplay-policy=no-user-gesture-required",
                "--window-size=1920,1080"
            ]
        )
        context = browser.new_context(
            viewport={"width": 1920, "height": 1080},
            record_video_dir=str(raw_video_dir),
            record_video_size={"width": 1920, "height": 1080}
        )
        page = context.new_page()
        page.goto(URL, wait_until="networkidle")
        time.sleep(2.0)

        for seg in SEGMENTS:
            seg_start = time.monotonic()
            seg_target_dur = seg["duration"]
            print(f"  Recording segment: {seg['id']} ({seg_target_dur:.1f}s) - {seg['title']}...")

            for act_tuple in seg["actions"]:
                act = act_tuple[0]
                try:
                    if act == "wait":
                        time.sleep(act_tuple[1])
                    elif act == "scroll":
                        page.evaluate(f"window.scrollTo({{ top: {act_tuple[1]}, behavior: 'smooth' }});")
                    elif act == "click_text":
                        page.get_by_text(act_tuple[1], exact=False).first.click(timeout=3000)
                    elif act == "click_selector":
                        page.locator(act_tuple[1]).first.click(timeout=3000)
                except Exception as e:
                    print(f"    (Non-critical action notice on {act}: {e})")

            elapsed_seg = time.monotonic() - seg_start
            if elapsed_seg < seg_target_dur:
                time.sleep(seg_target_dur - elapsed_seg)

        context.close()
        browser.close()

    videos = list(raw_video_dir.glob("*.webm"))
    if not videos:
        raise RuntimeError("No recorded video found in Playwright output directory.")
    return videos[0]


def assemble_final_video(raw_webm, master_audio):
    print("🎬 Merging 1080p recording with master audio...")
    cmd = [
        "ffmpeg", "-y",
        "-i", str(raw_webm),
        "-i", str(master_audio),
        "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k",
        "-shortest",
        "-movflags", "+faststart",
        str(OUTPUT_VIDEO_PUBLIC)
    ]
    subprocess.run(cmd, check=True)
    # Also copy to root for easy evaluator direct access
    shutil.copy(OUTPUT_VIDEO_PUBLIC, OUTPUT_VIDEO_ROOT)
    print(f"  ✓ High-Impact 1080p Video Generated: {OUTPUT_VIDEO_PUBLIC}")


def main():
    print("=" * 65)
    print("🎬 Wapas 2.0 Live Walkthrough Generator")
    print("=" * 65)
    setup()
    master_audio, total_dur = generate_audio_and_transcripts()
    print(f"✓ Master Voiceover Runtime: {total_dur:.1f}s")
    raw_webm = record_browser_actions()
    assemble_final_video(raw_webm, master_audio)

    probe = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration,size", "-of", "default=noprint_wrappers=1", str(OUTPUT_VIDEO_PUBLIC)],
        capture_output=True, text=True, check=True
    )
    print(f"\n✅ Video Verification:\n{probe.stdout.strip()}")
    print("=" * 65)


if __name__ == "__main__":
    main()
