/**
 * Synthesizes pleasant chess sound effects using the Web Audio API.
 * This does not require loading any external audio assets and works instantly.
 */
export type ChessSoundType = 'move' | 'capture' | 'check' | 'gameover' | 'undo';

export function playChessSound(type: ChessSoundType) {
  if (typeof window === 'undefined') return;

  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    const now = ctx.currentTime;

    // Node connections
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    if (type === 'move') {
      // Soft wood knock sound
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.12);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === 'capture') {
      // Crisp snapping capture sound
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.15);

      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      // Add a tiny noise pop for the capture crunch
      const bufferSize = ctx.sampleRate * 0.03; // 30ms of noise
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.value = 1000;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.2, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      noise.start(now);
      osc.stop(now + 0.15);
      noise.stop(now + 0.03);
    } else if (type === 'check') {
      // Double warning chime
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(580, now);
      osc.frequency.setValueAtTime(690, now + 0.08);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.setValueAtTime(0.15, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'undo') {
      // Low pitch downward swoosh
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(100, now + 0.2);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'gameover') {
      // Elegant arpeggio/chime
      const frequencies = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
      frequencies.forEach((freq, index) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + index * 0.08);
        
        g.gain.setValueAtTime(0.15, now + index * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.4);
        
        o.connect(g);
        g.connect(ctx.destination);
        
        o.start(now + index * 0.08);
        o.stop(now + index * 0.08 + 0.4);
      });
    }
  } catch (error) {
    console.warn('Failed to play synthesized sound:', error);
  }
}
