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
    Mild: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Moderate: 'bg-amber-50 text-amber-700 border-amber-200',
    Severe: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-teal-500/12 rounded-3xl p-6 shadow-[var(--shadow-glass)]">
      <h2 className="font-display text-lg font-semibold text-slate-900 flex items-center gap-2.5 mb-5">
        <span className="p-1.5 rounded-xl bg-teal-50 border border-teal-100 text-teal-600">
          <History className="w-4 h-4" />
        </span>
        Past Voice & Camera Screenings
      </h2>

      {loading ? (
        <p className="text-sm text-slate-500 animate-pulse">Loading your past reports...</p>
      ) : history.length === 0 ? (
        <p className="text-sm text-slate-500">
          No screenings recorded yet. Run your first check in the Instant Check tab!
        </p>
      ) : (
        <div className="space-y-4 stagger-children">
          {history.map((item) => (
            <div
              key={item._id}
              className="p-4 rounded-2xl bg-white/90 border border-teal-100/90 shadow-2xs space-y-3 card-hover"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">
                  {new Date(item.createdAt).toLocaleString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900">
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

              <div className="flex flex-wrap gap-4 text-xs text-slate-700 font-medium">
                <span className="flex items-center gap-1.5">
                  <Mic className="w-3.5 h-3.5 text-violet-600" />
                  Voice: {item.voiceMetrics?.voiceScore ?? 0}/100
                </span>
                <span className="flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-teal-600" />
                  Camera: {item.cameraResult?.cameraScore ?? 0}/100
                </span>
              </div>

              {item.suggestedRemedies?.length > 0 && (
                <div className="pt-2.5 border-t border-teal-100/80 flex items-start gap-2 text-xs text-slate-600">
                  <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                  <span>
                    Suggested:{' '}
                    <strong className="text-slate-900 font-semibold">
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