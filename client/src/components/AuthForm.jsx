import { useState } from 'react';
import { Activity, Mail, Lock, User } from 'lucide-react';
import API from '../api';

export default function AuthForm({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const payload = isLogin
        ? { email: form.email, password: form.password }
        : form;

      const { data } = await API.post(endpoint, payload);
      localStorage.setItem('thyropulse_token', data.token);
      localStorage.setItem('thyropulse_user', JSON.stringify(data.user));
      onAuthSuccess(data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center px-4 py-8 bg-gradient-to-br from-[#F4FBFA] via-[#EEF4FF] to-[#F8F1FF]">
      {/* Floating Ambient Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        <div className="animate-orb-slow -top-24 -left-24 absolute w-96 h-96 rounded-full bg-teal-200/50 blur-3xl" />
        <div className="animate-orb-reverse top-1/4 -right-24 absolute w-[26rem] h-[26rem] rounded-full bg-violet-200/45 blur-3xl" />
        <div className="animate-orb-slow -bottom-28 left-1/3 absolute w-80 h-80 rounded-full bg-rose-200/35 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-teal-500/15 rounded-3xl p-8 shadow-[0_24px_56px_-16px_rgba(13,148,136,0.18)] animate-card-enter">
        <div className="flex items-center justify-center gap-2.5 mb-2 animate-logo-pulse">
          <span className="p-2 rounded-2xl bg-gradient-to-br from-teal-500 via-cyan-500 to-violet-500 text-white shadow-md shadow-teal-500/25">
            <Activity className="w-6 h-6" />
          </span>
          <h1 className="font-display text-2xl font-bold tracking-tight bg-gradient-to-r from-teal-600 via-cyan-600 to-violet-600 bg-clip-text text-transparent">
            ThyroPulse
          </h1>
        </div>
        <p className="text-center text-sm text-slate-600 mb-6">
          Voice & Vision Thyroid Strain Screening + Cycle Tracker
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm animate-field-enter">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="animate-field-enter">
              <label className="block text-xs font-medium text-slate-700 mb-1.5">Full Name</label>
              <div className="relative group">
                <User className="w-4 h-4 text-slate-400 group-focus-within:text-teal-600 transition-colors duration-200 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full bg-white/95 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all duration-200"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Email</label>
            <div className="relative group">
              <Mail className="w-4 h-4 text-slate-400 group-focus-within:text-teal-600 transition-colors duration-200 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full bg-white/95 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all duration-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Password</label>
            <div className="relative group">
              <Lock className="w-4 h-4 text-slate-400 group-focus-within:text-teal-600 transition-colors duration-200 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-white/95 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all duration-200"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`btn-shimmer w-full bg-gradient-to-r from-teal-500 via-cyan-500 to-sky-500 hover:from-teal-400 hover:via-cyan-400 hover:to-sky-400 disabled:opacity-50 disabled:hover:translate-y-0 text-white font-semibold py-2.5 rounded-xl shadow-[var(--shadow-primary-btn)] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/30 ${
              loading ? 'btn-shimmer-loading' : ''
            }`}
          >
            {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 mt-6">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            className="text-teal-600 hover:text-teal-700 hover:underline font-semibold cursor-pointer transition-colors"
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}