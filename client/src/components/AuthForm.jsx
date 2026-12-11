import { useState } from 'react';
import {
  Activity,
  Mail,
  Lock,
  User,
  Mic,
  Camera,
  Sparkles,
  CalendarDays,
  ShieldCheck,
} from 'lucide-react';
import API from '../api';
import BackgroundScene from './BackgroundScene';

export default function AuthForm({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const payload = isLogin
        ? { email: form.email, password: form.password }
        : form;

      const { data } = await API.post(endpoint, payload);
      localStorage.setItem('thyropulse_token', data.token);
      localStorage.setItem('thyropulse_user', JSON.stringify(data.user));
      onAuthSuccess(data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      id="top"
      className="tp-landing min-h-screen relative overflow-x-hidden text-[#2A2150]"
      style={{
        background: 'linear-gradient(135deg,#FBF5FF 0%,#FFF1F6 55%,#FFF6EC 100%)',
        backgroundAttachment: 'fixed',
      }}
    >
      <BackgroundScene variant="landing" />

      <div className="relative z-10">
        {/* 3.1 Top Navigation */}
        <header
          className="sticky top-0 z-30 h-[84px] px-[20px] md:px-[56px] backdrop-blur-md"
          style={{
            background: 'rgba(251, 245, 255, 0.7)',
            borderBottom: '1px solid rgba(109, 74, 224, 0.12)',
          }}
        >
          <div className="max-w-[1320px] mx-auto h-full flex items-center justify-between gap-4">
            <a
              href="#top"
              className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#6D4AE0] rounded-xl"
            >
              <span
                className="w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)',
                  boxShadow: '0 8px 20px rgba(109, 74, 224, 0.28)',
                }}
              >
                <Activity className="w-5 h-5 text-white" />
              </span>
              <span className="text-[22px] font-extrabold tracking-[-0.02em] text-[#2A2150]">
                ThyroPulse
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-8 text-[15px] font-semibold text-[#5A5280]">
              <a
                href="#features"
                className="hover:text-[#2A2150] transition-colors py-2 focus-visible:outline-2 focus-visible:outline-[#6D4AE0] rounded-lg"
              >
                Features
              </a>
              <a
                href="#how"
                className="hover:text-[#2A2150] transition-colors py-2 focus-visible:outline-2 focus-visible:outline-[#6D4AE0] rounded-lg"
              >
                How it works
              </a>
              <a
                href="#safety"
                className="hover:text-[#2A2150] transition-colors py-2 focus-visible:outline-2 focus-visible:outline-[#6D4AE0] rounded-lg"
              >
                Safety
              </a>
            </nav>

            <a
              href="#signin"
              className="tp-btn-primary inline-flex items-center justify-center text-[15px] font-bold rounded-[14px] px-[26px] py-[12px] min-h-[44px] focus-visible:outline-2 focus-visible:outline-[#6D4AE0]"
            >
              Sign in
            </a>
          </div>
        </header>

        {/* 3.2 Hero */}
        <section className="max-w-[1320px] mx-auto px-[20px] md:px-[56px] py-10 lg:py-12 min-h-[620px] grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10">
          <div>
            <div
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-[13px] font-bold text-[#6D4AE0] mb-6"
              style={{
                background: 'rgba(255, 255, 255, 0.75)',
                border: '1px solid rgba(109, 74, 224, 0.18)',
              }}
            >
              <span className="tp-dot w-2 h-2 rounded-full bg-[#E879B9] shrink-0" aria-hidden="true" />
              <span>Voice &amp; Vision Thyroid Strain Screening</span>
            </div>

            <h1 className="text-[40px] sm:text-[52px] lg:text-[64px] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#2A2150] mb-5">
              Hear what your
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(135deg, #6D4AE0, #D1479B)' }}
              >
                thyroid is telling you.
              </span>
            </h1>

            <p className="text-[18px] text-[#5A5280] max-w-[520px] leading-relaxed mb-8">
              A 5-second voice recording and a neck photo give you an instant strain score, plus mudras and home remedies you can start right away.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-5">
              <a
                href="#signin"
                className="tp-btn-primary relative overflow-hidden inline-flex items-center justify-center text-[17px] font-bold text-white rounded-[16px] px-[34px] py-[16px] min-h-[52px] focus-visible:outline-2 focus-visible:outline-[#6D4AE0]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none overflow-hidden rounded-[16px]"
                  style={{ transform: 'skewX(-20deg)' }}
                >
                  <span
                    className="tp-sh block h-full w-[60px]"
                    style={{
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent)',
                    }}
                  />
                </span>
                <span className="relative z-10">Get started</span>
              </a>

              <a
                href="#how"
                className="inline-flex items-center justify-center text-[16px] font-bold text-[#6D4AE0] rounded-[16px] px-7 py-3.5 min-h-[52px] border-[1.5px] border-[#6D4AE0] hover:bg-white hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#6D4AE0]"
                style={{ background: 'rgba(255, 255, 255, 0.8)' }}
              >
                See how it works
              </a>
            </div>

            <p className="text-[13px] text-[#5A5280]">
              Wellness screening aid only, not a medical diagnosis.
            </p>
          </div>

          {/* Hero Visual (4.2) */}
          <div className="flex items-center justify-center">
            <svg
              viewBox="0 0 560 560"
              width="560"
              height="560"
              aria-hidden="true"
              style={{ width: 'min(100%, 560px)', height: 'auto', overflow: 'visible' }}
            >
              <circle cx="280" cy="290" r="250" fill="none" stroke="rgba(109,74,224,.16)" strokeDasharray="4 10" />
              <circle className="tp-hl" cx="280" cy="300" r="190" fill="rgba(215,184,255,.35)" />
              <g
                transform="translate(118 140) scale(2.7)"
                fill="none"
                stroke="url(#yg)"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="60" cy="24" r="10" />
                <path d="M60 36V76M60 46L32 68M60 46L88 68M60 80L22 94L48 100M60 80L98 94L72 100" />
                <circle cx="30" cy="70" r="3.5" />
                <circle cx="90" cy="70" r="3.5" />
                <path d="M12 106H108" strokeWidth="2" opacity=".5" />
              </g>
              <circle className="tp-ch" cx="280" cy="268" r="46" fill="#E879B9" fillOpacity=".3" />
              <g transform="translate(280 270) scale(.34) translate(-100 -90)">
                <circle className="tp-sec" cx="100" cy="90" r="34" fill="none" stroke="#8B6CF6" strokeWidth="3" />
                <circle
                  className="tp-sec"
                  cx="100"
                  cy="90"
                  r="34"
                  fill="none"
                  stroke="#E879B9"
                  strokeWidth="3"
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
                  strokeOpacity=".8"
                  strokeWidth="3"
                />
                <ellipse
                  cx="138"
                  cy="90"
                  rx="26"
                  ry="58"
                  transform="rotate(10 138 90)"
                  fill="url(#tg)"
                  stroke="#8B6CF6"
                  strokeOpacity=".8"
                  strokeWidth="3"
                />
                <rect
                  x="76"
                  y="84"
                  width="48"
                  height="16"
                  rx="8"
                  fill="url(#tg)"
                  stroke="#8B6CF6"
                  strokeOpacity=".8"
                  strokeWidth="3"
                />
              </g>
              <ellipse cx="96" cy="100" rx="26" ry="17" fill="url(#tg)" stroke="#8B6CF6" strokeWidth="2" />
              <path d="M96 117v14" stroke="#8B6CF6" strokeWidth="3" strokeLinecap="round" />
              <text
                x="96"
                y="152"
                fontSize="12"
                textAnchor="middle"
                fill="#5A5280"
                fontFamily="Manrope,sans-serif"
                fontWeight="600"
              >
                Pituitary
              </text>
              <path
                className="tp-fl"
                d="M118 112Q190 170 262 252"
                fill="none"
                stroke="#8B6CF6"
                strokeWidth="2"
                strokeDasharray="6 8"
              />
              <circle r="5" fill="#8B6CF6" className="tp-smil-dot">
                <animateMotion dur="3s" repeatCount="indefinite" path="M118 112Q190 170 262 252" />
              </circle>
              <circle cx="190" cy="176" r="5" fill="#8B6CF6" className="tp-smil-static" />
              <text
                x="180"
                y="160"
                fontSize="12"
                fill="#5A5280"
                fontFamily="Manrope,sans-serif"
                fontWeight="700"
              >
                TSH
              </text>
              <path
                className="tp-fl"
                d="M302 262Q410 250 480 340"
                fill="none"
                stroke="#E879B9"
                strokeWidth="2"
                strokeDasharray="6 8"
              />
              <circle r="5" fill="#E879B9" className="tp-smil-dot">
                <animateMotion dur="3.4s" repeatCount="indefinite" path="M302 262Q410 250 480 340" />
              </circle>
              <circle cx="395" cy="286" r="5" fill="#E879B9" className="tp-smil-static" />
              <text
                x="410"
                y="268"
                fontSize="12"
                fill="#5A5280"
                fontFamily="Manrope,sans-serif"
                fontWeight="700"
              >
                T3 · T4
              </text>
              <text
                x="280"
                y="500"
                fontSize="13"
                textAnchor="middle"
                fill="#5A5280"
                fontFamily="Manrope,sans-serif"
                fontWeight="600"
              >
                Throat chakra · Vishuddha
              </text>
            </svg>
          </div>
        </section>

        {/* 3.4 Features Row */}
        <section id="features" className="max-w-[1320px] mx-auto px-[20px] md:px-[56px] py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            <div
              className="tp-fade-up tp-card-hover rounded-[24px] p-[22px] bg-white/80 backdrop-blur-md border border-white/95"
              style={{ boxShadow: '0 14px 36px rgba(109,74,224,.12)', animationDelay: '0ms' }}
            >
              <div
                className="w-[42px] h-[42px] rounded-[12px] flex items-center justify-center text-white mb-4"
                style={{ background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)' }}
              >
                <Mic className="w-5 h-5" />
              </div>
              <h2 className="text-[17px] font-bold text-[#2A2150] mb-1.5">Voice Strain Detector</h2>
              <p className="text-[14px] text-[#5A5280] leading-relaxed">
                Record 5 seconds of speech to measure vocal strain.
              </p>
            </div>

            <div
              className="tp-fade-up tp-card-hover rounded-[24px] p-[22px] bg-white/80 backdrop-blur-md border border-white/95"
              style={{ boxShadow: '0 14px 36px rgba(109,74,224,.12)', animationDelay: '100ms' }}
            >
              <div
                className="w-[42px] h-[42px] rounded-[12px] flex items-center justify-center text-white mb-4"
                style={{ background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)' }}
              >
                <Camera className="w-5 h-5" />
              </div>
              <h2 className="text-[17px] font-bold text-[#2A2150] mb-1.5">Webcam Neck Check</h2>
              <p className="text-[14px] text-[#5A5280] leading-relaxed">
                Capture your neck for a visible-swelling screen.
              </p>
            </div>

            <div
              className="tp-fade-up tp-card-hover rounded-[24px] p-[22px] bg-white/80 backdrop-blur-md border border-white/95"
              style={{ boxShadow: '0 14px 36px rgba(109,74,224,.12)', animationDelay: '200ms' }}
            >
              <div
                className="w-[42px] h-[42px] rounded-[12px] flex items-center justify-center text-white mb-4"
                style={{ background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)' }}
              >
                <Sparkles className="w-5 h-5" />
              </div>
              <h2 className="text-[17px] font-bold text-[#2A2150] mb-1.5">Instant Relief Plan</h2>
              <p className="text-[14px] text-[#5A5280] leading-relaxed">
                Mudras and home remedies matched to your result.
              </p>
            </div>

            <div
              className="tp-fade-up tp-card-hover rounded-[24px] p-[22px] bg-white/80 backdrop-blur-md border border-white/95"
              style={{ boxShadow: '0 14px 36px rgba(109,74,224,.12)', animationDelay: '300ms' }}
            >
              <div
                className="w-[42px] h-[42px] rounded-[12px] flex items-center justify-center text-white mb-4"
                style={{ background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)' }}
              >
                <CalendarDays className="w-5 h-5" />
              </div>
              <h2 className="text-[17px] font-bold text-[#2A2150] mb-1.5">Cycle Tracker</h2>
              <p className="text-[14px] text-[#5A5280] leading-relaxed">
                Log your cycle and keep an eye on irregularities.
              </p>
            </div>
          </div>
        </section>

        {/* 3.5 How it works */}
        <section id="how" className="max-w-[1320px] mx-auto px-[20px] md:px-[56px] py-12">
          <h2 className="text-[32px] font-extrabold text-center tracking-[-0.02em] text-[#2A2150] mb-10">
            How it works
          </h2>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Dashed Animated Connector Line */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 20"
              preserveAspectRatio="none"
              className="hidden md:block absolute top-10 left-[16%] w-[68%] h-5 pointer-events-none z-0"
            >
              <line
                x1="0"
                y1="10"
                x2="800"
                y2="10"
                stroke="#8B6CF6"
                strokeOpacity="0.45"
                strokeWidth="2.5"
                strokeDasharray="6 8"
                className="tp-fl"
              />
            </svg>

            <div className="tp-card tp-card-hover p-6 relative z-10">
              <span
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-sm font-extrabold text-white mb-4"
                style={{
                  background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)',
                  boxShadow: '0 8px 18px rgba(109, 74, 224, 0.28)',
                }}
              >
                1
              </span>
              <h3 className="text-[18px] font-bold text-[#2A2150] mb-1.5">Record</h3>
              <p className="text-[14px] text-[#5A5280] leading-relaxed">
                Speak for 5 seconds and let the app listen to your voice.
              </p>
            </div>

            <div className="tp-card tp-card-hover p-6 relative z-10">
              <span
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-sm font-extrabold text-white mb-4"
                style={{
                  background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)',
                  boxShadow: '0 8px 18px rgba(109, 74, 224, 0.28)',
                }}
              >
                2
              </span>
              <h3 className="text-[18px] font-bold text-[#2A2150] mb-1.5">Capture</h3>
              <p className="text-[14px] text-[#5A5280] leading-relaxed">
                Take a neck photo with your webcam.
              </p>
            </div>

            <div className="tp-card tp-card-hover p-6 relative z-10">
              <span
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-sm font-extrabold text-white mb-4"
                style={{
                  background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)',
                  boxShadow: '0 8px 18px rgba(109, 74, 224, 0.28)',
                }}
              >
                3
              </span>
              <h3 className="text-[18px] font-bold text-[#2A2150] mb-1.5">Relieve</h3>
              <p className="text-[14px] text-[#5A5280] leading-relaxed">
                Get your score and an animated mudra and remedy plan.
              </p>
            </div>
          </div>
        </section>

        {/* 3.6 Safety Band */}
        <section id="safety" className="max-w-[1320px] mx-auto px-[20px] md:px-[56px] py-8">
          <div
            className="rounded-[24px] p-6 backdrop-blur-md border border-[#6D4AE0]/18 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{ background: 'rgba(246, 240, 255, 0.85)' }}
          >
            <span className="w-11 h-11 rounded-[14px] bg-white border border-[#6D4AE0]/18 flex items-center justify-center text-[#6D4AE0] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <p className="text-[15px] text-[#5A5280] leading-relaxed">
              <strong className="text-[#2A2150] font-bold">Not a diagnosis.</strong> ThyroPulse is a wellness screening aid. If symptoms last or worsen, please see a doctor.
            </p>
          </div>
        </section>

        {/* 3.7 Footer */}
        <footer className="max-w-[1320px] mx-auto px-[20px] md:px-[56px] py-10 mt-6 border-t border-[#6D4AE0]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <span
                className="w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0"
                style={{ background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)' }}
              >
                <Activity className="w-4 h-4 text-white" />
              </span>
              <span className="font-bold text-base text-[#2A2150]">ThyroPulse</span>
            </div>
            <span className="text-sm text-[#5A5280]">
              Voice &amp; Vision Thyroid Strain Screening + Cycle Tracker
            </span>
          </div>

          <a
            href="#signin"
            className="text-sm font-semibold text-[#6D4AE0] hover:text-[#A23FB8] hover:underline min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#6D4AE0] rounded-lg px-2"
          >
            Sign in
          </a>
        </footer>
      </div>

      {/* 3.3 CSS-Only :target Sign-in Popup wrapping the EXISTING form */}
      <div
        id="signin"
        className="tp-modal-wrap"
        role="dialog"
        aria-modal="true"
        aria-label="Sign in to ThyroPulse"
      >
        <a href="#top" className="tp-modal-backdrop" aria-label="Close" />
        <div className="tp-modal">
          <a
            href="#top"
            className="tp-modal-close hover:bg-[#F6F0FF] transition-colors focus-visible:outline-2 focus-visible:outline-[#6D4AE0]"
            aria-label="Close"
          >
            ×
          </a>

          <div className="flex items-center justify-center gap-2.5 mb-2">
            <span
              className="w-[38px] h-[38px] rounded-[12px] flex items-center justify-center shrink-0"
              style={{
                background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)',
                boxShadow: '0 8px 20px rgba(109, 74, 224, 0.30)',
              }}
            >
              <Activity className="w-5 h-5 text-white" />
            </span>
            <h2 className="text-2xl font-bold tracking-[-0.01em] bg-gradient-to-r from-[#6D4AE0] to-[#A23FB8] bg-clip-text text-transparent">
              ThyroPulse
            </h2>
          </div>
          <p className="text-center text-sm text-[#5A5280] mb-6">
            Voice &amp; Vision Thyroid Strain Screening + Cycle Tracker
          </p>

          {error && (
            <div className="mb-4 p-3 rounded-[12px] bg-[#FFE4E6] border border-[#FECDD3] text-[#BE123C] text-sm tp-field-enter">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="tp-field-enter">
                <label className="block text-[14px] font-semibold text-[#2A2150] mb-1.5">
                  Full Name
                </label>
                <div className="relative group">
                  <User className="w-4 h-4 text-[#5A5280] group-focus-within:text-[#6D4AE0] transition-colors duration-200 absolute left-3.5 top-4" />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="tp-input w-full h-[48px] pl-10 pr-3.5 text-sm border-[#6D4AE0]/20 placeholder:text-[#5A5280]/60"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[14px] font-semibold text-[#2A2150] mb-1.5">
                Email
              </label>
              <div className="relative group">
                <Mail className="w-4 h-4 text-[#5A5280] group-focus-within:text-[#6D4AE0] transition-colors duration-200 absolute left-3.5 top-4" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="tp-input w-full h-[48px] pl-10 pr-3.5 text-sm border-[#6D4AE0]/20 placeholder:text-[#5A5280]/60"
                />
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-semibold text-[#2A2150] mb-1.5">
                Password
              </label>
              <div className="relative group">
                <Lock className="w-4 h-4 text-[#5A5280] group-focus-within:text-[#6D4AE0] transition-colors duration-200 absolute left-3.5 top-4" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="tp-input w-full h-[48px] pl-10 pr-3.5 text-sm border-[#6D4AE0]/20 placeholder:text-[#5A5280]/60"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="tp-btn-primary w-full min-h-[50px] font-bold py-3 rounded-[14px] disabled:opacity-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D4AE0]"
            >
              {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-[#5A5280] mt-6">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-[#6D4AE0] hover:text-[#A23FB8] hover:underline font-semibold cursor-pointer transition-colors"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
