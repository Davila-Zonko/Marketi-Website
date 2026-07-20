import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import Logo from '../components/Logo';
import { countries } from '../data/countries';

const AUTH_KEY = 'marketi-auth';

export default function Register() {
  const [pseudo, setPseudo] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [countryOpen, setCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const countryRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClick = (e) => {
      if (countryRef.current && !countryRef.current.contains(e.target)) {
        setCountryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const filteredCountries = countries.filter((c) =>
    c.name.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { name, email, password, usePseudonym: pseudo, country: selectedCountry };
    localStorage.setItem(AUTH_KEY, JSON.stringify(data));
    navigate('/messages');
  };

  return (
    <div className="min-h-screen bg-bg dark:bg-[#0F172A] flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-md card-premium rounded-2xl p-9 shadow-sm">
        <Link to="/"><Logo className="mb-8" /></Link>
        <h1 className="font-serif font-medium text-2xl text-navy dark:text-slate-100 mb-1">Join Marketi</h1>
        <p className="text-sm text-ink-soft dark:text-slate-400 mb-8">Free forever. No subscriptions, no hidden fees.</p>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-xs font-medium text-ink-soft dark:text-slate-400 block mb-1.5">Full name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-bg dark:bg-slate-800 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-navy/20 dark:text-slate-100" placeholder="Your name"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-soft dark:text-slate-400 block mb-1.5">Email or phone</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-bg dark:bg-slate-800 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-navy/20 dark:text-slate-100" placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-soft dark:text-slate-400 block mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-bg dark:bg-slate-800 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-navy/20 dark:text-slate-100" placeholder="••••••••"
            />
          </div>

          {/* Country selector */}
          <div ref={countryRef} className="relative">
            <label className="text-xs font-medium text-ink-soft dark:text-slate-400 block mb-1.5">Country of origin</label>
            <button
              type="button"
              onClick={() => { setCountryOpen(!countryOpen); setCountrySearch(''); }}
              className="w-full bg-bg dark:bg-slate-800 rounded-xl px-4 py-3 text-sm outline-none text-left flex items-center justify-between gap-2 focus:ring-2 focus:ring-navy/20 dark:text-slate-100"
            >
              {selectedCountry ? (
                <span className="flex items-center gap-2">
                  <span className="text-lg">{selectedCountry.flag}</span>
                  <span>{selectedCountry.name}</span>
                </span>
              ) : (
                <span className="text-ink-soft dark:text-slate-400">Select your country</span>
              )}
              <ChevronDown size={16} className={`text-ink-soft transition-transform ${countryOpen ? 'rotate-180' : ''}`} />
            </button>

            {countryOpen && (
              <div className="absolute bottom-full mb-1 left-0 right-0 z-50 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gold/15 max-h-60 overflow-hidden flex flex-col">
                <div className="p-2 border-b border-gold/10">
                  <div className="flex items-center gap-2 bg-bg dark:bg-slate-700 rounded-lg px-3 py-2">
                    <Search size={14} className="text-ink-soft shrink-0" />
                    <input
                      type="text"
                      value={countrySearch}
                      onChange={(e) => setCountrySearch(e.target.value)}
                      placeholder="Search countries..."
                      className="bg-transparent outline-none text-sm flex-1 dark:text-slate-100"
                      autoFocus
                    />
                  </div>
                </div>
                <div className="overflow-y-auto flex-1">
                  {filteredCountries.length === 0 ? (
                    <div className="px-4 py-6 text-center text-sm text-ink-soft">No countries found</div>
                  ) : (
                    filteredCountries.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => { setSelectedCountry(c); setCountryOpen(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 transition-colors hover:bg-bg dark:hover:bg-slate-700 ${
                          selectedCountry?.code === c.code ? 'bg-bg dark:bg-slate-700 font-medium' : ''
                        }`}
                      >
                        <span className="text-lg">{c.flag}</span>
                        <span className="dark:text-slate-200">{c.name}</span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between bg-bg dark:bg-slate-800 rounded-xl px-4 py-3">
            <div>
              <b className="text-sm text-ink dark:text-slate-200 block">Use a pseudonym</b>
              <span className="text-xs text-ink-soft dark:text-slate-400">Trade without revealing your real identity.</span>
            </div>
            <button type="button" onClick={() => setPseudo(!pseudo)} className={`w-11 h-6 rounded-full relative transition-colors ${pseudo ? 'bg-navy' : 'bg-navy/20'}`}>
              <span className={`absolute top-0.5 w-5 h-5 bg-white dark:bg-slate-300 rounded-full transition-all ${pseudo ? 'left-5' : 'left-0.5'}`}/>
            </button>
          </div>
          <button type="submit" className="btn-gold justify-center mt-2">Create account</button>
        </form>
        <p className="text-sm text-ink-soft dark:text-slate-400 text-center mt-7">
          Already have an account? <Link to="/login" className="text-navy dark:text-slate-100 font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
