import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

export default function Login() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-md card-premium rounded-2xl p-9 shadow-sm">
        <Link to="/"><Logo className="mb-8" /></Link>
        <h1 className="font-serif font-medium text-2xl text-navy mb-1">Welcome back</h1>
        <p className="text-sm text-ink-soft mb-8">Sign in to manage your listings, messages, and rewards.</p>
        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="text-xs font-medium text-ink-soft block mb-1.5">Email or phone</label>
            <input type="text" className="w-full bg-bg rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-navy/20" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-soft block mb-1.5">Password</label>
            <input type="password" className="w-full bg-bg rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-navy/20" placeholder="••••••••" />
          </div>
          <button type="submit" className="btn-gold justify-center mt-2">Sign in</button>
        </form>
        <p className="text-sm text-ink-soft text-center mt-7">
          New to Marketi? <Link to="/register" className="text-navy font-semibold">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
