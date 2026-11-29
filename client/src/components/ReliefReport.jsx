import { Sparkles, AlertTriangle, Clock, ShieldAlert } from 'lucide-react';

export default function ReliefReport({ report }) {
  if (!report) return null;

  const badgeStyles = {
    Mild: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    Moderate: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    Severe: 'bg-red-500/15 text-red-400 border-red-500/30',
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6">
      {/* Header & Score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
            Composite Screening Report
          </p>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-3xl font-bold text-white">
              {report.totalSeverityScore}
              <span className="text-base text-slate-500 font-normal"> / 100</span>
            </span>
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                badgeStyles[report.severityLevel] || badgeStyles.Mild
              }`}
            >
              {report.severityLevel} Strain
            </span>
          </div>
        </div>

        <div className="flex gap-4 text-xs">
          <div className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2">
            <p className="text-slate-400">Voice (60%)</p>
            <p className="font-bold text-white">{report.voiceMetrics?.voiceScore ?? 0}/100</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2">
            <p className="text-slate-400">Camera (40%)</p>
            <p className="font-bold text-white">{report.cameraResult?.cameraScore ?? 0}/100</p>
          </div>
        </div>
      </div>

      {/* Instant Relief Suggestions */}
      <div>
        <h3 className="text-base font-semibold text-white flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-teal-400" />
          What To Do Immediately
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          {report.suggestedRemedies?.map((remedy) => {
            const isAlert = remedy.category === 'Medical Alert';
            return (
              <div
                key={remedy._id}
                className={`rounded-xl p-4 border ${
                  isAlert
                    ? 'bg-red-500/10 border-red-500/30'
                    : 'bg-slate-950/80 border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-semibold text-sm text-white flex items-center gap-1.5">
                    {isAlert && <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />}
                    {remedy.title}
                  </h4>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 shrink-0">
                    {remedy.category}
                  </span>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-4 mb-3">
                  {remedy.steps?.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>

                {remedy.durationMins > 0 && (
                  <p className="text-[11px] text-teal-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Recommended duration: {remedy.durationMins} mins
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Medical Disclaimer */}
      <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400">
        <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p>
          <strong>Wellness Screening Aid Only:</strong> This report estimates vocal strain and
          visible neck contour—it is not a medical diagnosis. Never change thyroid medication
          without consulting an Endocrinologist or ENT specialist.
        </p>
      </div>
    </div>
  );
}