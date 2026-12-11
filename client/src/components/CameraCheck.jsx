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
    <div className="tp-card tp-card-hover p-[26px]">
      <div className="flex items-center justify-between mb-3 gap-2">
        <div>
          <h2 className="text-[18px] font-semibold text-[#2A2150] flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#6D4AE0] shrink-0" />
            Step 2: Webcam Neck Check
          </h2>
          <p className="text-[14px] text-[#5A5280] mt-1">
            Align your lower neck inside the guide box in good lighting and capture a snapshot.
          </p>
        </div>
        {cameraResult && (
          <span className="flex items-center gap-1 text-xs font-semibold text-[#047857] bg-[#D1FAE5] border border-[#A7F3D0] px-3 py-1 rounded-full shrink-0 tp-pop">
            <CheckCircle2 className="w-3.5 h-3.5" /> Captured
          </span>
        )}
      </div>

      {/* Camera / Snapshot Frame */}
      <div
        className="relative rounded-[16px] overflow-hidden h-56 flex items-center justify-center mb-4"
        style={{
          background: 'rgba(246, 240, 255, 0.85)',
          border: '1px dashed #6D4AE0',
        }}
      >
        {/* Decorative Neck/Head Outline + Scan Line */}
        {!snapshot && (
          <>
            <svg
              aria-hidden="true"
              viewBox="0 0 180 140"
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="xMidYMid meet"
            >
              <g fill="none" stroke="#6D4AE0" strokeOpacity="0.22" strokeWidth="2" strokeDasharray="4 4">
                <ellipse cx="90" cy="44" rx="26" ry="30" />
                <path d="M74 72 C74 88 70 100 54 114 L38 126" />
                <path d="M106 72 C106 88 110 100 126 114 L142 126" />
                <path d="M76 92 Q90 102 104 92" />
              </g>
            </svg>
            <div
              aria-hidden="true"
              className="tp-sc pointer-events-none absolute inset-x-0 h-[3px]"
              style={{
                background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)',
                boxShadow: '0 0 14px #6D4AE0',
              }}
            />
          </>
        )}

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
              <div className="w-40 h-28 border-2 border-dashed border-[#6D4AE0]/80 rounded-[16px] flex items-end justify-center pb-1.5">
                <span className="text-[10px] font-semibold bg-white/90 text-[#6D4AE0] px-2.5 py-0.5 rounded-full shadow-xs">
                  Align Lower Neck Here
                </span>
              </div>
            </div>
          </>
        ) : snapshot ? (
          <img src={snapshot} alt="Neck check snapshot" className="w-full h-full object-cover" />
        ) : (
          <p className="relative z-10 text-xs text-[#5A5280] font-medium">Camera preview will appear here</p>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-[12px] bg-[#FFE4E6] border border-[#FECDD3] text-[#BE123C] text-xs tp-field-enter">
          {error}
        </div>
      )}

      {/* Optional Red-Flag Toggle */}
      <label className="flex items-center gap-2.5 text-xs text-[#2A2150] mb-4 cursor-pointer select-none min-h-[44px]">
        <input
          type="checkbox"
          checked={swellingNoticed}
          onChange={(e) => handleSwellingToggle(e.target.checked)}
          className="w-4 h-4 accent-[#6D4AE0] rounded cursor-pointer"
        />
        <span className="flex items-center gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5 text-[#92400E] shrink-0" />
          I notice visible neck swelling, tenderness on touch, or difficulty swallowing
        </span>
      </label>

      {/* Controls */}
      <div className="flex items-center gap-3">
        {!isStreaming ? (
          <button
            type="button"
            onClick={startCamera}
            className="tp-btn-outline flex items-center gap-2 font-semibold text-sm px-4 py-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D4AE0]"
          >
            {snapshot ? <RotateCcw className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
            {snapshot ? 'Retake Neck Photo' : 'Open Camera'}
          </button>
        ) : (
          <button
            type="button"
            onClick={captureAndAnalyze}
            className="tp-btn-outline flex items-center gap-2 font-semibold text-sm px-4 py-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D4AE0]"
          >
            <Camera className="w-4 h-4" />
            Capture & Screen Neck
          </button>
        )}
      </div>

      {cameraResult && (
        <div className="mt-4 pt-4 border-t border-[#6D4AE0]/18 flex items-center justify-between gap-3 text-xs tp-field-enter">
          <span className="text-[#5A5280]">{cameraResult.notes}</span>
          <span className="font-bold text-[#6D4AE0] shrink-0">
            Visual Score: {cameraResult.cameraScore} / 100
          </span>
        </div>
      )}
    </div>
  );
}