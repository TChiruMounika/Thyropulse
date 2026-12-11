export default function BackgroundScene() {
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
      {/* (a) Three floating gradient orbs */}
      <div
        className="tp-o tp-o1"
        style={{
          width: 420,
          height: 420,
          left: -80,
          top: -120,
          background: '#D7B8FF',
        }}
      />
      <div
        className="tp-o tp-o2"
        style={{
          width: 480,
          height: 480,
          right: -120,
          top: 60,
          background: '#FFC2D6',
        }}
      />
      <div
        className="tp-o tp-o3"
        style={{
          width: 380,
          height: 380,
          left: '31.67%',
          bottom: -200,
          background: '#FFD9A8',
        }}
      />

      {/* (b) Biology layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {/* DNA Helix (hidden below 768px) */}
        <svg
          width="60"
          height="700"
          viewBox="0 0 60 700"
          className="hidden md:block"
          style={{ position: 'absolute', left: 0, top: 0, opacity: 0.45 }}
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
          <rect className="tp-helix" x="0" y="0" width="60" height="1200" fill="url(#hx)" />
        </svg>

        {/* Thyroid Gland with Secretion Rings */}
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
            opacity: 0.55,
            overflow: 'visible',
          }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8B6CF6" stopOpacity=".6" />
              <stop offset="1" stopColor="#E879B9" stopOpacity=".35" />
            </linearGradient>
          </defs>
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
          <g fill="none" stroke="#8B6CF6" strokeOpacity=".5" strokeWidth="2">
            <rect x="88" y="6" width="24" height="168" rx="10" />
            <path d="M88 26h24" />
            <path d="M88 42h24" />
            <path d="M88 58h24" />
            <path d="M88 74h24" />
            <path d="M88 90h24" />
            <path d="M88 106h24" />
            <path d="M88 122h24" />
            <path d="M88 138h24" />
            <path d="M88 154h24" />
          </g>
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

        {/* T4 Hormone Molecule (hidden below 768px) */}
        <svg
          className="tp-bob hidden md:block"
          width="220"
          height="100"
          viewBox="0 0 200 90"
          style={{ position: 'absolute', right: '2.83%', bottom: '8%', opacity: 0.55 }}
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

        {/* ECG Heartbeat Line */}
        <svg
          width="1200"
          height="80"
          viewBox="0 0 1200 80"
          preserveAspectRatio="none"
          style={{ position: 'absolute', left: 0, bottom: '10%', width: '100%', height: 80, opacity: 0.5 }}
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

        {/* Rising Cells */}
        <div
          className="tp-cell"
          style={{
            left: '7.5%',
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
            left: '17.5%',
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
            left: '27.5%',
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
            left: '39.17%',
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
            left: '50%',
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
            left: '61.67%',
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
            left: '71.67%',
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
            left: '81.67%',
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
            left: '90.83%',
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
            left: '95.83%',
            bottom: -40,
            width: 12,
            height: 12,
            animationDuration: '21s',
            animationDelay: '-27.9s',
            background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,.95), #E879B9)',
          }}
        />
      </div>
    </div>
  );
}
