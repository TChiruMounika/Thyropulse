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
      <div className="grid sm:grid-cols-3 gap-4 stagger-children">
        <div className="bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-rose-500/12 rounded-3xl p-5 shadow-[0_12px_32px_-12px_rgba(244,63,94,0.12)] card-hover">
          <p className="text-xs font-medium text-slate-500">Average Cycle Length</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1">
            {summary?.avgCycleLength ?? 28} <span className="text-sm font-normal text-slate-500">days</span>
          </p>
        </div>

        <div className="bg-gradient-to-br from-rose-50/90 via-white/85 to-orange-50/85 backdrop-blur-xl border border-white/90 ring-1 ring-rose-500/15 rounded-3xl p-5 shadow-[0_12px_32px_-12px_rgba(244,63,94,0.14)] card-hover">
          <p className="text-xs font-medium text-slate-500">Predicted Next Cycle</p>
          <p className="font-display text-2xl font-bold bg-gradient-to-r from-rose-600 to-orange-500 bg-clip-text text-transparent mt-1">
            {summary?.predictedNextDate ? formatDate(summary.predictedNextDate) : 'Log 1st cycle'}
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-rose-500/12 rounded-3xl p-5 shadow-[0_12px_32px_-12px_rgba(244,63,94,0.12)] card-hover">
          <p className="text-xs font-medium text-slate-500">Regularity Status</p>
          {summary?.irregularCount > 0 ? (
            <p className="text-sm font-semibold text-amber-600 mt-2 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {summary.irregularCount} irregular cycle(s) flagged
            </p>
          ) : (
            <p className="text-sm font-semibold text-emerald-600 mt-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Within normal range (21–35d)
            </p>
          )}
        </div>
      </div>

      {/* Log New Cycle Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-rose-500/12 rounded-3xl p-6 space-y-4 shadow-[0_12px_36px_-12px_rgba(244,63,94,0.12)]"
      >
        <h2 className="font-display text-lg font-semibold text-slate-900 flex items-center gap-2.5">
          <span className="p-1.5 rounded-xl bg-rose-50 border border-rose-100 text-rose-500">
            <PlusCircle className="w-4 h-4" />
          </span>
          Log Monthly Cycle
        </h2>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Start Date *</label>
            <input
              type="date"
              required
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              className="w-full bg-white/95 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 shadow-2xs focus:outline-none focus:border-rose-400 focus:ring-4 focus:ring-rose-500/15 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">End Date (Optional)</label>
            <input
              type="date"
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              className="w-full bg-white/95 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 shadow-2xs focus:outline-none focus:border-rose-400 focus:ring-4 focus:ring-rose-500/15 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Flow Intensity</label>
            <select
              value={form.flowIntensity}
              onChange={(e) => setForm({ ...form, flowIntensity: e.target.value })}
              className="w-full bg-white/95 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 shadow-2xs focus:outline-none focus:border-rose-400 focus:ring-4 focus:ring-rose-500/15 transition-all duration-200"
            >
              <option value="Light">Light</option>
              <option value="Medium">Medium</option>
              <option value="Heavy">Heavy</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-2">Thyroid-Linked Symptoms</label>
          <div className="flex flex-wrap gap-2">
            {SYMPTOM_OPTIONS.map((symptom) => {
              const active = form.symptoms.includes(symptom);
              return (
                <button
                  key={symptom}
                  type="button"
                  onClick={() => toggleSymptom(symptom)}
                  className={`text-xs px-3.5 py-1.5 rounded-full border transition-all duration-200 active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/40 ${
                    active
                      ? 'bg-gradient-to-r from-rose-500/15 to-orange-400/15 border-rose-300 text-rose-700 font-semibold shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-rose-200 hover:text-rose-700 hover:bg-rose-50/40'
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
          className={`btn-shimmer bg-gradient-to-r from-rose-500 via-pink-500 to-orange-400 hover:from-rose-400 hover:via-pink-400 hover:to-orange-300 disabled:opacity-50 disabled:hover:translate-y-0 text-white font-semibold text-sm px-6 py-2.5 rounded-xl shadow-[var(--shadow-rose-btn)] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-500/30 ${
            submitting ? 'btn-shimmer-loading' : ''
          }`}
        >
          {submitting ? 'Saving...' : 'Save Cycle Entry'}
        </button>
      </form>

      {/* Past Cycle Logs */}
      <div className="bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-rose-500/12 rounded-3xl p-6 shadow-[0_12px_36px_-12px_rgba(244,63,94,0.12)]">
        <h3 className="font-display text-base font-semibold text-slate-900 flex items-center gap-2.5 mb-4">
          <span className="p-1.5 rounded-xl bg-rose-50 border border-rose-100 text-rose-500">
            <Calendar className="w-4 h-4" />
          </span>
          Cycle History
        </h3>

        {loading ? (
          <p className="text-sm text-slate-500 animate-pulse">Loading cycle history...</p>
        ) : !summary?.logs?.length ? (
          <p className="text-sm text-slate-500">No cycles logged yet. Add your first entry above.</p>
        ) : (
          <div className="space-y-3 stagger-children">
            {summary.logs.map((log) => (
              <div
                key={log._id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white/90 border border-rose-100/90 shadow-2xs card-hover"
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-slate-900">
                      {formatDate(log.startDate)}
                      {log.endDate ? ` → ${formatDate(log.endDate)}` : ''}
                    </span>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-100">
                      {log.flowIntensity} Flow
                    </span>
                    {log.isIrregular && (
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700">
                        Irregular ({log.cycleLengthDays}d)
                      </span>
                    )}
                  </div>
                  {log.symptoms?.length > 0 && (
                    <p className="text-xs text-slate-600 mt-1">
                      Symptoms: {log.symptoms.join(', ')}
                    </p>
                  )}
                </div>

                {log.cycleLengthDays && !log.isIrregular && (
                  <span className="text-xs font-semibold text-rose-600">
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