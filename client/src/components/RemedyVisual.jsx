const PHASES_BY_SCENE = {
  shankh: [
    { step: 'Step 1', caption: 'Wrap the thumb' },
    { step: 'Step 2', caption: 'Touch the middle finger' },
    { step: 'Step 3', caption: 'Hold and breathe' },
  ],
  udana: [
    { step: 'Step 1', caption: 'Fingers to thumb' },
    { step: 'Step 2', caption: 'Little finger straight' },
    { step: 'Step 3', caption: 'Rest and breathe' },
  ],
  hydration: [
    { step: 'Step 1', caption: 'Sip slowly' },
    { step: 'Step 2', caption: 'No cold drinks' },
  ],
  gargle: [
    { step: 'Step 1', caption: 'Salt water gargle' },
    { step: 'Step 2', caption: 'Ginger-tulsi tea' },
  ],
  steam: [
    { step: 'Step 1', caption: 'Inhale warm steam' },
    { step: 'Step 2', caption: 'Do not talk' },
    { step: 'Step 3', caption: 'Warm compress' },
  ],
  clinic: [
    { step: 'Step 1', caption: 'See a specialist' },
    { step: 'Step 2', caption: 'If it lasts 3 days' },
  ],
  breathing: [
    { step: 'Step 1', caption: 'Breathe in' },
    { step: 'Step 2', caption: 'Breathe out' },
  ],
};

function getSceneKey(remedy) {
  const title = (remedy?.title || '').toLowerCase();
  const category = remedy?.category || '';

  if (title.includes('shankh') || title.includes('conch')) return 'shankh';
  if (title.includes('udana')) return 'udana';
  if (title.includes('water') && (title.includes('lukewarm') || title.includes('hydration'))) {
    return 'hydration';
  }
  if (title.includes('gargle') || title.includes('ginger') || title.includes('tulsi')) {
    return 'gargle';
  }
  if (title.includes('steam') || title.includes('vocal rest')) return 'steam';
  if (category === 'Medical Alert') return 'clinic';
  return 'breathing';
}

