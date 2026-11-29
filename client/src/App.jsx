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
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      {/* Top Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-teal-400" />
            <span className="font-bold text-lg tracking-tight">ThyroPulse</span>
          </div>

          <nav className="flex items-center gap-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                  activeTab === id
                    ? 'bg-teal-500/15 text-teal-400 border border-teal-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 hidden md:inline">Hi, {user.name}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-red-400 px-2.5 py-1.5 rounded-lg border border-slate-800 hover:border-red-500/30 transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {activeTab === 'check' && (
  <div className="space-y-6">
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
        className="bg-teal-500 hover:bg-teal-400 disabled:opacity-40 text-slate-950 font-bold px-8 py-3 rounded-xl shadow-lg transition cursor-pointer"
      >
        {analyzing ? 'Analyzing Signals...' : 'Analyze & Get Instant Relief Plan'}
      </button>
    </div>

    <ReliefReport report={report} />
  </div>
)}
        {activeTab === 'cycles' && (
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 text-center text-slate-400">
            Monthly Cycle Tracker coming up next!
          </div>
        )}
        {activeTab === 'history' && (
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 text-center text-slate-400">
            Scan History coming up next!
          </div>
        )}
      </main>
    </div>
  );
}