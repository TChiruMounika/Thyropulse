import { Sparkles, AlertTriangle, Clock, ShieldAlert } from 'lucide-react';

export default function ReliefReport({ report }) {
  if (!report) return null;

  const badgeStyles = {
    Mild: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Moderate: 'bg-amber-50 text-amber-700 border-amber-200',
    Severe: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  return (
    <div className="bg-white/85 backdrop-blur-xl border border-white/90 ring-1 ring-teal-500/15 rounded-3xl p-6 space-y-6 shadow-[var(--shadow-glass)] animate-card-enter">
      {/* Header & Score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-teal-100">
        <div className="flex-1 max-w-sm">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
            Composite Screening Report
          </p>
          <div className="flex items-center gap-3 mt-1">
            <span className="font-display text-3xl font-bold text-slate-900">
              {report.totalSeverityScore}
              <span className="text-base text-slate-400 font-normal"> / 100</span>
            </span>
            <span
              className={`animate-badge-pop text-xs font-semibold px-3 py-1 rounded-full border ${
                badgeStyles[report.severityLevel] || badgeStyles.Mild
              }`}
            >
              {report.severityLevel} Strain
            </span>
          </div>
          <div
            aria-hidden="true"
            className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden"
          >
            <div
              className="animate-bar-fill h-full rounded-full bg-gradient-to-r from-teal-500 via-cyan-500 to-violet-500"
              style={{ width: `${Math.min(100, Math.max(0, report.totalSeverityScore ?? 0))}%` }}
            />
          </div>
        </div>

        <div className="flex gap-3 text-xs">
          <div className="bg-white/95 border border-violet-100 rounded-2xl px-3.5 py-2.5 shadow-2xs min-w-[108px]">
            <p className="text-slate-500 font-medium">Voice (60%)</p>
            <p className="font-bold text-slate-900 mt-0.5">{report.voiceMetrics?.voiceScore ?? 0}/100</p>
            <div aria-hidden="true" className="mt-2 h-1.5 w-full rounded-full bg-violet-100/80 overflow-hidden">
              <div
                className="animate-bar-fill h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-400"
                style={{ width: `${Math.min(100, Math.max(0, report.voiceMetrics?.voiceScore ?? 0))}%` }}
              />
            </div>
          </div>
          <div className="bg-white/95 border border-teal-100 rounded-2xl px-3.5 py-2.5 shadow-2xs min-w-[108px]">
            <p className="text-slate-500 font-medium">Camera (40%)</p>
            <p className="font-bold text-slate-900 mt-0.5">{report.cameraResult?.cameraScore ?? 0}/100</p>
            <div aria-hidden="true" className="mt-2 h-1.5 w-full rounded-full bg-teal-100/80 overflow-hidden">
              <div
                className="animate-bar-fill h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-400"
                style={{ width: `${Math.min(100, Math.max(0, report.cameraResult?.cameraScore ?? 0))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Instant Relief Suggestions */}
      <div>
        <h3 className="font-display text-base font-semibold text-slate-900 flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-violet-600" />
          What To Do Immediately
        </h3>

        <div className="grid md:grid-cols-2 gap-4 stagger-children">
          {report.suggestedRemedies?.map((remedy) => {
            const isAlert = remedy.category === 'Medical Alert';
            return (
              <div
                key={remedy._id}
                className={`rounded-2xl p-4 border card-hover ${
                  isAlert
                    ? 'bg-rose-50/90 border-rose-200'
                    : 'bg-white/90 border-teal-100/90 shadow-2xs'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-semibold text-sm text-slate-900 flex items-center gap-1.5">
                    {isAlert && <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />}
                    {remedy.title}
                  </h4>
                  <span
                    className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 border ${
                      isAlert
                        ? 'bg-rose-100 text-rose-700 border-rose-200'
                        : 'bg-teal-50 text-teal-700 border-teal-100'
                    }`}
                  >
                    {remedy.category}
                  </span>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4 mb-3">
                  {remedy.steps?.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>

                {remedy.durationMins > 0 && (
                  <p className="text-[11px] font-medium text-teal-700 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Recommended duration: {remedy.durationMins} mins
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Medical Disclaimer */}
      <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 text-[11px] text-slate-600">
        <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p>
          <strong className="text-slate-800">Wellness Screening Aid Only:</strong> This report estimates vocal strain and
          visible neck contour—it is not a medical diagnosis. Never change thyroid medication
          without consulting an Endocrinologist or ENT specialist.
        </p>
      </div>
    </div>
  );
}