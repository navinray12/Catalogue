import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../utils/store';

export default function AdminLogin() {
  const { login, isLoading, error } = useAuthStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await login(form.username, form.password);
    if (ok) navigate('/admin/dashboard');
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg,#0D0D0D,#1A0A0F)' }}
    >
      <div
        className="w-full max-w-sm p-10 rounded-lg border text-center"
        style={{ background: '#1A1A1A', borderColor: 'rgba(201,152,42,0.2)' }}
      >
        <div className="font-serif text-3xl text-amber-500 mb-1">
          Sha<em className="text-rose-700">gun</em>
        </div>
        <p className="text-[11px] tracking-[3px] uppercase text-white/40 mb-10">Admin Dashboard</p>

        {error && (
          <div className="mb-6 text-sm text-red-400 bg-red-900/20 border border-red-800/30 rounded px-4 py-3">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          <div>
            <label className="block text-[11px] tracking-[2px] uppercase text-white/40 mb-2">Username</label>
            <input
              type="text"
              value={form.username}
              onChange={e => setForm({ ...form, username: e.target.value })}
              placeholder="admin"
              required
              className="w-full bg-black/50 border rounded px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-amber-500 transition-colors"
              style={{ borderColor: 'rgba(201,152,42,0.2)' }}
            />
          </div>
          <div>
            <label className="block text-[11px] tracking-[2px] uppercase text-white/40 mb-2">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              required
              className="w-full bg-black/50 border rounded px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-amber-500 transition-colors"
              style={{ borderColor: 'rgba(201,152,42,0.2)' }}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-900 py-3.5 text-xs tracking-[2px] uppercase rounded transition-all font-medium mt-2"
          >
            {isLoading ? 'Signing in...' : 'Sign In →'}
          </button>
        </form>
      </div>
    </div>
  );
}
