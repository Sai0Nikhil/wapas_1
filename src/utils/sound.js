// Sound utilities for authentic Paytm Soundbox chimes & Hindi TTS

export function playPaytmChime(amount = 0) {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Play dual-tone Paytm signature chord
    const playTone = (freq, start, duration, gainLevel = 0.25) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime + start);
      gain.gain.setValueAtTime(gainLevel, audioCtx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + start + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(audioCtx.currentTime + start);
      osc.stop(audioCtx.currentTime + start + duration);
    };

    // First bell chime (587.33 Hz - D5)
    playTone(587.33, 0.0, 0.35, 0.3);
    // Second bell chime (880.00 Hz - A5)
    playTone(880.00, 0.12, 0.55, 0.35);

    // Audio file fallback
    const fallbackAudio = new Audio("/payment-chime.wav");
    fallbackAudio.volume = 0.6;
    fallbackAudio.play().catch(() => {});
  } catch (e) {
    console.warn("Web Audio chime error, playing audio file fallback", e);
    const audio = new Audio("/payment-chime.wav");
    audio.play().catch(() => {});
  }

  // Speak soundbox announcement if amount given
  if (amount > 0 && "speechSynthesis" in window) {
    setTimeout(() => {
      try {
        window.speechSynthesis.cancel();
        const text = `Paytm par ${amount} rupaye prapt hue!`;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "hi-IN";
        utterance.rate = 1.05;
        window.speechSynthesis.speak(utterance);
      } catch (err) {
        console.warn("TTS playback error:", err);
      }
    }, 450);
  }
}

export function speakHindi(text) {
  if (!("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hi-IN";
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn("TTS error", e);
  }
}
