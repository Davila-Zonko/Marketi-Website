import { Link } from 'react-router-dom';
import { Repeat2 } from 'lucide-react';

const gradients = [
  'from-navy to-navy-soft', 'from-navy-soft to-navy', 'from-navy to-[#102C59]', 'from-[#102C59] to-navy-soft',
];

export default function ListingCard({ listing, index = 0 }) {
  const grad = gradients[index % gradients.length];
  return (
    <Link to={`/listing/${listing.id}`} className="group block card-premium rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-glow transition-all duration-300 dark:hover:shadow-glow">
      <div className={`aspect-[4/3] bg-gradient-to-br ${grad} relative flex items-center justify-center`}>
        <span className="font-serif italic text-lg" style={{ color: 'rgba(246,225,152,0.7)' }}>{listing.category}</span>
        {listing.trocEligible && (
          <span className="absolute top-3 left-3 glass text-navy dark:text-slate-100 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 border border-gold/25">
            <Repeat2 size={12}/> TROC
          </span>
        )}
        {listing.featured && (
          <span className="absolute top-3 right-3 bg-gold-gradient text-navy text-[11px] font-mono font-bold px-2.5 py-1 rounded-full">
            Featured
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-serif font-medium text-navy dark:text-slate-100 text-[16px] leading-snug group-hover:text-navy-soft dark:group-hover:text-gold transition-colors">{listing.title}</h3>
        <div className="flex items-center justify-between mt-2">
          <span className="font-semibold text-ink dark:text-slate-200">{listing.price.toLocaleString()} FCFA</span>
          <span className="text-xs text-ink-soft">{listing.condition}</span>
        </div>
        <div className="flex items-center justify-between mt-3 text-xs text-ink-soft">
          <span>{listing.pseudonym ? listing.seller : listing.seller}</span>
          <span>{listing.city}</span>
        </div>
      </div>
    </Link>
  );
}
