/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { playReferenceTone } from '../utils/audio';
import { Mic, MicOff, Volume2, Music, CheckCircle, RefreshCw, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface GuitarString {
  number: number;
  note: string;
  fullName: string;
  frequency: number;
}

const STRINGS_DATA: GuitarString[] = [
  { number: 1, note: 'e', fullName: 'Mi Agudo', frequency: 329.63 },
  { number: 2, note: 'B', fullName: 'Si', frequency: 246.94 },
  { number: 3, note: 'G', fullName: 'Sol', frequency: 196.00 },
  { number: 4, note: 'D', fullName: 'Ré', frequency: 146.83 },
  { number: 5, note: 'A', fullName: 'Lá', frequency: 110.00 },
  { number: 6, note: 'E', fullName: 'Mi Grave', frequency: 82.41 }
];

export default function Afinador() {
  const { incrementPageView, addStudyHistory } = useApp();
  const [listenMode, setListenMode] = useState<'mic' | 'simulated' | 'off'>('off');
  const [activeString, setActiveString] = useState<GuitarString>(STRINGS_DATA[4]); // default 'A' (110Hz)
  const [detectedFreq, setDetectedFreq] = useState<number | null>(null);
  const [centsDiff, setCentsDiff] = useState<number>(0); // -50 to +50 cents
  const [tuningStatus, setTuningStatus] = useState<'muito-baixo' | 'baixo' | 'afinado' | 'alto' | 'muito-alto'>('afinado');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const simulationIntervalRef = useRef<any | null>(null);

  useEffect(() => {
    incrementPageView('tuner');
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopTuner();
    };
  }, []);

  const playStringReference = (str: GuitarString) => {
    setActiveString(str);
    playReferenceTone(str.frequency, 1.5);
    addStudyHistory(`Ouviu nota de referência ${str.note} (Corda ${str.number}) no Afinador`);

    // Align needle immediately to 0 for the selected reference string
    setDetectedFreq(str.frequency);
    setCentsDiff(0);
    setTuningStatus('afinado');
  };

  const startMicTuner = async () => {
    try {
      stopTuner();
      setErrorMessage(null);

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioContextRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 2048;
      analyserRef.current = analyser;

      source.connect(analyser);
      setListenMode('mic');
      addStudyHistory('Ativou afinador via microfone');

      // Start processing loop
      processAudio();
    } catch (err: any) {
      console.warn('Microphone permission blocked or unavailable:', err);
      setErrorMessage(
        'Acesso ao microfone negado ou indisponível. Tente usar o "Modo Simulação" ou toque as cordas para sintonizar de ouvido!'
      );
      setListenMode('off');
    }
  };

  const startSimulation = () => {
    stopTuner();
    setListenMode('simulated');
    setErrorMessage(null);
    addStudyHistory('Ativou afinador em modo simulação');

    let baseFreq = activeString.frequency;
    let currentFreq = baseFreq - 15 + Math.random() * 5; // start low

    simulationIntervalRef.current = setInterval(() => {
      // Guide frequency toward the target string
      const target = activeString.frequency;
      const step = (target - currentFreq) * 0.12 + (Math.random() - 0.48) * 0.8;
      currentFreq += step;

      setDetectedFreq(parseFloat(currentFreq.toFixed(2)));

      // Calculate cents deviation
      // cents = 1200 * log2(f2 / f1)
      const diffCents = 1200 * Math.log2(currentFreq / target);
      const boundedCents = Math.max(-50, Math.min(50, diffCents));
      setCentsDiff(boundedCents);

      // Status
      if (Math.abs(boundedCents) < 3) {
        setTuningStatus('afinado');
      } else if (boundedCents < -15) {
        setTuningStatus('muito-baixo');
      } else if (boundedCents < 0) {
        setTuningStatus('baixo');
      } else if (boundedCents > 15) {
        setTuningStatus('muito-alto');
      } else {
        setTuningStatus('alto');
      }
    }, 120);
  };

  const stopTuner = () => {
    setListenMode('off');
    setDetectedFreq(null);
    setCentsDiff(0);
    setTuningStatus('afinado');

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (simulationIntervalRef.current) {
      clearInterval(simulationIntervalRef.current);
      simulationIntervalRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      if (audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
      audioContextRef.current = null;
    }
    analyserRef.current = null;
  };

  // Autocorrelation pitch detection algorithm
  const processAudio = () => {
    if (listenMode === 'off' || !analyserRef.current || !audioContextRef.current) return;

    const bufferLength = analyserRef.current.fftSize;
    const dataBuffer = new Float32Array(bufferLength);
    analyserRef.current.getFloatTimeDomainData(dataBuffer);

    const sampleRate = audioContextRef.current.sampleRate;
    const pitch = autoCorrelate(dataBuffer, sampleRate);

    if (pitch !== -1 && pitch > 50 && pitch < 500) {
      setDetectedFreq(parseFloat(pitch.toFixed(2)));

      // Find closest standard acoustic string
      const closest = STRINGS_DATA.reduce((prev, curr) => {
        return Math.abs(curr.frequency - pitch) < Math.abs(prev.frequency - pitch) ? curr : prev;
      });

      setActiveString(closest);

      // Devcents
      const diffCents = 1200 * Math.log2(pitch / closest.frequency);
      const boundedCents = Math.max(-50, Math.min(50, diffCents));
      setCentsDiff(boundedCents);

      // Set tuning quality
      if (Math.abs(boundedCents) < 3) {
        setTuningStatus('afinado');
      } else if (boundedCents < -15) {
        setTuningStatus('muito-baixo');
      } else if (boundedCents < 0) {
        setTuningStatus('baixo');
      } else if (boundedCents > 15) {
        setTuningStatus('muito-alto');
      } else {
        setTuningStatus('alto');
      }
    }

    animationFrameRef.current = requestAnimationFrame(processAudio);
  };

  const autoCorrelate = (buffer: Float32Array, sampleRate: number): number => {
    // Root Mean Square to check signal volume
    let rms = 0;
    for (let i = 0; i < buffer.length; i++) {
      const val = buffer[i];
      rms += val * val;
    }
    rms = Math.sqrt(rms / buffer.length);

    // If signal noise is too quiet, skip processing
    if (rms < 0.01) {
      return -1;
    }

    // Clip signal
    let r1 = 0;
    let r2 = buffer.length - 1;
    const thres = 0.2;
    for (let i = 0; i < buffer.length / 2; i++) {
      if (Math.abs(buffer[i]) < thres) {
        r1 = i;
        break;
      }
    }
    for (let i = buffer.length - 1; i >= buffer.length / 2; i--) {
      if (Math.abs(buffer[i]) < thres) {
        r2 = i;
        break;
      }
    }

    const clippedBuffer = buffer.subarray(r1, r2);

    // Autocorrelation calculation
    const size = clippedBuffer.length;
    const c = new Float32Array(size);
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size - i; j++) {
        c[i] = c[i] + clippedBuffer[j] * clippedBuffer[j + i];
      }
    }

    // Find first local peak
    let d = 0;
    while (c[d] > c[d + 1]) d++;
    let maxval = -1;
    let maxpos = -1;
    for (let i = d; i < size; i++) {
      if (c[i] > maxval) {
        maxval = c[i];
        maxpos = i;
      }
    }

    let T0 = maxpos;

    // Parabolic interpolation for extra sub-sample precision
    const x1 = c[T0 - 1];
    const x2 = c[T0];
    const x3 = c[T0 + 1];
    const a = (x1 + x3 - 2 * x2) / 2;
    const b = (x3 - x1) / 2;
    if (a) T0 = T0 - b / (2 * a);

    return sampleRate / T0;
  };

  const needleRotation = centsDiff * 1.8; // map -50/50 cents to -90/90 degrees

  return (
    <div className="max-w-4xl mx-auto py-6 px-4" id="secao-afinador">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-sans tracking-tight text-white flex items-center justify-center gap-2">
          <Music className="text-[#FF7A00] w-8 h-8" /> Afinador Digital de Alta Precisão
        </h2>
        <p className="text-neutral-400 mt-2 max-w-xl mx-auto">
          Afine seu violão em tempo real usando o microfone do seu dispositivo ou ouça as notas de referência para treinar o ouvido.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Needle Gauge and Status Card */}
        <div className="md:col-span-2 bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF7A00] to-transparent"></div>

          {/* Dial Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">Corda Detectada</span>
              <h3 className="text-3xl font-bold font-sans text-white flex items-center gap-2 mt-1">
                <span className="inline-flex items-center justify-center bg-[#FF7A00] text-black w-10 h-10 rounded-full font-bold">
                  {activeString.note}
                </span>
                <span className="text-xl text-neutral-300 font-medium">Corda {activeString.number} ({activeString.fullName})</span>
              </h3>
            </div>

            {/* Status light */}
            <div className="text-right">
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">Status</span>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mt-1.5 ${
                tuningStatus === 'afinado' 
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                  : 'bg-amber-950 text-amber-400 border border-amber-800'
              }`}>
                {tuningStatus === 'afinado' && <>Afinado <CheckCircle className="w-3.5 h-3.5" /></>}
                {tuningStatus === 'baixo' && 'Um pouco abaixo'}
                {tuningStatus === 'muito-baixo' && 'Muito Baixo (Aperte!)'}
                {tuningStatus === 'alto' && 'Um pouco acima'}
                {tuningStatus === 'muito-alto' && 'Muito Alto (Solte!)'}
              </span>
            </div>
          </div>

          {/* Needle visual scale */}
          <div className="my-8 flex flex-col items-center justify-center">
            <div className="relative w-64 h-32 overflow-hidden flex items-end justify-center">
              {/* Reference Arc */}
              <div className="absolute top-0 left-0 right-0 bottom-0 rounded-t-full border-4 border-dashed border-neutral-800"></div>
              <div className="absolute top-3 left-3 right-3 bottom-0 rounded-t-full border border-neutral-700"></div>

              {/* Central ticks */}
              <div className="absolute bottom-0 left-1/2 w-0.5 h-6 bg-emerald-500 -translate-x-1/2 z-10"></div>
              <p className="absolute bottom-7 left-1/2 -translate-x-1/2 text-[10px] font-mono text-emerald-500 font-bold">AFINADO</p>

              {/* Side limits indicators */}
              <div className="absolute bottom-0 left-4 text-xs font-mono text-neutral-600">-50♭</div>
              <div className="absolute bottom-0 right-4 text-xs font-mono text-neutral-600">+50♯</div>

              {/* Tuning center background glow */}
              {tuningStatus === 'afinado' && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-emerald-500/10 rounded-t-full filter blur-xl animate-pulse-slow"></div>
              )}

              {/* Needle */}
              <div 
                className="absolute bottom-0 left-1/2 origin-bottom w-1 h-28 -translate-x-1/2 transition-transform duration-150 ease-out"
                style={{ 
                  transform: `translateX(-50%) rotate(${needleRotation}deg)`,
                  backgroundColor: tuningStatus === 'afinado' ? '#10B981' : '#FF7A00'
                }}
              >
                {/* Needle Cap */}
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-inherit shadow-lg ring-2 ring-neutral-900"></div>
              </div>

              {/* Pin pivot node */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-4 rounded-t-full bg-neutral-800 border border-neutral-700"></div>
            </div>

            {/* Scale values ticks bar */}
            <div className="w-72 flex justify-between px-6 mt-4 text-xs font-mono text-neutral-500">
              <span className={centsDiff < -15 ? 'text-[#FF7A00] font-bold' : ''}>Muito Baixo</span>
              <span className={centsDiff >= -15 && centsDiff < -3 ? 'text-amber-500 font-bold' : ''}>Baixo</span>
              <span className={Math.abs(centsDiff) <= 3 ? 'text-emerald-400 font-extrabold' : ''}>0</span>
              <span className={centsDiff > 3 && centsDiff <= 15 ? 'text-amber-500 font-bold' : ''}>Alto</span>
              <span className={centsDiff > 15 ? 'text-[#FF7A00] font-bold' : ''}>Muito Alto</span>
            </div>
          </div>

          {/* Live frequency status */}
          <div className="mt-4 pt-4 border-t border-neutral-800 flex justify-between items-center bg-[#171717] px-4 py-2.5 rounded-xl">
            <div>
              <span className="text-xs text-neutral-500 font-mono block">Frequência Alvo:</span>
              <span className="text-sm font-bold text-neutral-300 font-mono">{activeString.frequency} Hz</span>
            </div>
            <div className="text-center">
              <span className="text-xs text-neutral-500 font-mono block">Detectada:</span>
              <span className={`text-xl font-black font-mono ${detectedFreq ? 'text-white' : 'text-neutral-600'}`}>
                {detectedFreq ? `${detectedFreq} Hz` : '-- Hz'}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-neutral-500 font-mono block">Desvio:</span>
              <span className={`text-sm font-bold font-mono ${centsDiff === 0 ? 'text-neutral-500' : centsDiff < 0 ? 'text-amber-500' : 'text-amber-500'}`}>
                {centsDiff > 0 ? `+${centsDiff.toFixed(1)} cent` : `${centsDiff.toFixed(1)} cent`}
              </span>
            </div>
          </div>
        </div>

        {/* Reference & Controls Card */}
        <div className="bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between shadow-2xl relative">
          <div>
            <h4 className="text-lg font-bold font-sans text-neutral-200 mb-4 flex items-center gap-2">
              <Volume2 className="text-[#FF7A00] w-5 h-5" /> Controle do Afinador
            </h4>

            {/* Action buttons */}
            <div className="space-y-3 mb-6">
              {listenMode === 'mic' ? (
                <button
                  id="btn-tuner-stop-mic"
                  onClick={stopTuner}
                  className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-xl font-bold transition-colors cursor-pointer"
                >
                  <MicOff className="w-5 h-5" /> Parar Microfone
                </button>
              ) : (
                <button
                  id="btn-tuner-start-mic"
                  onClick={startMicTuner}
                  className="w-full flex items-center justify-center gap-2 bg-[#FF7A00] hover:bg-[#e06c00] text-black py-3 px-4 rounded-xl font-bold transition-colors cursor-pointer"
                >
                  <Mic className="w-5 h-5" /> Sintonizar por Microfone
                </button>
              )}

              {listenMode === 'simulated' ? (
                <button
                  id="btn-tuner-stop-sim"
                  onClick={stopTuner}
                  className="w-full flex items-center justify-center gap-2 bg-neutral-700 hover:bg-neutral-600 text-white py-2 px-4 rounded-xl font-medium transition-colors cursor-pointer text-sm"
                >
                  <RefreshCw className="w-4 h-4 animate-spin" /> Parar Simulação
                </button>
              ) : (
                <button
                  id="btn-tuner-start-sim"
                  onClick={startSimulation}
                  className="w-full flex items-center justify-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 py-2.5 px-4 rounded-xl font-medium transition-colors border border-neutral-700 cursor-pointer text-sm"
                >
                  <Zap className="w-4 h-4 text-[#FF7A00]" /> Experimentar (Simular)
                </button>
              )}
            </div>

            {/* Instructions list depending on mode */}
            <div className="mb-4">
              <h5 className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">Instruções</h5>
              <div className="text-xs text-neutral-400 space-y-2 bg-[#171717] p-3 rounded-xl border border-neutral-800/60">
                <p>1. Ligue o microfone ou selecione uma corda abaixo para ouvir de referência.</p>
                <p>2. Toque as notas cordas no seu violão físico próximo ao microfone.</p>
                <p>3. O ponteiro indicará se você deve apertar ou soltar a corda indicada.</p>
              </div>
            </div>
          </div>

          {/* Reference cords selector */}
          <div>
            <h5 className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-3">Sintonizar Ouvido (Tocar Nota)</h5>
            <div className="grid grid-cols-3 gap-2">
              {STRINGS_DATA.map(str => (
                <button
                  id={`btn-tuner-string-${str.number}`}
                  key={str.number}
                  onClick={() => playStringReference(str)}
                  className={`py-3 px-2 rounded-xl text-center border font-mono transition-all cursor-pointer ${
                    activeString.number === str.number
                      ? 'bg-[#FF7A00]/10 border-[#FF7A00] text-[#FF7A00] font-black shadow-lg shadow-[#FF7A00]/5'
                      : 'bg-[#171717] border-neutral-800 hover:border-neutral-700 text-neutral-400'
                  }`}
                >
                  <span className="text-[10px] text-neutral-500 block">Corda {str.number}</span>
                  <span className="text-lg font-bold">{str.note}</span>
                  <span className="text-[9px] text-neutral-500 block font-sans mt-0.5">{str.fullName}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="mt-4 p-4 rounded-xl bg-amber-950/40 border border-amber-900 text-amber-400 text-sm flex gap-3 items-center">
          <Volume2 className="w-5 h-5 flex-shrink-0" />
          <p>{errorMessage}</p>
        </div>
      )}
    </div>
  );
}