function PhaseOverlays({ phases }) {
  const isThree = phases.length === 3;
  const cls = isThree ? ['tp-p3-1', 'tp-p3-2', 'tp-p3-3'] : ['tp-p2-1', 'tp-p2-2'];

  return (
    <>
      {/* Top-left Step Chip */}
      <div className="absolute top-2.5 left-2.5 h-6 min-w-[64px] pointer-events-none">
        {phases.map((p, idx) => {
          const isFinal = idx === phases.length - 1;
          return (
            <span
              key={p.step}
              className={`${cls[idx]} ${
                isFinal ? 'tp-rm-final' : 'tp-rm-hide'
              } absolute inset-0 inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[11px] font-bold text-[#6D4AE0] bg-white/90 border border-[#6D4AE0]/20 shadow-xs whitespace-nowrap`}
            >
              {p.step}
            </span>
          );
        })}
      </div>

      {/* Bottom-center Caption */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 h-6 w-[210px] pointer-events-none">
        {phases.map((p, idx) => {
          const isFinal = idx === phases.length - 1;
          return (
            <span
              key={p.caption}
              className={`${cls[idx]} ${
                isFinal ? 'tp-rm-final' : 'tp-rm-hide'
              } absolute inset-0 inline-flex items-center justify-center px-3 py-0.5 rounded-full text-[11px] font-semibold text-[#2A2150] bg-white/85 border border-[#6D4AE0]/15 shadow-xs whitespace-nowrap`}
            >
              {p.caption}
            </span>
          );
        })}
      </div>
    </>
  );
}

function ShankhScene() {
  return (
    <svg viewBox="0 0 320 180" className="relative z-10 w-full h-full" aria-hidden="true">
      {/* Heart-level outline in Phase 3 */}
      <g className="tp-p3-3 tp-rm-final">
        <path
          d="M160 118 C142 104 128 88 128 74 C128 62 138 54 148 54 C155 54 159 58 160 62 C161 58 165 54 172 54 C182 54 192 62 192 74 C192 88 178 104 160 118 Z"
          fill="none"
          stroke="#E879B9"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
      </g>

      <g className="tp-sk-hands">
        {/* Left Hand (fist with upright thumb + extending middle finger) */}
        <g>
          {/* Left Thumb upright */}
          <rect x="132" y="48" width="16" height="44" rx="8" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
          {/* Left Middle Finger extending in Phase 2 */}
          <g className="tp-sk-mid">
            <rect x="115" y="44" width="14" height="42" rx="7" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
          </g>
          {/* Left Palm / Fist */}
          <rect x="96" y="76" width="52" height="58" rx="18" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
          {/* Curled fingers on left fist */}
          <rect x="98" y="80" width="12" height="22" rx="6" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
          <rect x="111" y="82" width="12" height="22" rx="6" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        </g>

        {/* Right Hand sliding in and wrapping left thumb */}
        <g className="tp-sk-rhand">
          {/* Right Palm */}
          <rect x="150" y="74" width="54" height="58" rx="18" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
          {/* Four wrapping fingers */}
          <g className="tp-sk-fingers">
            <rect x="128" y="56" width="38" height="11" rx="5.5" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
            <rect x="126" y="68" width="40" height="11" rx="5.5" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
            <rect x="127" y="80" width="39" height="11" rx="5.5" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
            <rect x="130" y="92" width="36" height="10" rx="5" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
          </g>
          {/* Right Thumb rotating to touch left middle finger tip */}
          <g className="tp-sk-rthumb">
            <rect x="121" y="42" width="36" height="13" rx="6.5" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
          </g>
        </g>

        {/* Fingertip Touch Glow */}
        <g className="tp-p3-2 tp-rm-hide">
          <circle cx="122" cy="48" r="10" fill="#8B6CF6" className="tp-touch-glow" />
        </g>
        <g className="tp-p3-3 tp-rm-final">
          <circle cx="122" cy="48" r="9" fill="#E879B9" className="tp-touch-glow" />
        </g>
      </g>
    </svg>
  );
}

function UdanaScene() {
  return (
    <svg viewBox="0 0 320 180" className="relative z-10 w-full h-full" aria-hidden="true">
      {/* Phase 1 & 2: Close-up palm-up hand */}
      <g className="tp-p3-1 tp-rm-hide">
        {/* Hand */}
        <rect x="130" y="84" width="60" height="58" rx="18" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        {/* Thumb */}
        <rect x="174" y="64" width="14" height="36" rx="7" transform="rotate(-24 181 94)" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        {/* Index, Middle, Ring curling in with 0.3s stagger */}
        <g className="tp-ud-f1">
          <rect x="166" y="40" width="12" height="48" rx="6" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        </g>
        <g className="tp-ud-f2">
          <rect x="150" y="34" width="12" height="52" rx="6" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        </g>
        <g className="tp-ud-f3">
          <rect x="134" y="40" width="12" height="48" rx="6" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        </g>
        {/* Little finger straight */}
        <rect x="118" y="48" width="11" height="44" rx="5.5" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        <circle cx="182" cy="70" r="10" fill="#8B6CF6" className="tp-touch-glow" />
      </g>

      {/* Phase 2: Little finger straight guide */}
      <g className="tp-p3-2 tp-rm-hide">
        <rect x="130" y="84" width="60" height="58" rx="18" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        <rect x="174" y="64" width="14" height="36" rx="7" transform="rotate(-24 181 94)" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        <rect x="166" y="60" width="12" height="32" rx="6" transform="rotate(34 172 88)" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        <rect x="154" y="58" width="12" height="34" rx="6" transform="rotate(34 160 88)" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        <rect x="142" y="62" width="12" height="32" rx="6" transform="rotate(34 148 88)" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        <rect x="118" y="46" width="11" height="46" rx="5.5" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        <line x1="112" y1="44" x2="112" y2="94" stroke="#6D4AE0" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="112" cy="44" r="7" fill="#6D4AE0" className="tp-touch-glow" />
        <circle cx="182" cy="70" r="9" fill="#8B6CF6" className="tp-touch-glow" />
      </g>

      {/* Phase 3 (also reduced-motion final): Two mirrored hands resting on knees */}
      <g className="tp-p3-3 tp-rm-final">
        {/* Soft rounded knee shapes */}
        <rect x="64" y="96" width="76" height="44" rx="22" fill="#EDE7FF" stroke="#8B6CF6" strokeOpacity="0.4" strokeWidth="1.5" />
        <rect x="180" y="96" width="76" height="44" rx="22" fill="#EDE7FF" stroke="#8B6CF6" strokeOpacity="0.4" strokeWidth="1.5" />
        {/* Left hand */}
        <rect x="82" y="76" width="40" height="36" rx="14" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        <rect x="74" y="52" width="9" height="30" rx="4.5" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        <circle cx="116" cy="72" r="8" fill="#8B6CF6" className="tp-touch-glow" />
        {/* Right hand */}
        <rect x="198" y="76" width="40" height="36" rx="14" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        <rect x="237" y="52" width="9" height="30" rx="4.5" fill="#F7D6C4" stroke="#D9A98F" strokeWidth="1.5" />
        <circle cx="204" cy="72" r="8" fill="#E879B9" className="tp-touch-glow" />
      </g>
    </svg>
  );
}

function HydrationScene() {
  return (
    <svg viewBox="0 0 320 180" className="relative z-10 w-full h-full" aria-hidden="true">
      {/* Phase 1: Warm water glass tilting toward head profile */}
      <g className="tp-p2-1 tp-rm-final">
        {/* Head Profile Outline */}
        <path
          d="M110 48 C126 48 136 60 136 74 C136 82 142 86 144 90 C145 92 140 94 137 95 C137 104 132 110 124 112 L124 130 L94 130 L94 106 C84 100 80 86 82 72 C84 56 96 48 110 48 Z"
          fill="#F7D6C4"
          stroke="#D9A98F"
          strokeWidth="1.5"
        />
        {/* Tilting Glass with animated water level + warm steam */}
        <g className="tp-hy-glass">
          <path d="M174 64 L214 64 L208 122 L180 122 Z" fill="rgba(255,255,255,0.75)" stroke="#6D4AE0" strokeWidth="1.8" strokeLinejoin="round" />
          <clipPath id="tpGlassClip">
            <path d="M176 68 L212 68 L206 120 L182 120 Z" />
          </clipPath>
          <g clipPath="url(#tpGlassClip)">
            <rect x="174" y="76" width="40" height="46" fill="#A5B4FC" fillOpacity="0.65" className="tp-hy-water" />
            <path d="M174 78 Q184 73 194 78 T214 78" fill="none" stroke="#6D4AE0" strokeWidth="1.6" />
          </g>
          {/* Faint warm steam */}
          <path d="M186 58 Q182 50 186 42" fill="none" stroke="#E879B9" strokeWidth="1.6" strokeLinecap="round" className="tp-wisp" />
          <path d="M200 58 Q204 50 200 42" fill="none" stroke="#8B6CF6" strokeWidth="1.6" strokeLinecap="round" className="tp-wisp" style={{ animationDelay: '0.8s' }} />
        </g>
      </g>

      {/* Phase 2: No cold drinks + muted speaker */}
      <g className="tp-p2-2 tp-rm-hide">
        {/* Cold cup with ice & straw */}
        <g>
          <path d="M116 62 L154 62 L148 122 L122 122 Z" fill="#E0F2FE" stroke="#075985" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="138" y1="42" x2="132" y2="62" stroke="#075985" strokeWidth="2" strokeLinecap="round" />
          <rect x="126" y="72" width="10" height="10" rx="2" fill="#fff" stroke="#075985" strokeWidth="1" />
          <rect x="137" y="82" width="10" height="10" rx="2" fill="#fff" stroke="#075985" strokeWidth="1" />
          {/* Slash line */}
          <circle cx="135" cy="90" r="36" fill="none" stroke="#BE123C" strokeWidth="2.5" strokeOpacity="0.85" />
          <line x1="110" y1="65" x2="160" y2="115" stroke="#BE123C" strokeWidth="3" strokeLinecap="round" className="tp-slash-draw" />
        </g>
        {/* Muted speaker icon */}
        <g transform="translate(194, 70)">
          <polygon points="0,14 10,14 20,4 20,34 10,24 0,24" fill="#EDE7FF" stroke="#6D4AE0" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="26" y1="12" x2="38" y2="26" stroke="#BE123C" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="38" y1="12" x2="26" y2="26" stroke="#BE123C" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

function GargleScene() {
  return (
    <svg viewBox="0 0 320 180" className="relative z-10 w-full h-full" aria-hidden="true">
      {/* Phase 1: Salt water gargle */}
      <g className="tp-p2-1 tp-rm-hide">
        {/* Glass with falling salt grains */}
        <path d="M84 68 L118 68 L113 122 L89 122 Z" fill="rgba(255,255,255,0.8)" stroke="#6D4AE0" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="88" y="86" width="26" height="34" fill="#DDD6FE" fillOpacity="0.65" />
        <circle cx="95" cy="64" r="2" fill="#6D4AE0" className="tp-salt-drop" />
        <circle cx="102" cy="60" r="2.2" fill="#8B6CF6" className="tp-salt-drop" style={{ animationDelay: '0.4s' }} />
        <circle cx="107" cy="66" r="1.8" fill="#6D4AE0" className="tp-salt-drop" style={{ animationDelay: '0.8s' }} />

        {/* Head profile tilted back with glowing throat & gargle bubbles */}
        <g transform="translate(160, 26)">
          <path
            d="M36 22 C54 22 66 36 66 52 C66 60 72 64 74 68 C75 70 70 72 66 74 C66 84 60 92 52 94 L52 114 L20 114 L20 88 C10 80 8 64 10 48 C12 32 22 22 36 22 Z"
            fill="#F7D6C4"
            stroke="#D9A98F"
            strokeWidth="1.5"
          />
          {/* Glowing throat */}
          <ellipse cx="42" cy="96" rx="11" ry="13" fill="#E879B9" fillOpacity="0.45" className="tp-touch-glow" />
          {/* Rising bubbles */}
          <circle cx="38" cy="92" r="3.5" fill="#fff" stroke="#6D4AE0" strokeWidth="1.2" className="tp-bubble" />
          <circle cx="46" cy="86" r="2.8" fill="#fff" stroke="#8B6CF6" strokeWidth="1.2" className="tp-bubble" style={{ animationDelay: '0.7s' }} />
          <circle cx="41" cy="82" r="2.2" fill="#fff" stroke="#E879B9" strokeWidth="1.2" className="tp-bubble" style={{ animationDelay: '1.3s' }} />
        </g>
      </g>

      {/* Phase 2 (also reduced-motion final): Ginger-tulsi tea + quiet mic-off */}
      <g className="tp-p2-2 tp-rm-final">
        {/* Cup */}
        <path d="M104 76 L158 76 C158 106 146 122 131 122 C116 122 104 106 104 76 Z" fill="#FFF6EC" stroke="#9A4B0C" strokeWidth="1.8" />
        <path d="M158 84 C170 84 170 104 156 104" fill="none" stroke="#9A4B0C" strokeWidth="2" strokeLinecap="round" />
        {/* Ginger slice & Tulsi leaf */}
        <ellipse cx="122" cy="96" rx="9" ry="6" fill="#FFD9A8" stroke="#9A4B0C" strokeWidth="1.2" />
        <path d="M134 98 C134 88 148 86 148 96 C148 102 138 104 134 98 Z" fill="#A7F3D0" stroke="#047857" strokeWidth="1.2" />
        {/* 3 rising steam wisps */}
        <path d="M118 68 Q112 56 118 44" fill="none" stroke="#8B6CF6" strokeWidth="1.8" strokeLinecap="round" className="tp-wisp" />
        <path d="M131 66 Q126 52 132 40" fill="none" stroke="#E879B9" strokeWidth="1.8" strokeLinecap="round" className="tp-wisp" style={{ animationDelay: '0.6s' }} />
        <path d="M144 68 Q138 56 144 44" fill="none" stroke="#8B6CF6" strokeWidth="1.8" strokeLinecap="round" className="tp-wisp" style={{ animationDelay: '1.2s' }} />

        {/* Quiet mic-off icon */}
        <g transform="translate(198, 72)">
          <rect x="8" y="4" width="14" height="22" rx="7" fill="#EDE7FF" stroke="#6D4AE0" strokeWidth="1.8" />
          <path d="M3 18 C3 28 27 28 27 18" fill="none" stroke="#6D4AE0" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="15" y1="26" x2="15" y2="34" stroke="#6D4AE0" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="4" y1="4" x2="26" y2="30" stroke="#BE123C" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

function SteamScene() {
  return (
    <svg viewBox="0 0 320 180" className="relative z-10 w-full h-full" aria-hidden="true">
      {/* Phase 1: Inhale warm steam */}
      <g className="tp-p3-1 tp-rm-hide">
        {/* Bowl */}
        <path d="M98 104 L164 104 C162 124 148 132 131 132 C114 132 100 124 98 104 Z" fill="#EDE7FF" stroke="#6D4AE0" strokeWidth="1.8" />
        {/* 3 sine-wave steam wisps */}
        <path d="M114 96 Q106 82 116 68 T118 42" fill="none" stroke="#8B6CF6" strokeWidth="2" strokeLinecap="round" className="tp-wisp" />
        <path d="M131 96 Q124 80 134 64 T136 38" fill="none" stroke="#E879B9" strokeWidth="2" strokeLinecap="round" className="tp-wisp" style={{ animationDelay: '0.5s' }} />
        <path d="M148 96 Q140 82 150 68 T152 44" fill="none" stroke="#8B6CF6" strokeWidth="2" strokeLinecap="round" className="tp-wisp" style={{ animationDelay: '1s' }} />
        {/* Face profile */}
        <path
          d="M196 40 C178 40 166 52 166 68 C166 76 160 80 158 84 C157 86 162 88 166 90 C166 98 172 104 180 106 L180 124 L212 124 L212 96 C220 90 224 76 222 62 C220 48 210 40 196 40 Z"
          fill="#F7D6C4"
          stroke="#D9A98F"
          strokeWidth="1.5"
        />
      </g>

      {/* Phase 2: Do not talk or whisper */}
      <g className="tp-p3-2 tp-rm-hide">
        {/* Friendly Lips Icon */}
        <path
          d="M118 86 C134 72 150 74 160 80 C170 74 186 72 202 86 C188 102 172 106 160 106 C148 106 132 102 118 86 Z"
          fill="#FFC2D6"
          stroke="#BE123C"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M122 86 Q160 92 198 86" fill="none" stroke="#BE123C" strokeWidth="1.5" />
        {/* No-speaking slash pulsing */}
        <circle cx="160" cy="88" r="42" fill="none" stroke="#6D4AE0" strokeWidth="2.5" className="tp-touch-glow" />
        <line x1="128" y1="56" x2="192" y2="120" stroke="#BE123C" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Phase 3 (also reduced-motion final): Warm compress on neck */}
      <g className="tp-p3-3 tp-rm-final">
        {/* Neck & Chin Outline */}
        <path
          d="M128 38 C128 58 136 74 160 76 C184 74 192 58 192 38"
          fill="#F7D6C4"
          stroke="#D9A98F"
          strokeWidth="1.5"
        />
        <path
          d="M138 72 L134 114 L106 130 L214 130 L186 114 L182 72 Z"
          fill="#F7D6C4"
          stroke="#D9A98F"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Warm peach compress on front of neck */}
        <rect
          x="136"
          y="88"
          width="48"
          height="24"
          rx="10"
          fill="#FFD9A8"
          stroke="#9A4B0C"
          strokeWidth="1.6"
          className="tp-compress-glow"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      </g>
    </svg>
  );
}

function ClinicScene() {
  return (
    <svg viewBox="0 0 320 180" className="relative z-10 w-full h-full" aria-hidden="true">
      {/* Phase 1 (also reduced-motion final): Medical cross with calm rose pulse & heartbeat line */}
      <g className="tp-p2-1 tp-rm-final">
        <circle cx="160" cy="84" r="36" fill="#FFE4E6" stroke="#E879B9" strokeWidth="2" className="tp-touch-glow" />
        <circle cx="160" cy="84" r="32" fill="#fff" stroke="#FECDD3" strokeWidth="2" />
        <rect x="153" y="64" width="14" height="40" rx="5" fill="#BE123C" fillOpacity="0.85" />
        <rect x="140" y="77" width="40" height="14" rx="5" fill="#BE123C" fillOpacity="0.85" />
        <path
          d="M72 126 H124 L132 114 L140 134 L148 118 L154 126 H248"
          fill="none"
          stroke="#E879B9"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Phase 2: Calendar with 3 day-dots lighting up one by one */}
      <g className="tp-p2-2 tp-rm-hide">
        <rect x="108" y="42" width="104" height="90" rx="16" fill="#fff" stroke="#6D4AE0" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M108 64 H212" stroke="#6D4AE0" strokeOpacity="0.25" strokeWidth="1.8" />
        <rect x="128" y="34" width="8" height="16" rx="4" fill="#6D4AE0" />
        <rect x="184" y="34" width="8" height="16" rx="4" fill="#6D4AE0" />
        {/* 3 day dots */}
        <circle cx="132" cy="96" r="8" fill="#E879B9" className="tp-cal-dot1" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
        <circle cx="160" cy="96" r="8" fill="#A23FB8" className="tp-cal-dot2" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
        <circle cx="188" cy="96" r="8" fill="#6D4AE0" className="tp-cal-dot3" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
      </g>
    </svg>
  );
}

function BreathingScene() {
  return (
    <svg viewBox="0 0 320 180" className="relative z-10 w-full h-full" aria-hidden="true">
      <circle
        cx="160"
        cy="88"
        r="34"
        fill="none"
        stroke="#8B6CF6"
        strokeWidth="2"
        className="tp-touch-glow"
      />
      <circle
        cx="160"
        cy="88"
        r="28"
        fill="#EDE7FF"
        stroke="#6D4AE0"
        strokeWidth="2"
        className="tp-breath-orb"
      />
      <circle cx="160" cy="88" r="12" fill="#8B6CF6" fillOpacity="0.65" />
    </svg>
  );
}

export default function RemedyVisual({ remedy }) {
  const sceneKey = getSceneKey(remedy);
  const phases = PHASES_BY_SCENE[sceneKey] || PHASES_BY_SCENE.breathing;

  return (
    <div
      role="img"
      aria-label={`Animated guide: ${remedy?.title || ''}`}
      className="relative mb-3 overflow-hidden w-full"
      style={{
        aspectRatio: '16 / 9',
        maxHeight: 190,
        borderRadius: 16,
        background: 'linear-gradient(135deg, #F6F0FF, #FFF1F6)',
        border: '1px solid rgba(109, 74, 224, 0.18)',
      }}
    >
      {/* Breathing Orb Backdrop */}
      <div
        aria-hidden="true"
        className="tp-breath-orb absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #D7B8FF, transparent 70%)' }}
      />

      {sceneKey === 'shankh' && <ShankhScene />}
      {sceneKey === 'udana' && <UdanaScene />}
      {sceneKey === 'hydration' && <HydrationScene />}
      {sceneKey === 'gargle' && <GargleScene />}
      {sceneKey === 'steam' && <SteamScene />}
      {sceneKey === 'clinic' && <ClinicScene />}
      {sceneKey === 'breathing' && <BreathingScene />}

      <PhaseOverlays phases={phases} />
    </div>
  );
}
