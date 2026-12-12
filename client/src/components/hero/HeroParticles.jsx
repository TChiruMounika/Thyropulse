import ParticleMorphCanvas from './ParticleMorphCanvas';

export default function HeroParticles() {
  return (
    <section
      className="relative overflow-hidden rounded-b-[32px] text-white"
      style={{ backgroundColor: '#140B33' }}
    >
      {/* Faint radial glow behind the shape area */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 74% 50%, rgba(109, 74, 224, 0.22) 0%, rgba(109, 74, 224, 0.08) 34%, transparent 64%)',
        }}
      />

      {/* Interactive Morphing Particle Nebula */}
      <ParticleMorphCanvas />

      {/* Left-to-right scrim for WCAG AA text contrast + subtle outer vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none hidden md:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(20, 11, 51, 0.88) 0%, rgba(20, 11, 51, 0.62) 45%, rgba(20, 11, 51, 0.14) 72%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none md:hidden"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(20, 11, 51, 0.65) 0%, rgba(20, 11, 51, 0.86) 80%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 90px rgba(10, 5, 28, 0.55)',
        }}
      />

      {/* Foreground Copy Column */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-[20px] md:px-[56px] pt-12 pb-10 sm:pt-16 sm:pb-12 min-h-[580px] lg:min-h-[640px] flex flex-col justify-between gap-10">
        <div className="max-w-[650px] my-auto">
          <h1
            className="tp-hero-enter tp-hero-d1 font-extrabold tracking-[-0.035em] leading-[1.03] mb-6"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
          >
            <span className="block text-white">Hear What Your Thyroid</span>
            <span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, #8B6CF6 0%, #E879B9 55%, #FFD9A8 100%)',
              }}
            >
              Is Telling You.
            </span>
          </h1>

          <p
            className="tp-hero-enter tp-hero-d2 text-base sm:text-lg leading-relaxed max-w-[540px] mb-8"
            style={{ color: 'rgba(255, 255, 255, 0.72)' }}
          >
            A 5-second voice check and guided neck scan, instant mudra and home-remedy relief, and a cycle tracker that spots irregular patterns.
          </p>

          <div className="tp-hero-enter tp-hero-d3 flex flex-wrap items-center gap-4 mb-4">
            <a
              href="#signin"
              className="tp-btn-primary relative overflow-hidden inline-flex items-center justify-center text-base sm:text-[17px] font-bold text-white rounded-full px-8 py-4 min-h-[52px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D4AE0]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none overflow-hidden rounded-full"
                style={{ transform: 'skewX(-20deg)' }}
              >
                <span
                  className="tp-sh block h-full w-[60px]"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent)',
                  }}
                />
              </span>
              <span className="relative z-10">Start Free Check</span>
            </a>

            <a
              href="#features"
              className="inline-flex items-center justify-center text-base font-bold text-white rounded-full px-7 py-3.5 min-h-[52px] border border-white/25 bg-white/8 hover:bg-white/15 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D4AE0]"
            >
              See Features
            </a>
          </div>

          <p className="tp-hero-enter tp-hero-d4 text-xs" style={{ color: 'rgba(255, 255, 255, 0.62)' }}>
            Screening aid, not a medical diagnosis.
          </p>
        </div>

        <p
          className="tp-hero-enter tp-hero-d5 text-[11px] font-bold tracking-[0.18em] uppercase"
          style={{ color: 'rgba(255, 255, 255, 0.58)' }}
        >
          VOICE STRAIN &middot; NECK CHECK &middot; CYCLE TRACKER
        </p>
      </div>
    </section>
  );
}
