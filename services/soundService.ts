
/**
 * Retro Pixel Sound Service
 * Synthesizes classic 8-bit sounds using the Web Audio API
 */

let audioCtx: AudioContext | null = null;
let isMuted = false;

const getAudioContext = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioCtx;
};

export const setMuted = (muted: boolean) => {
  isMuted = muted;
};

const playSound = (
  freqs: number[],
  type: OscillatorType,
  duration: number,
  volume: number = 0.1
) => {
  if (isMuted) return;
  
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.type = type;
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  const now = ctx.currentTime;
  
  // Frequency steps
  freqs.forEach((freq, index) => {
    oscillator.frequency.setValueAtTime(freq, now + (index * (duration / freqs.length)));
  });

  // Volume envelope
  gainNode.gain.setValueAtTime(volume, now);
  gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);

  oscillator.start(now);
  oscillator.stop(now + duration);
};

export const playAddSound = () => {
  // Rising blip
  playSound([440, 880], 'triangle', 0.1);
};

export const playCompleteSound = () => {
  // Power up ding
  playSound([523.25, 659.25, 783.99], 'square', 0.15, 0.05);
};

export const playDeleteSound = () => {
  // Low thud
  playSound([150, 50], 'sawtooth', 0.1, 0.08);
};

export const playToggleOffSound = () => {
  // Short click for unchecking
  playSound([400, 200], 'sine', 0.05, 0.05);
};
