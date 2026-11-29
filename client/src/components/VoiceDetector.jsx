import { useState, useRef, useEffect } from 'react';
import { Mic, Square, RotateCcw, CheckCircle2 } from 'lucide-react';

export default function VoiceDetector({ onVoiceComplete, voiceMetrics }) {
  const [isRecording, setIsRecording] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [error, setError] = useState('');

  const canvasRef = useRef(null);
  const audioCtxRef = useRef(null);
  const streamRef = useRef(null);
  const animFrameRef = useRef(null);
  const timerRef = useRef(null);

  // Store acoustic samples during the 5-second recording
  const samplesRef = useRef({ pitches: [], noiseRatios: [] });

  useEffect(() => {
    return () => stopCleanup();
  }, []);

  const stopCleanup = () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close();
    }
  };

  const startRecording = async () => {
    setError('');
    samplesRef.current = { pitches: [], noiseRatios: [] };
    setCountdown(5);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);

      setIsRecording(true);

      const timeData = new Uint8Array(analyser.fftSize);
      const freqData = new Uint8Array(analyser.frequencyBinCount);
      const sampleRate = audioCtx.sampleRate;

      const drawAndAnalyze = () => {
        animFrameRef.current = requestAnimationFrame(drawAndAnalyze);
        analyser.getByteTimeDomainData(timeData);
        analyser.getByteFrequencyData(freqData);

        // 1. Draw live waveform
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          ctx.lineWidth = 2;
          ctx.strokeStyle = '#2dd4bf';
          ctx.beginPath();

          const sliceWidth = canvas.width / timeData.length;
          let x = 0;
          for (let i = 0; i < timeData.length; i++) {
            const v = timeData[i] / 128.0;
            const y = (v * canvas.height) / 2;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
            x += sliceWidth;
          }
          ctx.lineTo(canvas.width, canvas.height / 2);
          ctx.stroke();
        }

        // 2. Extract dominant frequency (pitch proxy) & high-freq noise ratio
        let maxVal = 0;
        let maxIndex = 0;
        let totalEnergy = 0;
        let highFreqEnergy = 0;
        const binHz = sampleRate / analyser.fftSize;

        for (let i = 2; i < freqData.length; i++) {
          const val = freqData[i];
          const hz = i * binHz;
          totalEnergy += val;
          if (hz > 2500) highFreqEnergy += val;
          if (hz >= 80 && hz <= 600 && val > maxVal) {
            maxVal = val;
            maxIndex = i;
          }
        }

        // Only record frames where the user is actually vocalizing
        if (maxVal > 45 && totalEnergy > 500) {
          samplesRef.current.pitches.push(maxIndex * binHz);
          samplesRef.current.noiseRatios.push(highFreqEnergy / totalEnergy);
        }
      };

      drawAndAnalyze();

      // 5-second countdown
      let remaining = 5;
      timerRef.current = setInterval(() => {
        remaining -= 1;
        setCountdown(remaining);
        if (remaining <= 0) {
          finishRecording();
        }
      }, 1000);
    } catch (err) {
      setError('Microphone access denied. Please allow mic permissions and try again.');
      setIsRecording(false);
    }
  };

  const finishRecording = () => {
    stopCleanup();
    setIsRecording(false);

    const { pitches, noiseRatios } = samplesRef.current;

    if (pitches.length < 5) {
      setError('Voice was too quiet to analyze. Please hold a steady "Ahhhh" closer to the mic.');
      return;
    }

    const avgPitch = Math.round(pitches.reduce((a, b) => a + b, 0) / pitches.length);
    const variance =
      pitches.reduce((sum, p) => sum + Math.pow(p - avgPitch, 2), 0) / pitches.length;
    const pitchVariance = Math.round(Math.sqrt(variance)); // Std dev in Hz

    const avgNoise = noiseRatios.reduce((a, b) => a + b, 0) / noiseRatios.length;
    const noiseRatio = Number(avgNoise.toFixed(3));

    // Convert acoustic instability into a 0-100 vocal strain score
    const pitchComponent = Math.min(60, (pitchVariance / 45) * 60);
    const noiseComponent = Math.min(40, (noiseRatio / 0.35) * 40);
    const voiceScore = Math.min(100, Math.round(pitchComponent + noiseComponent));

    onVoiceComplete({
      avgPitch,
      pitchVariance,
      noiseRatio,
      voiceScore,
    });
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Mic className="w-5 h-5 text-teal-400" />
            Step 1: Voice Strain Check
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Click record and hold a steady &ldquo;Ahhhh&rdquo; sound for 5 seconds.
          </p>
        </div>
        {voiceMetrics && !isRecording && (
          <span className="flex items-center gap-1 text-xs font-medium text-teal-400 bg-teal-500/10 border border-teal-500/30 px-2.5 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" /> Captured
          </span>
        )}
      </div>

      {/* Live Waveform Canvas */}
      <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 mb-4">
        <canvas ref={canvasRef} width={600} height={110} className="w-full h-28 block" />
        {isRecording && (
          <div className="absolute top-2 right-3 bg-red-500/20 border border-red-500/40 text-red-400 text-xs font-semibold px-2.5 py-1 rounded-full animate-pulse">
            Recording... {countdown}s
          </div>
        )}
      </div>

      {error && (
        <div className="mb-4 p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
          {error}
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center gap-3">
        {!isRecording ? (
          <button
            type="button"
            onClick={startRecording}
            className="flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-sm px-4 py-2.5 rounded-lg transition cursor-pointer"
          >
            {voiceMetrics ? <RotateCcw className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            {voiceMetrics ? 'Re-record Voice' : 'Start 5s Voice Check'}
          </button>
        ) : (
          <button
            type="button"
            onClick={finishRecording}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-400 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition cursor-pointer"
          >
            <Square className="w-4 h-4" />
            Stop Early
          </button>
        )}
      </div>

      {/* Extracted Metrics Preview */}
      {voiceMetrics && !isRecording && (
        <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-800">
          <div className="bg-slate-950/70 rounded-lg p-3 border border-slate-800/80">
            <p className="text-[11px] text-slate-400">Avg Pitch</p>
            <p className="text-base font-bold text-white">{voiceMetrics.avgPitch} Hz</p>
          </div>
          <div className="bg-slate-950/70 rounded-lg p-3 border border-slate-800/80">
            <p className="text-[11px] text-slate-400">Pitch Wobble</p>
            <p className="text-base font-bold text-white">±{voiceMetrics.pitchVariance} Hz</p>
          </div>
          <div className="bg-slate-950/70 rounded-lg p-3 border border-slate-800/80">
            <p className="text-[11px] text-slate-400">Vocal Strain Score</p>
            <p className="text-base font-bold text-teal-400">{voiceMetrics.voiceScore} / 100</p>
          </div>
        </div>
      )}
    </div>
  );
}