import CycleTracker from './components/CycleTracker';
import HistoryPanel from './components/HistoryPanel';
import API from './api';
import CameraCheck from './components/CameraCheck';
import ReliefReport from './components/ReliefReport';
import VoiceDetector from './components/VoiceDetector';
import { useState } from 'react';
import { Activity, Mic, Calendar, History, LogOut } from 'lucide-react';
import AuthForm from './components/AuthForm';
import BackgroundScene from './components/BackgroundScene';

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
    <div
      className="min-h-screen relative overflow-x-hidden text-[#2A2150]"
      style={{ background: 'linear-gradient(135deg,#FBF5FF 0%,#FFF1F6 55%,#FFF6EC 100%)', backgroundAttachment: 'fixed' }}
    >
      <BackgroundScene />

      {/* Top Navbar */}
      <header
        className="sticky top-0 z-20 backdrop-blur-md"
        style={{
          height: 72,
          background: 'rgba(255, 255, 255, 0.72)',
          borderBottom: '1px solid rgba(109, 74, 224, 0.18)',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 h-full flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className="w-[38px] h-[38px] rounded-[12px] flex items-center justify-center shrink-0"
              style={{
                background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)',
                boxShadow: '0 8px 20px rgba(109, 74, 224, 0.30)',
              }}
            >
              <Activity className="w-5 h-5 text-white" />
            </span>
            <span className="font-bold text-[20px] tracking-[-0.01em] text-[#2A2150]">
              ThyroPulse
            </span>
          </div>

          <nav
            className="flex items-center gap-1"
            style={{
              padding: 5,
              borderRadius: 999,
              background: 'rgba(255, 255, 255, 0.65)',
              border: '1px solid rgba(109, 74, 224, 0.18)',
            }}
          >
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                style={
                  activeTab === id
                    ? {
                        background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)',
                        boxShadow: '0 6px 16px rgba(109, 74, 224, 0.30)',
                      }
                    : undefined
                }
                className={`flex items-center gap-2 px-[14px] sm:px-[18px] py-[9px] min-h-[44px] sm:min-h-0 rounded-full text-[14px] transition-all duration-250 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D4AE0] ${
                  activeTab === id
                    ? 'text-white font-semibold'
                    : 'text-[#5A5280] font-medium bg-transparent hover:text-[#2A2150] hover:bg-white/60'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="text-[13px] font-medium text-[#5A5280] hidden md:inline">Hi, {user.name}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs font-medium text-[#5A5280] hover:text-[#BE123C] bg-white/70 hover:bg-[#FFE4E6]/80 px-3 min-h-[44px] rounded-[10px] border border-[#6D4AE0]/18 hover:border-[#FECDD3] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D4AE0]"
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
  <div className="space-y-6 tp-tab-enter">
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
        style={{
          padding: '16px 36px',
          borderRadius: 16,
          boxShadow: '0 14px 30px rgba(109, 74, 224, 0.30)',
        }}
        className={`tp-btn-primary relative overflow-hidden min-h-[52px] text-[16px] font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:[&_.tp-sh]:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D4AE0] ${
          analyzing ? 'animate-pulse' : ''
        }`}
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
        <span className="relative z-10">
          {analyzing ? 'Analyzing Signals...' : 'Analyze & Get Instant Relief Plan'}
        </span>
      </button>
    </div>

    <ReliefReport report={report} />
  </div>
)}
        {activeTab === 'cycles' && (
          <div className="tp-tab-enter">
            <CycleTracker />
          </div>
        )}
{activeTab === 'history' && (
          <div className="tp-tab-enter">
            <HistoryPanel />
          </div>
        )}
      </main>
    </div>
  );
}