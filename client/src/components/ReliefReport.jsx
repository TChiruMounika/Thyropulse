import { Sparkles, AlertTriangle, Clock, ShieldAlert } from 'lucide-react';
import RemedyVisual from './RemedyVisual';

export default function ReliefReport({ report }) {
  if (!report) return null;

  const badgeStyles = {
    Mild: 'bg-[#D1FAE5] text-[#047857] border-[#A7F3D0]',
    Moderate: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    Severe: 'bg-[#FFE4E6] text-[#BE123C] border-[#FECDD3]',
  };

  const categoryChipStyles = {
    Mudra: 'bg-[#EDE7FF] text-[#5B3FD0] border-[#D7B8FF]',
    'Home Remedy': 'bg-[#FFEBD6] text-[#9A4B0C] border-[#FFD9A8]',
    Breathing: 'bg-[#E0F2FE] text-[#075985] border-[#BAE6FD]',
    'Medical Alert': 'bg-[#FFE4E6] text-[#BE123C] border-[#FECDD3]',
  };

  return (
    <div className="tp-card p-[26px] space-y-6 tp-fade-up">
      {/* Header & Score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#6D4AE0]/18">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#5A5280] font-semibold">
            Composite Screening Report
          </p>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-3xl font-extrabold bg-gradient-to-r from-[#6D4AE0] to-[#A23FB8] bg-clip-text text-transparent">
              {report.totalSeverityScore}
              <span className="text-base text-[#5A5280] font-normal"> / 100</span>
            </span>
            <span
              className={`tp-pop text-xs font-semibold px-3 py-1 rounded-full border ${
                badgeStyles[report.severityLevel] || badgeStyles.Mild
              }`}
            >
              {report.severityLevel} Strain
            </span>
          </div>
        </div>

        <div className="flex gap-3 text-xs">
          <div className="bg-white rounded-[12px] border border-[#6D4AE0]/18 px-3.5 py-2.5 min-w-[116px]">
            <p className="text-[#5A5280] font-medium">Voice (60%)</p>
            <p className="font-bold text-[#2A2150] mt-0.5">{report.voiceMetrics?.voiceScore ?? 0}/100</p>
            <div aria-hidden="true" className="mt-2 h-1.5 w-full rounded-full bg-[#F6F0FF] overflow-hidden">
              <div
                className="tp-bar-fill h-full rounded-full"
                style={{
                  width: `${Math.min(100, Math.max(0, report.voiceMetrics?.voiceScore ?? 0))}%`,
                  background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)',
                }}
              />
            </div>
          </div>
          <div className="bg-white rounded-[12px] border border-[#6D4AE0]/18 px-3.5 py-2.5 min-w-[116px]">
            <p className="text-[#5A5280] font-medium">Camera (40%)</p>
            <p className="font-bold text-[#2A2150] mt-0.5">{report.cameraResult?.cameraScore ?? 0}/100</p>
            <div aria-hidden="true" className="mt-2 h-1.5 w-full rounded-full bg-[#F6F0FF] overflow-hidden">
              <div
                className="tp-bar-fill h-full rounded-full"
                style={{
                  width: `${Math.min(100, Math.max(0, report.cameraResult?.cameraScore ?? 0))}%`,
                  background: 'linear-gradient(135deg, #8B6CF6, #E879B9)',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Instant Relief Suggestions */}
      <div>
        <h3 className="text-[18px] font-semibold text-[#2A2150] flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-[#6D4AE0]" />
          What To Do Immediately
        </h3>

        <div className="grid md:grid-cols-2 gap-5">
          {report.suggestedRemedies?.map((remedy, index) => {
            const isAlert = remedy.category === 'Medical Alert';
            const stepCount = Math.min(4, Math.max(2, remedy.steps?.length || 2));
            return (
              <div
                key={remedy._id}
                style={{ animationDelay: `${index * 120}ms` }}
                className={`tp-remedy tp-card-hover rounded-[22px] p-4 border transition-all ${
                  isAlert
                    ? 'bg-[#FFE4E6]/65 border-[#FECDD3]'
                    : 'bg-white/90 border-[#6D4AE0]/18'
                }`}
              >
                {/* 1. Animated Scene */}
                <RemedyVisual remedy={remedy} />

                {/* 2. Title + Category Chip */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h4 className="font-bold text-sm text-[#2A2150] flex items-center gap-1.5">
                    {isAlert && <AlertTriangle className="w-4 h-4 text-[#BE123C] shrink-0" />}
                    {remedy.title}
                  </h4>
                  <span
                    className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 border ${
                      categoryChipStyles[remedy.category] || categoryChipStyles.Mudra
                    }`}
                  >
                    {remedy.category}
                  </span>
                </div>

                {/* 3. Synced Numbered Step List */}
                <ul className={`tp-steps tp-steps-${stepCount} space-y-1 text-xs mb-3`}>
                  {remedy.steps?.map((step, i) => (
                    <li key={i} className="tp-step" style={{ '--i': i }}>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>

                {/* 4. Duration Pill */}
                {remedy.durationMins > 0 && (
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#6D4AE0] bg-[#F6F0FF] border border-[#6D4AE0]/18 px-3 py-1 rounded-full">
                    <Clock className="w-3 h-3" /> Recommended duration: {remedy.durationMins} mins
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Medical Disclaimer */}
      <div
        className="flex items-start gap-2.5 p-3.5 rounded-[16px] border border-[#6D4AE0]/18 text-[11px] text-[#5A5280]"
        style={{ background: 'rgba(246, 240, 255, 0.85)' }}
      >
        <ShieldAlert className="w-4 h-4 text-[#6D4AE0] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#2A2150]">Wellness Screening Aid Only:</strong> This report estimates vocal strain and
          visible neck contour—it is not a medical diagnosis. Never change thyroid medication
          without consulting an Endocrinologist or ENT specialist.
        </p>
      </div>
    </div>
  );
}