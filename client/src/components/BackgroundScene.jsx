function BohrAtom({ width, style, delay = '0s' }) {
  return (
    <svg
      className="tp-bob"
      width={width}
      height={width}
      viewBox="-60 -60 120 120"
      style={{ position: 'absolute', opacity: 0.6, animationDelay: delay, ...style }}
      aria-hidden="true"
    >
      <g transform="rotate(0)">
        <ellipse rx="50" ry="18" fill="none" stroke="#8B6CF6" strokeOpacity=".5" strokeWidth="1.6" />
        <circle r="3.6" fill="#E879B9" className="tp-smil-dot">
          <animateMotion dur="3.6s" repeatCount="indefinite" path="M-50 0a50 18 0 1 0 100 0a50 18 0 1 0 -100 0" />
        </circle>
        <circle cx="50" cy="0" r="3.6" fill="#E879B9" className="tp-smil-static" />
      </g>
      <g transform="rotate(60)">
        <ellipse rx="50" ry="18" fill="none" stroke="#8B6CF6" strokeOpacity=".5" strokeWidth="1.6" />
        <circle r="3.6" fill="#E879B9" className="tp-smil-dot">
          <animateMotion dur="4.6s" repeatCount="indefinite" path="M-50 0a50 18 0 1 0 100 0a50 18 0 1 0 -100 0" />
        </circle>
        <circle cx="50" cy="0" r="3.6" fill="#E879B9" className="tp-smil-static" />
      </g>
      <g transform="rotate(120)">
        <ellipse rx="50" ry="18" fill="none" stroke="#8B6CF6" strokeOpacity=".5" strokeWidth="1.6" />
        <circle r="3.6" fill="#E879B9" className="tp-smil-dot">
          <animateMotion dur="5.8s" repeatCount="indefinite" path="M-50 0a50 18 0 1 0 100 0a50 18 0 1 0 -100 0" />
        </circle>
        <circle cx="50" cy="0" r="3.6" fill="#E879B9" className="tp-smil-static" />
      </g>
      <circle r="7" fill="#8B6CF6" fillOpacity=".85" />
      <circle r="2.5" cx="-2" cy="-2" fill="#fff" fillOpacity=".8" />
    </svg>
  );
}

