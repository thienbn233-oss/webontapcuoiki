let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  durationSeconds: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delaySeconds = 0
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delaySeconds;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSeconds);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSeconds + 0.02);
}

export function playSoundEffect(
  effect: 'correct' | 'wrong' | 'tick' | 'powerup' | 'victory',
  enabled: boolean
): void {
  if (!enabled) return;
  try {
    if (effect === 'correct') {
      playTone(587.33, 0.12, 'triangle', 0.09, 0);
      playTone(880, 0.22, 'triangle', 0.09, 0.08);
    } else if (effect === 'wrong') {
      playTone(220, 0.16, 'sawtooth', 0.05, 0);
      playTone(164.81, 0.24, 'sawtooth', 0.05, 0.1);
    } else if (effect === 'tick') {
      playTone(740, 0.06, 'sine', 0.04, 0);
    } else if (effect === 'powerup') {
      playTone(523.25, 0.1, 'sine', 0.07, 0);
      playTone(659.25, 0.1, 'sine', 0.07, 0.06);
      playTone(783.99, 0.15, 'sine', 0.07, 0.12);
    } else if (effect === 'victory') {
      playTone(523.25, 0.14, 'triangle', 0.08, 0);
      playTone(659.25, 0.14, 'triangle', 0.08, 0.1);
      playTone(783.99, 0.14, 'triangle', 0.08, 0.2);
      playTone(1046.5, 0.35, 'triangle', 0.1, 0.3);
    }
  } catch {
    // Ignore audio synthesis errors in restricted environments
  }
}
