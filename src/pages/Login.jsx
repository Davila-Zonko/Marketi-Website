import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';

const AUTH_KEY = 'marketi-auth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { email, password };
    localStorage.setItem(AUTH_KEY, JSON.stringify(data));
    navigate('/messages');
  };

  return (
    <div className="min-h-screen bg-bg dark:bg-[#0F172A] flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-md card-premium rounded-2xl p-9 shadow-sm">
        <Link to="/"><Logo className="mb-8" /></Link>
        <h1 className="font-serif font-medium text-2xl text-navy dark:text-slate-100 mb-1">Welcome back</h1>
        <p className="text-sm text-ink-soft dark:text-slate-400 mb-8">Sign in to chat with the Marketi assistant and manage your listings.</p>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-xs font-medium text-ink-soft dark:text-slate-400 block mb-1.5">Email or phone</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-bg dark:bg-slate-800 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-navy/20 dark:text-slate-100" placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-soft dark:text-slate-400 block mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-bg dark:bg-slate-800 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-navy/20 dark:text-slate-100" placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn-gold justify-center mt-2">Sign in</button>
        </form>
        <p className="text-sm text-ink-soft dark:text-slate-400 text-center mt-7">
          New to Marketi? <Link to="/register" className="text-navy dark:text-slate-100 font-semibold">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
