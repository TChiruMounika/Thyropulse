import { useState } from 'react';
import { Activity, Mail, Lock, User } from 'lucide-react';
import API from '../api';
import BackgroundScene from './BackgroundScene';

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
    <div
      className="min-h-screen relative overflow-hidden flex items-center justify-center px-4 py-8 text-[#2A2150]"
      style={{ background: 'linear-gradient(135deg,#FBF5FF 0%,#FFF1F6 55%,#FFF6EC 100%)', backgroundAttachment: 'fixed' }}
    >
      <BackgroundScene />

      <div className="relative z-10 w-full max-w-[448px] tp-card p-8 tp-auth-enter">
        <div className="flex items-center justify-center gap-2.5 mb-2">
          <span
            className="w-[38px] h-[38px] rounded-[12px] flex items-center justify-center shrink-0"
            style={{
              background: 'linear-gradient(135deg, #6D4AE0, #A23FB8)',
              boxShadow: '0 8px 20px rgba(109, 74, 224, 0.30)',
            }}
          >
            <Activity className="w-5 h-5 text-white" />
          </span>
          <h1 className="text-2xl font-bold tracking-[-0.01em] bg-gradient-to-r from-[#6D4AE0] to-[#A23FB8] bg-clip-text text-transparent">
            ThyroPulse
          </h1>
        </div>
        <p className="text-center text-sm text-[#5A5280] mb-6">
          Voice & Vision Thyroid Strain Screening + Cycle Tracker
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-[12px] bg-[#FFE4E6] border border-[#FECDD3] text-[#BE123C] text-sm tp-field-enter">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="tp-field-enter">
              <label className="block text-xs font-semibold text-[#2A2150] mb-1.5">Full Name</label>
              <div className="relative group">
                <User className="w-4 h-4 text-[#5A5280] group-focus-within:text-[#6D4AE0] transition-colors duration-200 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="tp-input w-full min-h-[44px] pl-10 pr-3.5 py-2.5 text-sm placeholder:text-[#5A5280]/60"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#2A2150] mb-1.5">Email</label>
            <div className="relative group">
              <Mail className="w-4 h-4 text-[#5A5280] group-focus-within:text-[#6D4AE0] transition-colors duration-200 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="tp-input w-full min-h-[44px] pl-10 pr-3.5 py-2.5 text-sm placeholder:text-[#5A5280]/60"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2A2150] mb-1.5">Password</label>
            <div className="relative group">
              <Lock className="w-4 h-4 text-[#5A5280] group-focus-within:text-[#6D4AE0] transition-colors duration-200 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="tp-input w-full min-h-[44px] pl-10 pr-3.5 py-2.5 text-sm placeholder:text-[#5A5280]/60"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="tp-btn-primary w-full min-h-[44px] font-semibold py-2.5 rounded-[12px] disabled:opacity-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D4AE0]"
          >
            {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-[#5A5280] mt-6">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            className="text-[#6D4AE0] hover:text-[#A23FB8] hover:underline font-semibold cursor-pointer transition-colors"
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}