import { useState, useEffect } from 'react';
import { History, Mic, Camera, Sparkles } from 'lucide-react';
import API from '../api';

export default function HistoryPanel() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const { data } = await API.get('/assessment/history');
        setHistory(data);
      } catch (err) {
        console.error('Failed to fetch assessment history:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const badgeStyles = {
    Mild: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    Moderate: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    Severe: 'bg-red-500/15 text-red-400 border-red-500/30',
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-5">
        <History className="w-5 h-5 text-teal-400" />
        Past Voice & Camera Screenings
      </h2>

      {loading ? (
        <p className="text-sm text-slate-400">Loading your past reports...</p>
      ) : history.length === 0 ? (
        <p className="text-sm text-slate-400">
          No screenings recorded yet. Run your first check in the Instant Check tab!
        </p>
      ) : (
        <div className="space-y-4">
          {history.map((item) => (
            <div
              key={item._id}
              className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-400">
                  {new Date(item.createdAt).toLocaleString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">
                    Score: {item.totalSeverityScore}/100
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                      badgeStyles[item.severityLevel] || badgeStyles.Mild
                    }`}
                  >
                    {item.severityLevel}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Mic className="w-3.5 h-3.5 text-teal-400" />
                  Voice: {item.voiceMetrics?.voiceScore ?? 0}/100
                </span>
                <span className="flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-teal-400" />
                  Camera: {item.cameraResult?.cameraScore ?? 0}/100
                </span>
              </div>

              {item.suggestedRemedies?.length > 0 && (
                <div className="pt-2 border-t border-slate-800/80 flex items-start gap-2 text-xs text-slate-400">
                  <Sparkles className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                  <span>
                    Suggested:{' '}
                    <strong className="text-slate-200 font-medium">
                      {item.suggestedRemedies.map((r) => r.title).join(' • ')}
                    </strong>
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}