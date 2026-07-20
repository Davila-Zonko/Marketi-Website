import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-cta-gradient dark:bg-navy-deep text-white/55 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap justify-between gap-10 pb-10 border-b border-gold/15 dark:border-gold/10">
          <Logo light />
          <div className="flex flex-wrap gap-14">
            <div>
              <p className="eyebrow text-white/40 mb-4">Explore</p>
              <div className="flex flex-col gap-3 text-sm">
                <Link to="/browse" className="hover:text-gold transition-colors">Browse listings</Link>
                <Link to="/troc" className="hover:text-gold transition-colors">TROC exchange</Link>
                <Link to="/sell" className="hover:text-gold transition-colors">Sell an item</Link>
              </div>
            </div>
            <div>
              <p className="eyebrow text-white/40 mb-4">Marketi</p>
              <div className="flex flex-col gap-3 text-sm">
                <a href="#" className="hover:text-gold transition-colors">About</a>
                <a href="#" className="hover:text-gold transition-colors">Marketi Protection</a>
                <a href="#" className="hover:text-gold transition-colors">Contact</a>
              </div>
            </div>
            <div>
              <p className="eyebrow text-white/40 mb-4">Follow</p>
              <div className="flex flex-col gap-3 text-sm">
                <a href="#" className="hover:text-gold transition-colors">Instagram</a>
                <a href="#" className="hover:text-gold transition-colors">TikTok</a>
                <a href="#" className="hover:text-gold transition-colors">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 pt-6 text-xs">
          <span>© 2026 Marketi. Built by Cameroonian youth, for everyone.</span>
          <span>Luxury made available.</span>
        </div>
      </div>
    </footer>
  );
}
