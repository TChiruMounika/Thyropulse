import { useState, useRef, useEffect } from 'react';
import { Camera, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function CameraCheck({ onCameraComplete, cameraResult }) {
  const [isStreaming, setIsStreaming] = useState(false);
  const [snapshot, setSnapshot] = useState(null);
  const [swellingNoticed, setSwellingNoticed] = useState(false);
  const [error, setError] = useState('');

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsStreaming(false);
  };

  const startCamera = async () => {
    setError('');
    setSnapshot(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 480, height: 360 },
      });
      streamRef.current = stream;
      setIsStreaming(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);
    } catch (err) {
      setError('Camera access denied. Please allow webcam permissions and try again.');
    }
  };

  const captureAndAnalyze = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 320;
    canvas.height = 240;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
    setSnapshot(dataUrl);
    stopCamera();

    // Lightweight symmetry check on the lower-center neck region
    const roiX = 80;
    const roiY = 100;
    const roiW = 160;
    const roiH = 100;
    const imgData = ctx.getImageData(roiX, roiY, roiW, roiH).data;

    let leftSum = 0;
    let rightSum = 0;
    const halfW = roiW / 2;

    for (let y = 0; y < roiH; y++) {
      for (let x = 0; x < roiW; x++) {
        const idx = (y * roiW + x) * 4;
        const brightness = (imgData[idx] + imgData[idx + 1] + imgData[idx + 2]) / 3;
        if (x < halfW) leftSum += brightness;
        else rightSum += brightness;
      }
    }

    const avgLeft = leftSum / (halfW * roiH);
    const avgRight = rightSum / (halfW * roiH);
    const asymmetryDiff = Math.abs(avgLeft - avgRight);

    // Map asymmetry (0–40 brightness diff) into a 0–75 base score; swelling toggle adds 30
    const symmetryScore = Math.min(75, Math.round((asymmetryDiff / 40) * 75));
    const cameraScore = Math.min(100, symmetryScore + (swellingNoticed ? 30 : 0));

    const notes = swellingNoticed
      ? 'Visible lower-neck swelling or tenderness flagged by user.'
      : asymmetryDiff > 22
      ? 'Slight lower-neck contour asymmetry detected in frame.'
      : 'Lower-neck contour appears symmetrical.';

    onCameraComplete({
      swellingDetected: swellingNoticed || cameraScore >= 75,
      cameraScore,
      notes,
    });
  };

  const handleSwellingToggle = (checked) => {
    setSwellingNoticed(checked);
    if (cameraResult) {
      const updatedScore = checked
        ? Math.min(100, cameraResult.cameraScore + 30)
        : Math.max(0, cameraResult.cameraScore - 30);
      onCameraComplete({
        ...cameraResult,
        swellingDetected: checked || updatedScore >= 75,
        cameraScore: updatedScore,
        notes: checked
          ? 'Visible lower-neck swelling or tenderness flagged by user.'
          : 'Lower-neck contour appears symmetrical.',
      });
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-teal-500/12 rounded-3xl p-6 shadow-[var(--shadow-glass)] card-hover">
      <div className="flex items-center justify-between mb-3 gap-2">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900 flex items-center gap-2.5">
            <span className="p-1.5 rounded-xl bg-teal-50 border border-teal-100 text-teal-600">
              <Camera className="w-4 h-4" />
            </span>
            Step 2: Webcam Neck Check
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Align your lower neck inside the guide box in good lighting and capture a snapshot.
          </p>
        </div>
        {cameraResult && (
          <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full shrink-0 animate-badge-pop">
            <CheckCircle2 className="w-3.5 h-3.5" /> Captured
          </span>
        )}
      </div>

      {/* Camera / Snapshot Frame */}
      <div className="relative rounded-2xl overflow-hidden border border-teal-200/80 bg-gradient-to-br from-teal-50/70 via-white to-sky-50/70 h-56 flex items-center justify-center mb-4 shadow-inner">
        {isStreaming ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            {/* Neck Alignment Guide Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="relative overflow-hidden w-40 h-28 border-2 border-dashed border-teal-400/90 rounded-2xl flex items-end justify-center pb-1.5 shadow-[0_0_24px_rgba(20,184,166,0.28)]">
                <div
                  aria-hidden="true"
                  className="animate-scan-line absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-transparent shadow-[0_0_8px_rgba(45,212,191,0.9)]"
                />
                <span className="relative text-[10px] font-semibold bg-white/90 backdrop-blur-xs text-teal-700 px-2.5 py-0.5 rounded-full shadow-xs">
                  Align Lower Neck Here
                </span>
              </div>
            </div>
          </>
        ) : snapshot ? (
          <img src={snapshot} alt="Neck check snapshot" className="w-full h-full object-cover" />
        ) : (
          <p className="text-xs text-slate-500 font-medium">Camera preview will appear here</p>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs animate-field-enter">
          {error}
        </div>
      )}

      {/* Optional Red-Flag Toggle */}
      <label className="flex items-center gap-2.5 text-xs text-slate-700 mb-4 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={swellingNoticed}
          onChange={(e) => handleSwellingToggle(e.target.checked)}
          className="w-4 h-4 accent-teal-600 rounded cursor-pointer"
        />
        <span className="flex items-center gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          I notice visible neck swelling, tenderness on touch, or difficulty swallowing
        </span>
      </label>

      {/* Controls */}
      <div className="flex items-center gap-3">
        {!isStreaming ? (
          <button
            type="button"
            onClick={startCamera}
            className="flex items-center gap-2 bg-white hover:bg-teal-50/80 text-teal-700 font-semibold text-sm px-5 py-2.5 rounded-xl border border-teal-200 hover:border-teal-300 shadow-2xs hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/20"
          >
            {snapshot ? <RotateCcw className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
            {snapshot ? 'Retake Neck Photo' : 'Open Camera'}
          </button>
        ) : (
          <button
            type="button"
            onClick={captureAndAnalyze}
            className="btn-shimmer flex items-center gap-2 bg-gradient-to-r from-teal-500 via-cyan-500 to-sky-500 hover:from-teal-400 hover:via-cyan-400 hover:to-sky-400 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-[var(--shadow-primary-btn)] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/30"
          >
            <Camera className="w-4 h-4" />
            Capture & Screen Neck
          </button>
        )}
      </div>

      {cameraResult && (
        <div className="mt-4 pt-4 border-t border-teal-100 flex items-center justify-between gap-3 text-xs animate-field-enter">
          <span className="text-slate-600">{cameraResult.notes}</span>
          <span className="font-bold text-teal-700 shrink-0">
            Visual Score: {cameraResult.cameraScore} / 100
          </span>
        </div>
      )}
    </div>
  );
}