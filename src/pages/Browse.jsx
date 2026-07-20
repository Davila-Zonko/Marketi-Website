import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Repeat2 } from 'lucide-react';
import ListingCard from '../components/ListingCard';
import { listings, categories } from '../data/mockData';

export default function Browse() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [trocOnly, setTrocOnly] = useState(false);
  const [sort, setSort] = useState('featured');

  const filtered = useMemo(() => {
    let list = listings.filter((l) =>
      l.title.toLowerCase().includes(query.toLowerCase()) &&
      (category === 'All' || l.category === category) &&
      (!trocOnly || l.trocEligible)
    );
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'featured') list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return list;
  }, [query, category, trocOnly, sort]);

  return (
    <div className="pt-28 pb-24 bg-bg dark:bg-[#0F172A] min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10">
          <p className="eyebrow text-gold-rich">Marketplace</p>
          <h1 className="font-serif font-medium text-3xl md:text-4xl text-navy dark:text-slate-100 mt-3">Browse listings</h1>
        </div>

        {/* Search + filters */}
        <div className="card-premium rounded-2xl p-4 mb-8 flex flex-col lg:flex-row gap-3 lg:items-center">
          <div className="flex items-center gap-2 bg-bg rounded-xl px-4 py-3 flex-1">
            <Search size={17} className="text-ink-soft"/>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for items, brands, categories..."
              className="bg-transparent outline-none text-sm flex-1 text-ink placeholder:text-ink-soft"
            />
          </div>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="bg-bg rounded-xl px-4 py-3 text-sm text-ink outline-none">
            <option value="All">All categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-bg rounded-xl px-4 py-3 text-sm text-ink outline-none">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
          <button
            onClick={() => setTrocOnly(!trocOnly)}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${trocOnly ? 'bg-navy text-white' : 'bg-bg text-ink-soft'}`}
          >
            <Repeat2 size={16}/> TROC only
          </button>
        </div>

        <p className="text-sm text-ink-soft mb-5">{filtered.length} item{filtered.length !== 1 ? 's' : ''} found</p>

        {filtered.length === 0 ? (
          <div className="text-center py-24 text-ink-soft">
            <SlidersHorizontal className="mx-auto mb-4" size={28}/>
            <p>No listings match your filters yet. Try widening your search.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((l, i) => <ListingCard key={l.id} listing={l} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}
