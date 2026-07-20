import { Repeat2, ArrowRight } from 'lucide-react';
import ListingCard from '../components/ListingCard';
import { listings } from '../data/mockData';

export default function Troc() {
  const trocItems = listings.filter((l) => l.trocEligible);
  return (
    <div className="pt-28 pb-24 bg-bg dark:bg-[#0F172A] min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-xl mb-12">
          <p className="eyebrow text-gold-rich flex items-center gap-2"><Repeat2 size={14}/> TROC — Intelligent exchange</p>
          <h1 className="font-serif font-medium text-3xl md:text-4xl text-navy dark:text-slate-100 mt-4">Swap instead of sell.</h1>
          <p className="text-ink-soft dark:text-slate-400 mt-4 leading-relaxed">Pick something you own, and Marketi matches you with listings of comparable value. No cash needs to change hands — just a fair trade between two people who both come out ahead.</p>
        </div>

        <div className="bg-navy rounded-2xl p-8 md:p-10 mb-14 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="text-white">
            <b className="font-serif text-xl block mb-1">Ready to propose a trade?</b>
            <span className="text-white/60 text-sm">List what you're offering and we'll suggest matches automatically.</span>
          </div>
          <button className="btn-gold whitespace-nowrap">Start a TROC <ArrowRight size={16}/></button>
        </div>

        <h2 className="font-serif text-xl text-navy dark:text-slate-100 font-medium mb-5">Items open to exchange</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {trocItems.map((l, i) => <ListingCard key={l.id} listing={l} index={i} />)}
        </div>
      </div>
    </div>
  );
}
