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
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-400">Average Cycle Length</p>
          <p className="text-2xl font-bold text-white mt-1">
            {summary?.avgCycleLength ?? 28} <span className="text-sm font-normal text-slate-400">days</span>
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-400">Predicted Next Cycle</p>
          <p className="text-2xl font-bold text-teal-400 mt-1">
            {summary?.predictedNextDate ? formatDate(summary.predictedNextDate) : 'Log 1st cycle'}
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-400">Regularity Status</p>
          {summary?.irregularCount > 0 ? (
            <p className="text-sm font-semibold text-amber-400 mt-2 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {summary.irregularCount} irregular cycle(s) flagged
            </p>
          ) : (
            <p className="text-sm font-semibold text-emerald-400 mt-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Within normal range (21–35d)
            </p>
          )}
        </div>
      </div>

      {/* Log New Cycle Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4"
      >
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <PlusCircle className="w-5 h-5 text-teal-400" />
          Log Monthly Cycle
        </h2>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Start Date *</label>
            <input
              type="date"
              required
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">End Date (Optional)</label>
            <input
              type="date"
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Flow Intensity</label>
            <select
              value={form.flowIntensity}
              onChange={(e) => setForm({ ...form, flowIntensity: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500"
            >
              <option value="Light">Light</option>
              <option value="Medium">Medium</option>
              <option value="Heavy">Heavy</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs text-slate-400 mb-2">Thyroid-Linked Symptoms</label>
          <div className="flex flex-wrap gap-2">
            {SYMPTOM_OPTIONS.map((symptom) => {
              const active = form.symptoms.includes(symptom);
              return (
                <button
                  key={symptom}
                  type="button"
                  onClick={() => toggleSymptom(symptom)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition cursor-pointer ${
                    active
                      ? 'bg-teal-500/20 border-teal-400 text-teal-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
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
          className="bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-semibold text-sm px-5 py-2.5 rounded-lg transition cursor-pointer"
        >
          {submitting ? 'Saving...' : 'Save Cycle Entry'}
        </button>
      </form>

      {/* Past Cycle Logs */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-base font-semibold text-white flex items-center gap-2 mb-4">
          <Calendar className="w-4 h-4 text-teal-400" />
          Cycle History
        </h3>

        {loading ? (
          <p className="text-sm text-slate-400">Loading cycle history...</p>
        ) : !summary?.logs?.length ? (
          <p className="text-sm text-slate-400">No cycles logged yet. Add your first entry above.</p>
        ) : (
          <div className="space-y-3">
            {summary.logs.map((log) => (
              <div
                key={log._id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-950/70 border border-slate-800"
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-white">
                      {formatDate(log.startDate)}
                      {log.endDate ? ` → ${formatDate(log.endDate)}` : ''}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      {log.flowIntensity} Flow
                    </span>
                    {log.isIrregular && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400">
                        Irregular ({log.cycleLengthDays}d)
                      </span>
                    )}
                  </div>
                  {log.symptoms?.length > 0 && (
                    <p className="text-xs text-slate-400 mt-1">
                      Symptoms: {log.symptoms.join(', ')}
                    </p>
                  )}
                </div>

                {log.cycleLengthDays && !log.isIrregular && (
                  <span className="text-xs font-medium text-teal-400">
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