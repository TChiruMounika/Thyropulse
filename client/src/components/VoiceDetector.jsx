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
          ctx.fillStyle = '#F6F0FF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          ctx.lineWidth = 2;
          ctx.strokeStyle = '#8B6CF6';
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
    <div className="tp-card tp-card-hover p-[26px]">
      <div className="flex items-center justify-between mb-3 gap-2">
        <div>
          <h2 className="text-[18px] font-semibold text-[#2A2150] flex items-center gap-2">
            <Mic className="w-5 h-5 text-[#6D4AE0] shrink-0" />
            Step 1: Voice Strain Check
          </h2>
          <p className="text-[14px] text-[#5A5280] mt-1">
            Click record and hold a steady &ldquo;Ahhhh&rdquo; sound for 5 seconds.
          </p>
        </div>
        {voiceMetrics && !isRecording && (
          <span className="flex items-center gap-1 text-xs font-semibold text-[#047857] bg-[#D1FAE5] border border-[#A7F3D0] px-3 py-1 rounded-full shrink-0 tp-pop">
            <CheckCircle2 className="w-3.5 h-3.5" /> Captured
          </span>
        )}
      </div>

      {/* Live Waveform Canvas */}
      <div
        className="relative rounded-[16px] overflow-hidden mb-4 border border-[#6D4AE0]/18"
        style={{ background: 'rgba(246, 240, 255, 0.85)' }}
      >
        <canvas ref={canvasRef} width={600} height={110} className="w-full h-28 block" />
        {isRecording && (
          <div className="absolute top-2.5 right-3 bg-[#FFE4E6] border border-[#FECDD3] text-[#BE123C] text-xs font-semibold px-3 py-1 rounded-full shadow-xs animate-pulse">
            Recording... {countdown}s
          </div>
        )}
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-[12px] bg-[#FFE4E6] border border-[#FECDD3] text-[#BE123C] text-xs tp-field-enter">
          {error}
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center gap-3">
        {!isRecording ? (
          <div className="flex items-center gap-3">
            <div className="relative inline-flex items-center justify-center">
              <span
                aria-hidden="true"
                className="tp-ring absolute inset-0 rounded-full pointer-events-none"
                style={{ background: '#6D4AE0' }}
              />
              <button
                type="button"
                onClick={startRecording}
                style={{
                  background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)',
                  boxShadow: '0 8px 18px rgba(109, 74, 224, 0.30)',
                }}
                className="relative w-12 h-12 rounded-full flex items-center justify-center text-white hover:brightness-105 active:scale-[0.97] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D4AE0]"
              >
                {voiceMetrics ? <RotateCcw className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
            </div>
            <span className="text-sm font-semibold text-[#2A2150]">
              {voiceMetrics ? 'Re-record Voice' : 'Start 5s Voice Check'}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="relative inline-flex items-center justify-center">
              <span
                aria-hidden="true"
                className="tp-ring absolute inset-0 rounded-full pointer-events-none"
                style={{ background: '#6D4AE0' }}
              />
              <button
                type="button"
                onClick={finishRecording}
                style={{
                  background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)',
                  boxShadow: '0 8px 18px rgba(109, 74, 224, 0.30)',
                }}
                className="relative w-12 h-12 rounded-full flex items-center justify-center text-white hover:brightness-105 active:scale-[0.97] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D4AE0]"
              >
                <Square className="w-4 h-4" />
              </button>
            </div>
            <span className="text-sm font-semibold text-[#BE123C]">Stop Early</span>
          </div>
        )}
      </div>

      {/* Extracted Metrics Preview */}
      {voiceMetrics && !isRecording && (
        <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-[#6D4AE0]/18">
          <div className="bg-white/90 rounded-[12px] p-3 border border-[#6D4AE0]/18">
            <p className="text-[11px] font-medium text-[#5A5280]">Avg Pitch</p>
            <p className="text-base font-bold text-[#2A2150] mt-0.5">{voiceMetrics.avgPitch} Hz</p>
          </div>
          <div className="bg-white/90 rounded-[12px] p-3 border border-[#6D4AE0]/18">
            <p className="text-[11px] font-medium text-[#5A5280]">Pitch Wobble</p>
            <p className="text-base font-bold text-[#2A2150] mt-0.5">±{voiceMetrics.pitchVariance} Hz</p>
          </div>
          <div className="bg-white/90 rounded-[12px] p-3 border border-[#6D4AE0]/18">
            <p className="text-[11px] font-medium text-[#5A5280]">Vocal Strain Score</p>
            <p className="text-base font-bold text-[#6D4AE0] mt-0.5">{voiceMetrics.voiceScore} / 100</p>
          </div>
        </div>
      )}
    </div>
  );
}