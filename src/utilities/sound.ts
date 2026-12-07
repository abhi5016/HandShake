let sharedAudioCtx: AudioContext | null = null;
let ambientAudioElement: HTMLAudioElement | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    try {
      sharedAudioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => undefined);
  }
  return sharedAudioCtx;
}

export function playSoftChime(enabled: boolean, pitchMultiplier = 1): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [523.25 * pitchMultiplier, 659.25 * pitchMultiplier, 783.99 * pitchMultiplier];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.06 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.48);
    });
  } catch {
    // Audio playback should never interrupt UI interaction
  }
}

export function syncAmbientAudio(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (!enabled) {
      if (ambientAudioElement && !ambientAudioElement.paused) {
        ambientAudioElement.pause();
      }
      return;
    }
    if (!ambientAudioElement) {
      ambientAudioElement = new Audio('/audio/celestial-ambient.wav');
      ambientAudioElement.loop = true;
      ambientAudioElement.volume = 0.18;
    }
    ambientAudioElement.play().catch(() => undefined);
  } catch {
    // Graceful no-op when audio API is unavailable
  }
}
