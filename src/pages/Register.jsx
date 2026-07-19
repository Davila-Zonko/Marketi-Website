import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

export default function Register() {
  const [pseudo, setPseudo] = useState(false);
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-md card-premium rounded-2xl p-9 shadow-sm">
        <Link to="/"><Logo className="mb-8" /></Link>
        <h1 className="font-serif font-medium text-2xl text-navy mb-1">Join Marketi</h1>
        <p className="text-sm text-ink-soft mb-8">Free forever. No subscriptions, no hidden fees.</p>
        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="text-xs font-medium text-ink-soft block mb-1.5">Full name</label>
            <input type="text" className="w-full bg-bg rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-navy/20" placeholder="Your name" />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-soft block mb-1.5">Email or phone</label>
            <input type="text" className="w-full bg-bg rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-navy/20" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-soft block mb-1.5">Password</label>
            <input type="password" className="w-full bg-bg rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-navy/20" placeholder="••••••••" />
          </div>
          <div className="flex items-center justify-between bg-bg rounded-xl px-4 py-3">
            <div>
              <b className="text-sm text-ink block">Use a pseudonym</b>
              <span className="text-xs text-ink-soft">Trade without revealing your real identity.</span>
            </div>
            <button type="button" onClick={() => setPseudo(!pseudo)} className={`w-11 h-6 rounded-full relative transition-colors ${pseudo ? 'bg-navy' : 'bg-navy/20'}`}>
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all ${pseudo ? 'left-5' : 'left-0.5'}`}/>
            </button>
          </div>
          <button type="submit" className="btn-gold justify-center mt-2">Create account</button>
        </form>
        <p className="text-sm text-ink-soft text-center mt-7">
          Already have an account? <Link to="/login" className="text-navy font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
