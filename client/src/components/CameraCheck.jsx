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
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Camera className="w-5 h-5 text-teal-400" />
            Step 2: Webcam Neck Check
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Align your lower neck inside the guide box in good lighting and capture a snapshot.
          </p>
        </div>
        {cameraResult && (
          <span className="flex items-center gap-1 text-xs font-medium text-teal-400 bg-teal-500/10 border border-teal-500/30 px-2.5 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" /> Captured
          </span>
        )}
      </div>

      {/* Camera / Snapshot Frame */}
      <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 h-56 flex items-center justify-center mb-4">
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
              <div className="w-40 h-28 border-2 border-dashed border-teal-400/80 rounded-xl flex items-end justify-center pb-1">
                <span className="text-[10px] bg-slate-950/80 text-teal-300 px-2 py-0.5 rounded">
                  Align Lower Neck Here
                </span>
              </div>
            </div>
          </>
        ) : snapshot ? (
          <img src={snapshot} alt="Neck check snapshot" className="w-full h-full object-cover" />
        ) : (
          <p className="text-xs text-slate-500">Camera preview will appear here</p>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      {error && (
        <div className="mb-4 p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
          {error}
        </div>
      )}

      {/* Optional Red-Flag Toggle */}
      <label className="flex items-center gap-2.5 text-xs text-slate-300 mb-4 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={swellingNoticed}
          onChange={(e) => handleSwellingToggle(e.target.checked)}
          className="w-4 h-4 accent-teal-500 rounded cursor-pointer"
        />
        <span className="flex items-center gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
          I notice visible neck swelling, tenderness on touch, or difficulty swallowing
        </span>
      </label>

      {/* Controls */}
      <div className="flex items-center gap-3">
        {!isStreaming ? (
          <button
            type="button"
            onClick={startCamera}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm px-4 py-2.5 rounded-lg border border-slate-700 transition cursor-pointer"
          >
            {snapshot ? <RotateCcw className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
            {snapshot ? 'Retake Neck Photo' : 'Open Camera'}
          </button>
        ) : (
          <button
            type="button"
            onClick={captureAndAnalyze}
            className="flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-sm px-4 py-2.5 rounded-lg transition cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            Capture & Screen Neck
          </button>
        )}
      </div>

      {cameraResult && (
        <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-400">{cameraResult.notes}</span>
          <span className="font-bold text-teal-400">
            Visual Score: {cameraResult.cameraScore} / 100
          </span>
        </div>
      )}
    </div>
  );
}