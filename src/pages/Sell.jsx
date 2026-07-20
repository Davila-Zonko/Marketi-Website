import { useState } from 'react';
import { UploadCloud, Repeat2 } from 'lucide-react';
import { categories } from '../data/mockData';

export default function Sell() {
  const [troc, setTroc] = useState(false);
  return (
    <div className="pt-28 pb-24 bg-bg dark:bg-[#0F172A] min-h-screen">
      <div className="max-w-2xl mx-auto px-6">
        <p className="eyebrow text-gold-rich">New listing</p>
        <h1 className="font-serif font-medium text-3xl text-navy dark:text-slate-100 mt-3 mb-8">List an item</h1>

        <form className="card-premium rounded-2xl p-8 flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
          <div className="border-2 border-dashed border-navy/15 rounded-xl py-10 flex flex-col items-center justify-center text-ink-soft">
            <UploadCloud size={28} className="mb-2"/>
            <span className="text-sm">Drag photos here, or click to upload</span>
          </div>
          <div>
            <label className="text-xs font-medium text-ink-soft block mb-1.5">Title</label>
            <input className="w-full bg-bg rounded-xl px-4 py-3 text-sm outline-none" placeholder="e.g. Leather Weekender Bag" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-ink-soft block mb-1.5">Category</label>
              <select className="w-full bg-bg rounded-xl px-4 py-3 text-sm outline-none">
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-ink-soft block mb-1.5">Condition</label>
              <select className="w-full bg-bg rounded-xl px-4 py-3 text-sm outline-none">
                <option>Like new</option><option>Very good</option><option>Good</option><option>Fair</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-ink-soft block mb-1.5">Price (FCFA)</label>
            <input type="number" className="w-full bg-bg rounded-xl px-4 py-3 text-sm outline-none" placeholder="25000" />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-soft block mb-1.5">Description</label>
            <textarea rows={4} className="w-full bg-bg rounded-xl px-4 py-3 text-sm outline-none resize-none" placeholder="Describe the item's condition, story, and why it's worth it..." />
          </div>
          <div className="flex items-center justify-between bg-bg rounded-xl px-4 py-3">
            <div className="flex items-center gap-2">
              <Repeat2 size={16} className="text-navy"/>
              <div>
              <b className="text-sm text-ink dark:text-slate-200 block">Open to TROC</b>
                <span className="text-xs text-ink-soft">Allow buyers to propose an item swap.</span>
              </div>
            </div>
            <button type="button" onClick={() => setTroc(!troc)} className={`w-11 h-6 rounded-full relative transition-colors ${troc ? 'bg-navy' : 'bg-navy/20'}`}>
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all ${troc ? 'left-5' : 'left-0.5'}`}/>
            </button>
          </div>
          <button type="submit" className="btn-gold justify-center mt-2">Publish listing</button>
        </form>
      </div>
    </div>
  );
}
