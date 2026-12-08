/**
 * =========================================================
 * ÂM THANH 8-BIT BẰNG WEB AUDIO API (MẶC ĐỊNH TẮT)
 * Không dùng file âm thanh ngoài, nhẹ và an toàn trên mọi trình duyệt.
 * =========================================================
 */

let audioCtx: AudioContext | null = null;
let isSoundEnabled = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSoundEnabled(enabled: boolean) {
  isSoundEnabled = enabled;
  if (enabled) {
    playClick();
  }
}

export function getSoundEnabled(): boolean {
  return isSoundEnabled;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  volume = 0.06,
  delay = 0,
  slideTo?: number
) {
  if (!isSoundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const startTime = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  if (slideTo) {
    osc.frequency.exponentialRampToValueAtTime(slideTo, startTime + duration);
  }

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

export function playClick() {
  playTone(520, 0.055, 'square', 0.045, 0, 680);
}

export function playFlip() {
  playTone(340, 0.06, 'triangle', 0.06, 0, 480);
  playTone(480, 0.07, 'triangle', 0.05, 0.045, 620);
}

export function playCorrect() {
  playTone(523.25, 0.08, 'square', 0.05, 0); // C5
  playTone(659.25, 0.08, 'square', 0.05, 0.07); // E5
  playTone(783.99, 0.14, 'square', 0.055, 0.14); // G5
}

export function playWrong() {
  playTone(310, 0.11, 'triangle', 0.07, 0, 240);
  playTone(230, 0.15, 'triangle', 0.065, 0.1, 180);
}

export function playHint() {
  playTone(660, 0.07, 'sine', 0.06, 0);
  playTone(880, 0.12, 'sine', 0.06, 0.07);
}

export function playStar() {
  playTone(587.33, 0.07, 'square', 0.045, 0);
  playTone(880, 0.14, 'square', 0.05, 0.06);
}

export function playWin() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, idx === notes.length - 1 ? 0.25 : 0.09, 'square', 0.055, idx * 0.095);
  });
}
