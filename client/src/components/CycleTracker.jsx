import { useState, useEffect } from 'react';
import { Calendar, PlusCircle, AlertCircle, CheckCircle2 } from 'lucide-react';
import API from '../api';

const SYMPTOM_OPTIONS = [
  'Neck Tightness',
  'Fatigue',
  'Mood Swings',
  'Voice Hoarseness',
  'Cramps',
  'Cold Sensitivity',
];

export default function CycleTracker() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    startDate: '',
    endDate: '',
    flowIntensity: 'Medium',
    symptoms: [],
  });

  const fetchSummary = async () => {
    try {
      const { data } = await API.get('/cycles/summary');
      setSummary(data);
    } catch (err) {
      console.error('Failed to load cycle summary:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const toggleSymptom = (symptom) => {
    setForm((prev) => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter((s) => s !== symptom)
        : [...prev.symptoms, symptom],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.startDate) return;
    setSubmitting(true);

    try {
      await API.post('/cycles', form);
      setForm({ startDate: '', endDate: '', flowIntensity: 'Medium', symptoms: [] });
      await fetchSummary();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save cycle log');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (d) =>
    d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

  return (
    <div className="space-y-6">
      {/* Top Summary Cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="tp-card tp-card-hover p-5 tp-fade-up" style={{ animationDelay: '0ms' }}>
          <p className="text-xs font-medium text-[#5A5280]">Average Cycle Length</p>
          <p className="text-2xl font-bold text-[#2A2150] mt-1">
            {summary?.avgCycleLength ?? 28} <span className="text-sm font-normal text-[#5A5280]">days</span>
          </p>
        </div>

        <div
          className="tp-card tp-card-hover p-5 tp-fade-up"
          style={{
            animationDelay: '80ms',
            background: 'linear-gradient(135deg, rgba(255,241,246,0.92), rgba(255,217,168,0.38))',
          }}
        >
          <p className="text-xs font-medium text-[#5A5280]">Predicted Next Cycle</p>
          <p className="text-2xl font-bold bg-gradient-to-r from-[#A23FB8] to-[#E879B9] bg-clip-text text-transparent mt-1">
            {summary?.predictedNextDate ? formatDate(summary.predictedNextDate) : 'Log 1st cycle'}
          </p>
        </div>

        <div className="tp-card tp-card-hover p-5 tp-fade-up" style={{ animationDelay: '160ms' }}>
          <p className="text-xs font-medium text-[#5A5280]">Regularity Status</p>
          {summary?.irregularCount > 0 ? (
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#92400E] bg-[#FEF3C7] border border-[#FDE68A] px-3 py-1 rounded-full mt-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {summary.irregularCount} irregular cycle(s) flagged
            </p>
          ) : (
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] bg-[#D1FAE5] border border-[#A7F3D0] px-3 py-1 rounded-full mt-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Within normal range (21–35d)
            </p>
          )}
        </div>
      </div>

      {/* Log New Cycle Form */}
      <form
        onSubmit={handleSubmit}
        className="tp-card p-[26px] space-y-4"
      >
        <h2 className="text-[20px] font-bold tracking-[-0.01em] text-[#2A2150] flex items-center gap-2">
          <PlusCircle className="w-5 h-5 text-[#E879B9]" />
          Log Monthly Cycle
        </h2>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#2A2150] mb-1.5">Start Date *</label>
            <input
              type="date"
              required
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              className="tp-input w-full min-h-[44px] px-3.5 py-2 text-sm focus:!border-[#E879B9] focus:!shadow-[0_0_0_4px_rgba(232,121,185,0.18)]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2A2150] mb-1.5">End Date (Optional)</label>
            <input
              type="date"
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              className="tp-input w-full min-h-[44px] px-3.5 py-2 text-sm focus:!border-[#E879B9] focus:!shadow-[0_0_0_4px_rgba(232,121,185,0.18)]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2A2150] mb-1.5">Flow Intensity</label>
            <select
              value={form.flowIntensity}
              onChange={(e) => setForm({ ...form, flowIntensity: e.target.value })}
              className="tp-input w-full min-h-[44px] px-3.5 py-2 text-sm focus:!border-[#E879B9] focus:!shadow-[0_0_0_4px_rgba(232,121,185,0.18)]"
            >
              <option value="Light">Light</option>
              <option value="Medium">Medium</option>
              <option value="Heavy">Heavy</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#2A2150] mb-2">Thyroid-Linked Symptoms</label>
          <div className="flex flex-wrap gap-2">
            {SYMPTOM_OPTIONS.map((symptom) => {
              const active = form.symptoms.includes(symptom);
              return (
                <button
                  key={symptom}
                  type="button"
                  onClick={() => toggleSymptom(symptom)}
                  style={
                    active
                      ? {
                          background: 'linear-gradient(135deg, rgba(232, 121, 185, 0.18), rgba(255, 217, 168, 0.55))',
                          borderColor: '#E879B9',
                        }
                      : undefined
                  }
                  className={`text-xs min-h-[44px] px-4 py-2 rounded-full border transition-all duration-200 active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E879B9] ${
                    active
                      ? 'text-[#2A2150] font-semibold shadow-2xs'
                      : 'bg-white border-[#6D4AE0]/18 text-[#5A5280] hover:border-[#E879B9] hover:text-[#2A2150] hover:bg-[#FFF1F6]'
                  }`}
                >
                  {symptom}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          style={{
            background: 'linear-gradient(135deg, #E879B9, #A23FB8)',
            boxShadow: '0 10px 24px rgba(232, 121, 185, 0.35)',
          }}
          className="min-h-[44px] hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.97] disabled:opacity-50 disabled:hover:translate-y-0 text-white font-semibold text-sm px-6 py-2.5 rounded-[12px] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E879B9]"
        >
          {submitting ? 'Saving...' : 'Save Cycle Entry'}
        </button>
      </form>

      {/* Past Cycle Logs */}
      <div className="tp-card p-[26px]">
        <h3 className="text-[18px] font-semibold text-[#2A2150] flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-[#E879B9]" />
          Cycle History
        </h3>

        {loading ? (
          <p className="text-sm text-[#5A5280] animate-pulse">Loading cycle history...</p>
        ) : !summary?.logs?.length ? (
          <p className="text-sm text-[#5A5280]">No cycles logged yet. Add your first entry above.</p>
        ) : (
          <div className="space-y-3">
            {summary.logs.map((log, index) => (
              <div
                key={log._id}
                style={{ animationDelay: `${index * 80}ms` }}
                className="tp-fade-up tp-card-hover flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-[18px] bg-white/90 border border-[#6D4AE0]/18"
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-[#2A2150]">
                      {formatDate(log.startDate)}
                      {log.endDate ? ` → ${formatDate(log.endDate)}` : ''}
                    </span>
                    <span
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-[#FFD9A8]"
                      style={{ background: '#FFEBD6', color: '#9A4B0C' }}
                    >
                      {log.flowIntensity} Flow
                    </span>
                    {log.isIrregular && (
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E]">
                        Irregular ({log.cycleLengthDays}d)
                      </span>
                    )}
                  </div>
                  {log.symptoms?.length > 0 && (
                    <p className="text-xs text-[#5A5280] mt-1">
                      Symptoms: {log.symptoms.join(', ')}
                    </p>
                  )}
                </div>

                {log.cycleLengthDays && !log.isIrregular && (
                  <span className="text-xs font-semibold text-[#A23FB8]">
                    {log.cycleLengthDays}-day cycle
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}