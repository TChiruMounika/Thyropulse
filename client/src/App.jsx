import CycleTracker from './components/CycleTracker';
import HistoryPanel from './components/HistoryPanel';
import API from './api';
import CameraCheck from './components/CameraCheck';
import ReliefReport from './components/ReliefReport';
import VoiceDetector from './components/VoiceDetector';
import { useState } from 'react';
import { Activity, Mic, Calendar, History, LogOut } from 'lucide-react';
import AuthForm from './components/AuthForm';

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('thyropulse_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [activeTab, setActiveTab] = useState('check');
  const [voiceMetrics, setVoiceMetrics] = useState(null);
  const [cameraResult, setCameraResult] = useState(null);
const [report, setReport] = useState(null);
const [analyzing, setAnalyzing] = useState(false);

const handleAnalyze = async () => {
  if (!voiceMetrics && !cameraResult) return;
  setAnalyzing(true);
  try {
    const { data } = await API.post('/assessment/analyze', {
      voiceMetrics: voiceMetrics || { voiceScore: 0 },
      cameraResult: cameraResult || { cameraScore: 0, swellingDetected: false, notes: 'Skipped' },
    });
    setReport(data);
  } catch (err) {
    alert(err.response?.data?.message || 'Failed to generate report');
  } finally {
    setAnalyzing(false);
  }
};

  const handleLogout = () => {
    localStorage.removeItem('thyropulse_token');
    localStorage.removeItem('thyropulse_user');
    setUser(null);
  };

  if (!user) {
    return <AuthForm onAuthSuccess={setUser} />;
  }

  const tabs = [
    { id: 'check', label: 'Instant Check', icon: Mic },
    { id: 'cycles', label: 'Cycle Tracker', icon: Calendar },
    { id: 'history', label: 'History', icon: History },
  ];

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-br from-[#F4FBFA] via-[#EEF4FF] to-[#F8F1FF] text-slate-900">
      {/* Ambient Floating Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        <div className="animate-orb-slow absolute -top-28 -left-24 w-96 h-96 rounded-full bg-teal-200/45 blur-3xl" />
        <div className="animate-orb-reverse absolute top-1/3 -right-28 w-[28rem] h-[28rem] rounded-full bg-violet-200/40 blur-3xl" />
        <div className="animate-orb-slow absolute -bottom-32 left-1/3 w-96 h-96 rounded-full bg-sky-200/45 blur-3xl" />
      </div>

      {/* Top Navbar */}
      <header className="border-b border-teal-100/80 bg-white/75 backdrop-blur-xl sticky top-0 z-20 shadow-[0_4px_24px_-10px_rgba(13,148,136,0.12)]">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 group">
            <span className="p-1.5 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-sm shadow-teal-500/25 group-hover:scale-105 transition-transform duration-200">
              <Activity className="w-5 h-5" />
            </span>
            <span className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-teal-600 via-cyan-600 to-violet-600 bg-clip-text text-transparent">
              ThyroPulse
            </span>
          </div>

          <nav className="flex items-center gap-1 sm:gap-1.5 bg-slate-100/70 p-1 rounded-2xl border border-white/80 shadow-inner">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`group relative flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40 ${
                  activeTab === id
                    ? 'bg-white text-teal-700 shadow-sm shadow-teal-500/10 ring-1 ring-teal-500/15 after:scale-x-100'
                    : 'text-slate-600 hover:text-teal-700 hover:bg-white/60 after:scale-x-0'
                } after:content-[''] after:absolute after:bottom-1 after:left-3 after:right-3 after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-teal-500 after:to-violet-500 after:transition-transform after:duration-300 after:ease-out`}
              >
                <Icon className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-600 hidden md:inline">Hi, {user.name}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-rose-600 bg-white/80 hover:bg-rose-50/90 px-3 py-1.5 rounded-xl border border-slate-200/90 hover:border-rose-200 shadow-2xs transition-all duration-200 active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/40"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 py-8">
        {activeTab === 'check' && (
  <div className="space-y-6 animate-tab-enter">
    <div className="grid lg:grid-cols-2 gap-6">
      <VoiceDetector
        voiceMetrics={voiceMetrics}
        onVoiceComplete={setVoiceMetrics}
      />
      <CameraCheck
        cameraResult={cameraResult}
        onCameraComplete={setCameraResult}
      />
    </div>

    <div className="flex justify-center">
      <button
        type="button"
        disabled={(!voiceMetrics && !cameraResult) || analyzing}
        onClick={handleAnalyze}
        className={`btn-shimmer bg-gradient-to-r from-teal-500 via-cyan-500 to-violet-500 hover:from-teal-400 hover:via-cyan-400 hover:to-violet-400 disabled:opacity-45 disabled:hover:translate-y-0 disabled:cursor-not-allowed text-white font-semibold px-8 py-3.5 rounded-2xl shadow-[var(--shadow-primary-btn)] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/30 ${
          analyzing ? 'btn-shimmer-loading animate-pulse' : ''
        }`}
      >
        {analyzing ? 'Analyzing Signals...' : 'Analyze & Get Instant Relief Plan'}
      </button>
    </div>

    <ReliefReport report={report} />
  </div>
)}
        {activeTab === 'cycles' && (
          <div className="animate-tab-enter">
            <CycleTracker />
          </div>
        )}
{activeTab === 'history' && (
          <div className="animate-tab-enter">
            <HistoryPanel />
          </div>
        )}
      </main>
    </div>
  );
}