export default function BackgroundScene({ variant = 'app' }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      {/* Shared gradient defs (used by Hero visual and BackgroundScene) */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <linearGradient id="yg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="120" y2="120">
            <stop offset="0" stopColor="#8B6CF6" />
            <stop offset="1" stopColor="#E879B9" />
          </linearGradient>
          <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8B6CF6" stopOpacity=".6" />
            <stop offset="1" stopColor="#E879B9" stopOpacity=".35" />
          </linearGradient>
        </defs>
      </svg>

      {/* Three floating gradient orbs */}
      <div
        className="tp-o tp-o1"
        style={{ width: 480, height: 480, left: -100, top: -140, background: '#D7B8FF' }}
      />
      <div
        className="tp-o tp-o2"
        style={{ width: 540, height: 540, right: -140, top: 80, background: '#FFC2D6' }}
      />
      <div
        className="tp-o tp-o3"
        style={{ width: 420, height: 420, left: '33.33%', bottom: -220, background: '#FFD9A8' }}
      />

      {/* Scrolling DNA Double Helix (hidden below 1024px) */}
      <svg
        width="60"
        height="900"
        viewBox="0 0 60 900"
        className="hidden lg:block"
        style={{ position: 'absolute', left: 0, top: 0, height: '100%', opacity: 0.45 }}
        aria-hidden="true"
      >
        <defs>
          <pattern id="hx" width="60" height="240" patternUnits="userSpaceOnUse">
            <line x1="30.0" y1="10" x2="30.0" y2="10" stroke="#8B6CF6" strokeOpacity="0.60" strokeWidth="1.5" />
            <circle cx="30.0" cy="10" r="4.6" fill="#8B6CF6" fillOpacity=".7" />
            <circle cx="30.0" cy="10" r="3.0" fill="#E879B9" fillOpacity=".7" />
            <line x1="40.0" y1="30" x2="20.0" y2="30" stroke="#8B6CF6" strokeOpacity="0.55" strokeWidth="1.5" />
            <circle cx="40.0" cy="30" r="4.5" fill="#8B6CF6" fillOpacity=".7" />
            <circle cx="20.0" cy="30" r="3.1" fill="#E879B9" fillOpacity=".7" />
            <line x1="47.3" y1="50" x2="12.7" y2="50" stroke="#8B6CF6" strokeOpacity="0.43" strokeWidth="1.5" />
            <circle cx="47.3" cy="50" r="4.2" fill="#8B6CF6" fillOpacity=".7" />
            <circle cx="12.7" cy="50" r="3.4" fill="#E879B9" fillOpacity=".7" />
            <line x1="50.0" y1="70" x2="10.0" y2="70" stroke="#8B6CF6" strokeOpacity="0.25" strokeWidth="1.5" />
            <circle cx="50.0" cy="70" r="3.8" fill="#8B6CF6" fillOpacity=".7" />
            <circle cx="10.0" cy="70" r="3.8" fill="#E879B9" fillOpacity=".7" />
            <line x1="47.3" y1="90" x2="12.7" y2="90" stroke="#8B6CF6" strokeOpacity="0.42" strokeWidth="1.5" />
            <circle cx="47.3" cy="90" r="3.4" fill="#8B6CF6" fillOpacity=".7" />
            <circle cx="12.7" cy="90" r="4.2" fill="#E879B9" fillOpacity=".7" />
            <line x1="40.0" y1="110" x2="20.0" y2="110" stroke="#8B6CF6" strokeOpacity="0.55" strokeWidth="1.5" />
            <circle cx="40.0" cy="110" r="3.1" fill="#8B6CF6" fillOpacity=".7" />
            <circle cx="20.0" cy="110" r="4.5" fill="#E879B9" fillOpacity=".7" />
            <line x1="30.0" y1="130" x2="30.0" y2="130" stroke="#8B6CF6" strokeOpacity="0.60" strokeWidth="1.5" />
            <circle cx="30.0" cy="130" r="3.0" fill="#8B6CF6" fillOpacity=".7" />
            <circle cx="30.0" cy="130" r="4.6" fill="#E879B9" fillOpacity=".7" />
            <line x1="20.0" y1="150" x2="40.0" y2="150" stroke="#8B6CF6" strokeOpacity="0.55" strokeWidth="1.5" />
            <circle cx="20.0" cy="150" r="3.1" fill="#8B6CF6" fillOpacity=".7" />
            <circle cx="40.0" cy="150" r="4.5" fill="#E879B9" fillOpacity=".7" />
            <line x1="12.7" y1="170" x2="47.3" y2="170" stroke="#8B6CF6" strokeOpacity="0.43" strokeWidth="1.5" />
            <circle cx="12.7" cy="170" r="3.4" fill="#8B6CF6" fillOpacity=".7" />
            <circle cx="47.3" cy="170" r="4.2" fill="#E879B9" fillOpacity=".7" />
            <line x1="10.0" y1="190" x2="50.0" y2="190" stroke="#8B6CF6" strokeOpacity="0.25" strokeWidth="1.5" />
            <circle cx="10.0" cy="190" r="3.8" fill="#8B6CF6" fillOpacity=".7" />
            <circle cx="50.0" cy="190" r="3.8" fill="#E879B9" fillOpacity=".7" />
            <line x1="12.7" y1="210" x2="47.3" y2="210" stroke="#8B6CF6" strokeOpacity="0.43" strokeWidth="1.5" />
            <circle cx="12.7" cy="210" r="4.2" fill="#8B6CF6" fillOpacity=".7" />
            <circle cx="47.3" cy="210" r="3.4" fill="#E879B9" fillOpacity=".7" />
            <line x1="20.0" y1="230" x2="40.0" y2="230" stroke="#8B6CF6" strokeOpacity="0.55" strokeWidth="1.5" />
            <circle cx="20.0" cy="230" r="4.5" fill="#8B6CF6" fillOpacity=".7" />
            <circle cx="40.0" cy="230" r="3.1" fill="#E879B9" fillOpacity=".7" />
          </pattern>
        </defs>
        <rect className="tp-helix" width="60" height="1500" fill="url(#hx)" />
      </svg>

      {/* T4 Hormone Molecule (hidden below 1024px) */}
      <svg
        className="tp-bob hidden lg:block"
        width="230"
        height="104"
        viewBox="0 0 200 90"
        style={{ position: 'absolute', left: '4.86%', top: '47.78%', opacity: 0.55 }}
        aria-hidden="true"
      >
        <g fill="none" stroke="#8B6CF6" strokeWidth="2" strokeLinejoin="round">
          <polygon points="64.0,36.0 52.0,56.8 28.0,56.8 16.0,36.0 28.0,15.2 52.0,15.2" />
          <polygon points="136.0,36.0 124.0,56.8 100.0,56.8 88.0,36.0 100.0,15.2 124.0,15.2" />
          <path d="M64 36h6M82 36h6" />
          <circle cx="76" cy="36" r="5" />
          <path d="M136 36l14-13 14 13 14-13" />
          <path d="M28 57l-7 19M52 57l9 19M100 57l-7 19M124 57l9 19" />
        </g>
        <circle cx="61" cy="76" r="7" fill="#8B6CF6" fillOpacity=".6" />
        <text x="61" y="79" fontSize="9" textAnchor="middle" fill="#fff" fontFamily="sans-serif">
          I
        </text>
        <circle cx="19" cy="76" r="7" fill="#8B6CF6" fillOpacity=".6" />
        <text x="19" y="79" fontSize="9" textAnchor="middle" fill="#fff" fontFamily="sans-serif">
          I
        </text>
        <circle cx="133" cy="76" r="7" fill="#8B6CF6" fillOpacity=".6" />
        <text x="133" y="79" fontSize="9" textAnchor="middle" fill="#fff" fontFamily="sans-serif">
          I
        </text>
        <circle cx="91" cy="76" r="7" fill="#8B6CF6" fillOpacity=".6" />
        <text x="91" y="79" fontSize="9" textAnchor="middle" fill="#fff" fontFamily="sans-serif">
          I
        </text>
      </svg>

      {/* Water Molecule (hidden below 1024px) */}
      <svg
        className="tp-bob hidden lg:block"
        width="90"
        height="70"
        viewBox="0 0 90 70"
        style={{ position: 'absolute', left: '70.14%', top: '4.44%', opacity: 0.55, animationDelay: '-3s' }}
        aria-hidden="true"
      >
        <g stroke="#8B6CF6" strokeWidth="2">
          <path d="M45 30L18 52M45 30L72 52" />
        </g>
        <circle cx="45" cy="28" r="14" fill="#E879B9" fillOpacity=".55" />
        <circle cx="16" cy="54" r="8" fill="#8B6CF6" fillOpacity=".6" />
        <circle cx="74" cy="54" r="8" fill="#8B6CF6" fillOpacity=".6" />
      </svg>

      {/* Bohr Atoms */}
      <BohrAtom width={130} style={{ right: '5.55%', top: '7.78%' }} delay="0s" />
      <BohrAtom width={100} style={{ left: '10.42%', top: '25.56%' }} delay="-2s" />
      <BohrAtom width={80} style={{ left: '44.44%', top: '2.67%' }} delay="-4s" />
      <BohrAtom width={110} style={{ right: '5.55%', top: '62.22%' }} delay="-1s" />

      {/* Four Yoga Postures (hidden below 1024px) */}
      {/* 1. Vrikshasana / Tree */}
      <div
        className="tp-yg hidden lg:block"
        style={{ position: 'absolute', left: '4.86%', top: '71.11%', width: 150, height: 150, animationDelay: '-1s' }}
      >
        <div
          className="tp-hl"
          style={{
            position: 'absolute',
            inset: '6%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(215,184,255,.6), transparent 70%)',
          }}
        />
        <svg
          viewBox="0 0 120 120"
          width="150"
          height="150"
          style={{ position: 'relative', opacity: 0.42 }}
          fill="none"
          stroke="url(#yg)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="60" cy="28" r="9" />
          <path d="M60 39V74M60 42L44 14M60 42L76 14M44 14L60 2L76 14M60 74V114M60 74L86 90L62 98" />
        </svg>
      </div>

      {/* 2. Bhujangasana / Cobra */}
      <div
        className="tp-yg hidden lg:block"
        style={{ position: 'absolute', left: '29.17%', top: '81.11%', width: 150, height: 150, animationDelay: '-4s' }}
      >
        <div
          className="tp-hl"
          style={{
            position: 'absolute',
            inset: '6%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(215,184,255,.6), transparent 70%)',
          }}
        />
        <svg
          viewBox="0 0 120 120"
          width="150"
          height="150"
          style={{ position: 'relative', opacity: 0.42 }}
          fill="none"
          stroke="url(#yg)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="94" cy="38" r="9" />
          <path d="M14 104H112" strokeWidth="2" opacity=".5" />
          <path d="M18 100L62 98Q84 94 90 50M70 98L78 70" />
        </svg>
      </div>

      {/* 3. Sarvangasana / Shoulder Stand */}
      <div
        className="tp-yg hidden lg:block"
        style={{ position: 'absolute', left: '72.22%', top: '80%', width: 150, height: 150, animationDelay: '-2s' }}
      >
        <div
          className="tp-hl"
          style={{
            position: 'absolute',
            inset: '6%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(215,184,255,.6), transparent 70%)',
          }}
        />
        <svg
          viewBox="0 0 120 120"
          width="150"
          height="150"
          style={{ position: 'relative', opacity: 0.42 }}
          fill="none"
          stroke="url(#yg)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="24" cy="96" r="8" />
          <path d="M12 108H112" strokeWidth="2" opacity=".5" />
          <path d="M34 104L56 92L62 20M44 102L52 94M62 20L68 12" />
        </svg>
      </div>

      {/* 4. Padmasana / Lotus */}
      <div
        className="tp-yg hidden lg:block"
        style={{ position: 'absolute', right: '1.39%', top: '42.22%', width: 120, height: 120, animationDelay: '-5s' }}
      >
        <div
          className="tp-hl"
          style={{
            position: 'absolute',
            inset: '6%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(215,184,255,.6), transparent 70%)',
          }}
        />
        <svg
          viewBox="0 0 120 120"
          width="120"
          height="120"
          style={{ position: 'relative', opacity: 0.38 }}
          fill="none"
          stroke="url(#yg)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="60" cy="24" r="10" />
          <path d="M60 36V76M60 46L32 68M60 46L88 68M60 80L22 94L48 100M60 80L98 94L72 100" />
          <circle cx="30" cy="70" r="3.5" />
          <circle cx="90" cy="70" r="3.5" />
          <path d="M12 106H108" strokeWidth="2" opacity=".5" />
        </svg>
      </div>

      {/* Logged-in App Organ & ECG Accent */}
      {variant !== 'landing' && (
        <>
          <svg
            className="tp-br"
            width="340"
            height="306"
            viewBox="0 0 200 180"
            style={{
              position: 'absolute',
              right: '-20px',
              top: '-46px',
              width: 'clamp(220px, 28vw, 340px)',
              height: 'auto',
              opacity: 0.45,
              overflow: 'visible',
            }}
            aria-hidden="true"
          >
            <circle className="tp-sec" cx="100" cy="90" r="34" fill="none" stroke="#8B6CF6" strokeWidth="2" />
            <circle
              className="tp-sec"
              cx="100"
              cy="90"
              r="34"
              fill="none"
              stroke="#E879B9"
              strokeWidth="2"
              style={{ animationDelay: '-2s' }}
            />
            <ellipse
              cx="62"
              cy="90"
              rx="26"
              ry="58"
              transform="rotate(-10 62 90)"
              fill="url(#tg)"
              stroke="#8B6CF6"
              strokeOpacity=".7"
              strokeWidth="2"
            />
            <ellipse
              cx="138"
              cy="90"
              rx="26"
              ry="58"
              transform="rotate(10 138 90)"
              fill="url(#tg)"
              stroke="#8B6CF6"
              strokeOpacity=".7"
              strokeWidth="2"
            />
            <rect
              x="76"
              y="84"
              width="48"
              height="16"
              rx="8"
              fill="url(#tg)"
              stroke="#8B6CF6"
              strokeOpacity=".7"
              strokeWidth="2"
            />
          </svg>

          <svg
            width="1200"
            height="80"
            viewBox="0 0 1200 80"
            preserveAspectRatio="none"
            style={{ position: 'absolute', left: 0, bottom: '10%', width: '100%', height: 80, opacity: 0.45 }}
            aria-hidden="true"
          >
            <path
              className="tp-ecg"
              pathLength="1200"
              d="M0 40H180l12-10 12 10H290l10-8 10 8h24l8-34 14 66 10-48 10 16H560l12-10 12 10H700l10-8 10 8h24l8-34 14 66 10-48 10 16H1200"
              fill="none"
              stroke="#E879B9"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </>
      )}

      {/* Rising Cells */}
      <div
        className="tp-cell"
        style={{
          left: '7.64%',
          bottom: -40,
          width: 14,
          height: 14,
          animationDuration: '18s',
          animationDelay: '-0.0s',
          background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,.95), #8B6CF6)',
        }}
      />
      <div
        className="tp-cell"
        style={{
          left: '18.06%',
          bottom: -40,
          width: 22,
          height: 22,
          animationDuration: '24s',
          animationDelay: '-3.1s',
          background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,.95), #E879B9)',
        }}
      />
      <div
        className="tp-cell"
        style={{
          left: '29.17%',
          bottom: -40,
          width: 10,
          height: 10,
          animationDuration: '16s',
          animationDelay: '-6.2s',
          background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,.95), #8B6CF6)',
        }}
      />
      <div
        className="tp-cell"
        style={{
          left: '38.89%',
          bottom: -40,
          width: 18,
          height: 18,
          animationDuration: '28s',
          animationDelay: '-9.3s',
          background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,.95), #E879B9)',
        }}
      />
      <div
        className="tp-cell"
        style={{
          left: '48.61%',
          bottom: -40,
          width: 26,
          height: 26,
          animationDuration: '22s',
          animationDelay: '-12.4s',
          background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,.95), #8B6CF6)',
        }}
      />
      <div
        className="tp-cell"
        style={{
          left: '56.94%',
          bottom: -40,
          width: 12,
          height: 12,
          animationDuration: '19s',
          animationDelay: '-15.5s',
          background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,.95), #E879B9)',
        }}
      />
      <div
        className="tp-cell"
        style={{
          left: '66.67%',
          bottom: -40,
          width: 20,
          height: 20,
          animationDuration: '26s',
          animationDelay: '-18.6s',
          background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,.95), #8B6CF6)',
        }}
      />
      <div
        className="tp-cell"
        style={{
          left: '75.00%',
          bottom: -40,
          width: 16,
          height: 16,
          animationDuration: '17s',
          animationDelay: '-21.7s',
          background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,.95), #E879B9)',
        }}
      />
      <div
        className="tp-cell"
        style={{
          left: '84.72%',
          bottom: -40,
          width: 24,
          height: 24,
          animationDuration: '25s',
          animationDelay: '-24.8s',
          background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,.95), #8B6CF6)',
        }}
      />
      <div
        className="tp-cell"
        style={{
          left: '93.06%',
          bottom: -40,
          width: 12,
          height: 12,
          animationDuration: '21s',
          animationDelay: '-27.9s',
          background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,.95), #E879B9)',
        }}
      />
    </div>
  );
}
