// Synthesized kid-friendly sound effects using Web Audio API.
// Muted by default per child-friendly UX guidelines.

const SOUND_KEY = 'doodleland_sound_enabled';
const REDUCED_MOTION_KEY = 'doodleland_reduced_motion';

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled() {
  try {
    return localStorage.getItem(SOUND_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setSoundEnabled(enabled) {
  try {
    localStorage.setItem(SOUND_KEY, enabled ? 'true' : 'false');
  } catch {
    // ignore storage errors
  }
}

export function isReducedMotionPreferred() {
  try {
    const stored = localStorage.getItem(REDUCED_MOTION_KEY);
    if (stored !== null) return stored === 'true';
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function setReducedMotionPreferred(val) {
  try {
    localStorage.setItem(REDUCED_MOTION_KEY, val ? 'true' : 'false');
  } catch {
    // ignore
  }
}

function playTone(freq, duration = 0.1, type = 'sine', volume = 0.12, endFreq = null, delay = 0) {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio context failures
  }
}

export const soundFX = {
  pop() {
    playTone(480, 0.08, 'sine', 0.1, 720);
  },
  colorPick() {
    playTone(580, 0.09, 'triangle', 0.1, 860);
  },
  splash() {
    playTone(320, 0.12, 'sine', 0.12, 540);
    playTone(640, 0.1, 'triangle', 0.08, 880, 0.04);
  },
  undo() {
    playTone(500, 0.1, 'sine', 0.09, 320);
  },
  redo() {
    playTone(340, 0.1, 'sine', 0.09, 540);
  },
  sparkle() {
    playTone(880, 0.09, 'sine', 0.07, 1320);
    playTone(1174, 0.1, 'triangle', 0.06, 1568, 0.05);
  },
  celebrate() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.22, 'triangle', 0.11, n * 1.02, idx * 0.09);
    });
  },
};
