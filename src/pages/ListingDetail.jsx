import { useParams, Link } from 'react-router-dom';
import { Repeat2, ShieldCheck, FileText, MapPin, MessageCircle } from 'lucide-react';
import { listings } from '../data/mockData';

export default function ListingDetail() {
  const { id } = useParams();
  const listing = listings.find((l) => l.id === Number(id)) || listings[0];

  return (
    <div className="pt-28 pb-24 bg-bg dark:bg-[#0F172A] min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <Link to="/browse" className="text-sm text-ink-soft hover:text-navy transition-colors">← Back to browsing</Link>
        <div className="grid md:grid-cols-2 gap-10 mt-6">
          <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-navy to-navy-soft flex items-center justify-center relative">
            <span className="font-serif italic text-white/40 text-2xl">{listing.category}</span>
            {listing.trocEligible && (
              <span className="absolute top-4 left-4 bg-white/90 text-navy text-xs font-mono font-semibold px-3 py-1.5 rounded-full flex items-center gap-1">
                <Repeat2 size={13}/> TROC eligible
              </span>
            )}
          </div>

          <div>
            <p className="eyebrow text-gold-rich">{listing.category}</p>
            <h1 className="font-serif font-medium text-3xl md:text-4xl text-navy dark:text-slate-100 mt-3">{listing.title}</h1>
            <div className="flex items-center gap-2 text-sm text-ink-soft mt-3">
              <MapPin size={14}/> {listing.city} · Sold by {listing.seller}
            </div>
            <div className="text-3xl font-semibold text-ink dark:text-slate-200 mt-6">{listing.price.toLocaleString()} FCFA</div>
            <p className="text-sm text-ink-soft dark:text-slate-400 mt-2">Condition: <span className="font-medium text-ink dark:text-slate-200">{listing.condition}</span></p>

            <div className="flex flex-wrap gap-3 mt-8">
              <button className="btn-gold">Buy now</button>
              {listing.trocEligible && <button className="btn-navy"><Repeat2 size={16}/> Propose a swap</button>}
              <Link to="/messages" className="btn-outline"><MessageCircle size={16}/> Message seller</Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-10">
              <div className="card-premium rounded-xl p-5 flex gap-3">
                <FileText size={20} className="text-gold shrink-0"/>
                <div>
                  <b className="text-sm text-navy block">Marketi Bill</b>
                  <span className="text-xs text-ink-soft">Included automatically with every purchase.</span>
                </div>
              </div>
              <div className="card-premium rounded-xl p-5 flex gap-3">
                <ShieldCheck size={20} className="text-green shrink-0"/>
                <div>
                  <b className="text-sm text-navy block">Marketi Protection</b>
                  <span className="text-xs text-ink-soft">Optional coverage switch on at checkout.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
