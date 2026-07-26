import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, MessageCircle, User, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import Logo from './Logo';

const AUTH_KEY = 'marketi-auth';

export default function Navbar({ transparentOnTop = false }) {
  const [scrolled, setScrolled] = useState(!transparentOnTop);
  const [open, setOpen] = useState(false);
  const [isAuth, setIsAuth] = useState(() => !!localStorage.getItem(AUTH_KEY));
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!transparentOnTop) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [transparentOnTop]);

  useEffect(() => {
    setIsAuth(!!localStorage.getItem(AUTH_KEY));
  }, []);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${isActive ? 'text-gold' : scrolled ? 'text-navy dark:text-slate-100 hover:opacity-70' : 'text-white/85 hover:opacity-70'}`;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-sm py-3.5 border-b border-gold/15' : 'bg-transparent py-5'}`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link to="/"><Logo light={!scrolled} /></Link>
        <div className="hidden md:flex items-center gap-6">
          <NavLink to="/browse" className={linkClass}>Browse</NavLink>
          <NavLink to="/troc" className={linkClass}>TROC</NavLink>
          <NavLink to="/messages" className={linkClass}>
            <span className="inline-flex items-center gap-1.5"><MessageCircle size={16}/> Messages</span>
          </NavLink>
          <NavLink to={isAuth ? "/dashboard" : "/login"} className={linkClass}>
            <span className="inline-flex items-center gap-1.5"><User size={16}/> Account</span>
          </NavLink>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors ${scrolled ? 'text-navy dark:text-slate-100 hover:bg-gold/10' : 'text-white/85 hover:bg-white/10'}`}
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link to="/sell" className="btn-gold text-sm py-2.5 px-5">Sell an item</Link>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors ${scrolled ? 'text-navy dark:text-slate-100' : 'text-white/85'}`}
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className={`${scrolled ? 'text-navy dark:text-slate-100' : 'text-white'}`} onClick={() => setOpen(!open)}>
            {open ? <X size={24}/> : <Menu size={24}/>}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-white dark:bg-slate-800 shadow-lg px-6 py-5 flex flex-col gap-4 mt-2">
          <NavLink to="/browse" onClick={() => setOpen(false)} className="text-navy dark:text-slate-100 font-medium">Browse</NavLink>
          <NavLink to="/troc" onClick={() => setOpen(false)} className="text-navy dark:text-slate-100 font-medium">TROC</NavLink>
          <NavLink to="/messages" onClick={() => setOpen(false)} className="text-navy dark:text-slate-100 font-medium">Messages</NavLink>
          <NavLink to={isAuth ? "/dashboard" : "/login"} onClick={() => setOpen(false)} className="text-navy dark:text-slate-100 font-medium">Account</NavLink>
          <Link to="/sell" onClick={() => setOpen(false)} className="btn-gold text-sm justify-center">Sell an item</Link>
        </div>
      )}
    </nav>
  );
}
