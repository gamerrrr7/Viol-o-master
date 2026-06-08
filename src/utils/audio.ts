/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

let audioCtx: AudioContext | null = null;
const activeSources: { osc: OscillatorNode; gain: GainNode }[] = [];

export function playChordSound(frequencies: number[]) {
  try {
    // Lazily initialize AudioContext
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    // Stop previous notes
    activeSources.forEach(({ osc, gain }) => {
      try {
        osc.stop();
      } catch (e) {
        // already stopped
      }
    });
    activeSources.length = 0;

    const validFreqs = frequencies.filter(f => f > 0);
    // Sort from lowest frequency to highest to strum from low notes to high notes
    const sortedFreqs = [...validFreqs].sort((a, b) => a - b);

    const startTime = audioCtx.currentTime;

    sortedFreqs.forEach((freq, index) => {
      if (!audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      // We mix a triangle wave (warm neck sound) + sine wave for clean fundamental
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      // Staggered delay for each string (simulates a real guitar strum)
      const stringStagger = index * 0.08;
      const noteStart = startTime + stringStagger;

      // Exponential decay envelope
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.12, noteStart + 0.01);
      // Ring out decay over 1.8 seconds
      gainNode.gain.exponentialRampToValueAtTime(0.0001, noteStart + 1.8);

      // Lowpass filter to make it sound warmer and less synthetic like acoustic guitar
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200 - index * 100, noteStart);

      // Connect nodes
      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      // Play notes
      osc.start(noteStart);
      osc.stop(noteStart + 2.0);

      activeSources.push({ osc, gain: gainNode });
    });
  } catch (error) {
    console.error('Falha ao reproduzir áudio do acorde:', error);
  }
}

// Single tone player for tuner calibration & note reference
let toneOsc: OscillatorNode | null = null;
let toneGain: GainNode | null = null;

export function playReferenceTone(frequency: number, duration: number = 1.0) {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (toneOsc) {
      toneOsc.stop();
      toneOsc = null;
    }

    const startTime = audioCtx.currentTime;
    toneOsc = audioCtx.createOscillator();
    toneGain = audioCtx.createGain();

    toneOsc.type = 'sine';
    toneOsc.frequency.setValueAtTime(frequency, startTime);

    toneGain.gain.setValueAtTime(0.2, startTime);
    toneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    toneOsc.connect(toneGain);
    toneGain.connect(audioCtx.destination);

    toneOsc.start(startTime);
    toneOsc.stop(startTime + duration);
  } catch (e) {
    console.error('Falha ao reproduzir nota:', e);
  }
}
