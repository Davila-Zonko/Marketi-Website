import { Award, Package, Repeat2, Star, Settings, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { currentUser, listings } from '../data/mockData';

export default function Dashboard() {
  const myListings = listings.slice(0, 3);
  return (
    <div className="pt-28 pb-24 bg-bg dark:bg-[#0F172A] min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow text-gold-rich">Account</p>
            <h1 className="font-serif font-medium text-3xl text-navy dark:text-slate-100 mt-3">
              Hi, {currentUser.usePseudonym ? currentUser.handle : currentUser.name.split(' ')[0]}
            </h1>
          </div>
          <Link to="/sell" className="btn-gold"><Plus size={16}/> New listing</Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Award, label: 'Reward points', value: currentUser.rewardPoints.toLocaleString() },
            { icon: Package, label: 'Active listings', value: currentUser.listingsCount },
            { icon: Repeat2, label: 'Trades completed', value: currentUser.tradesCount },
            { icon: Star, label: 'Rating', value: currentUser.rating },
          ].map((s) => (
            <div key={s.label} className="card-premium rounded-2xl p-6">
              <s.icon size={20} className="text-gold mb-4"/>
                  <div className="font-serif text-2xl text-navy dark:text-slate-100 font-medium">{s.value}</div>
              <div className="text-xs text-ink-soft mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
          <h2 className="font-serif text-xl text-navy dark:text-slate-100 font-medium mb-4">My listings</h2>
            <div className="card-premium rounded-2xl divide-y divide-navy/6">
              {myListings.map((l) => (
                <div key={l.id} className="flex items-center justify-between px-6 py-4">
                  <div>
                  <b className="text-sm text-ink dark:text-slate-200 block">{l.title}</b>
                  <span className="text-xs text-ink-soft dark:text-slate-400">{l.category} · {l.city}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-ink dark:text-slate-200">{l.price.toLocaleString()} FCFA</div>
                    <span className="text-xs text-green">Active</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
          <h2 className="font-serif text-xl text-navy dark:text-slate-100 font-medium mb-4">Profile settings</h2>
            <div className="card-premium rounded-2xl p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink-soft">Identity</span>
                <span className="text-sm font-medium text-navy dark:text-slate-200">{currentUser.usePseudonym ? `Pseudonym (${currentUser.handle})` : 'Real name'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink-soft">City</span>
                <span className="text-sm font-medium text-navy dark:text-slate-200">{currentUser.city}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink-soft">Member since</span>
                <span className="text-sm font-medium text-navy dark:text-slate-200">{currentUser.memberSince}</span>
              </div>
              <button className="btn-outline justify-center mt-2 text-sm"><Settings size={15}/> Edit profile</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
