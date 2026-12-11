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
    Mild: 'bg-[#D1FAE5] text-[#047857] border-[#A7F3D0]',
    Moderate: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    Severe: 'bg-[#FFE4E6] text-[#BE123C] border-[#FECDD3]',
  };

  return (
    <div className="tp-card p-[26px]">
      <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#2A2150] flex items-center gap-2.5 mb-5">
        <History className="w-6 h-6 text-[#6D4AE0] shrink-0" />
        Past Voice & Camera Screenings
      </h2>

      {loading ? (
        <p className="text-sm text-[#5A5280] animate-pulse">Loading your past reports...</p>
      ) : history.length === 0 ? (
        <p className="text-sm text-[#5A5280]">
          No screenings recorded yet. Run your first check in the Instant Check tab!
        </p>
      ) : (
        <div className="relative pl-6 space-y-4 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#6D4AE0]/18">
          {history.map((item, index) => (
            <div
              key={item._id}
              style={{ animationDelay: `${index * 80}ms` }}
              className="relative tp-fade-up tp-card-hover p-4 rounded-[18px] bg-white/90 border border-[#6D4AE0]/18 space-y-3"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-xs"
                style={{ background: 'linear-gradient(135deg, #8B6CF6, #E879B9)' }}
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#5A5280]">
                  {new Date(item.createdAt).toLocaleString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#2A2150]">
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

              <div className="flex flex-wrap gap-4 text-xs text-[#2A2150] font-medium">
                <span className="flex items-center gap-1.5">
                  <Mic className="w-3.5 h-3.5 text-[#6D4AE0]" />
                  Voice: {item.voiceMetrics?.voiceScore ?? 0}/100
                </span>
                <span className="flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-[#6D4AE0]" />
                  Camera: {item.cameraResult?.cameraScore ?? 0}/100
                </span>
              </div>

              {item.suggestedRemedies?.length > 0 && (
                <div className="pt-2.5 border-t border-[#6D4AE0]/18 flex items-start gap-2 text-xs text-[#5A5280]">
                  <Sparkles className="w-3.5 h-3.5 text-[#A23FB8] shrink-0 mt-0.5" />
                  <span>
                    Suggested:{' '}
                    <strong className="text-[#2A2150] font-semibold">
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