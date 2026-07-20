import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Repeat2, MessageSquare, Gamepad2, UserCog, Award, Wallet, ShieldCheck, Truck, Lock } from 'lucide-react';
import { testimonials } from '../data/mockData';
import firtVideo from '../assets/firt.mp4';

const JOIN_URL = 'https://marketi-cm.com';

const quotes = [
  "Nothing you own has to sit still.",
  "Value shared is value multiplied.",
  "What you outgrow, someone else is waiting for.",
  "Trust is the real currency.",
  "Start where you are, with what you have.",
];

const features = [
  { icon: Repeat2, title: 'TROC - intelligent exchange', text: 'Swap instead of sell. Marketi matches items of comparable value so trading is fast and fair.' },
  { icon: MessageSquare, title: 'Dedicated chat', text: 'One centralized inbox for every conversation no juggling numbers, no lost messages.' },
  { icon: Gamepad2, title: 'Games that reward you', text: 'Small challenges built into the app keep things fun and every win adds real value back.' },
  { icon: UserCog, title: 'Full account control', text: 'Manage listings, orders, and settings yourself nothing about your account needs a middleman.' },
  { icon: Award, title: 'Every transaction rewarded', text: "Buy, sell, or trade each action builds value back to you. Loyalty that's actually loyal." },
  { icon: Wallet, title: 'Free, always', text: 'No subscriptions, no tiers, no fine print. Marketi is free to use full stop.' },
  { icon: Lock, title: 'Your identity, your call', text: 'Trade under your name or a pseudonym. Confidentiality is a setting, not a compromise.' },
  { icon: Truck, title: "Africa's best logistics", text: 'Delivery handled by a top-tier logistics partner, so every transaction actually arrives.' },
  { icon: ShieldCheck, title: 'In-app escrow payments', text: 'Funds held safely until both sides are satisfied, then released. Security first, always.', soon: true },
];

const audience = [
  { title: 'The Fonctionnaire', sub: 'Steady income, sharper choices' },
  { title: 'The Student', sub: 'Kitting out a life, on a budget' },
  { title: 'The Fashion Lover', sub: 'Chasing the find, not the price tag' },
  { title: 'Between Jobs', sub: 'Turning what you own into what you need' },
  { title: 'The Declutterer', sub: 'Someone else needs it more than your closet does' },
];

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('opacity-100', 'translate-y-0'); });
    }, { threshold: 0.15 });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return ref;
}

function GoldDivider() {
  return <div className="h-px bg-accent-gradient opacity-40 max-w-6xl mx-auto"/>;
}

export default function Landing() {
  const ref = useReveal();
  return (
    <div ref={ref}>
      {/* HERO */}
      <header className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-32 pb-20"
        style={{ background: 'radial-gradient(140% 100% at 15% 0%, #17386B 0%, #0D2346 45%, #081830 100%)' }}>
        <div className="absolute inset-0 flex items-center justify-end opacity-90 pointer-events-none">
          <svg viewBox="0 0 500 500" className="w-[70vw] max-w-[900px] translate-x-[12%]">
            <path d="M150 160 C150 110 180 80 230 80 C280 80 310 110 310 160 L340 340 C340 370 315 390 285 390 L175 390 C145 390 120 370 120 340 Z" fill="#FFFFFF" opacity="0.14"/>
            <path d="M310 150 L400 110 L380 200 Z" fill="#EAB21B" opacity="0.65"/>
          </svg>
        </div>
        <div className="absolute top-1/4 left-1/3 w-72 h-72 gold-glow-bg pointer-events-none"/>
        <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 eyebrow text-gold flex items-center gap-2.5 mb-7">
            <span className="w-7 h-px bg-accent-gradient inline-block"/>Marketi · Made by Cameroonian youth
          </div>
          <h1 className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-100 font-serif font-medium text-white leading-[1.03] text-[42px] md:text-[76px] max-w-3xl">
            Everyday treasures,<br/><em className="accent-text font-normal italic">luxury</em> made available.
          </h1>
          <p className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-200 text-white/70 text-lg max-w-xl mt-7 leading-relaxed">
            A marketplace built for every profile the student, the fonctionnaire, the fashion-obsessed, the job-hunter. Quality second-hand goods at honest prices, delivered fast, backed by the Marketi Bill and Marketi Protection.
          </p>
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-300 flex items-center gap-5 mt-11 flex-wrap relative">
            <div className="absolute -left-10 -top-10 w-56 h-56 gold-glow-bg pointer-events-none"/>
            <a href={JOIN_URL} target="_blank" rel="noopener noreferrer" className="btn-gold relative">Join Marketi <ArrowRight size={16}/></a>
            <Link to="/browse" className="text-white font-semibold border-b border-white/30 hover:border-gold pb-1 transition-colors">Explore listings</Link>
          </div>
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-500 flex gap-14 mt-20 flex-wrap">
            <div><b className="block font-serif text-3xl accent-text">0%</b><span className="font-mono text-[11px] tracking-wider uppercase text-white/50">Subscription fees</span></div>
            <div><b className="block font-serif text-3xl accent-text">100%</b><span className="font-mono text-[11px] tracking-wider uppercase text-white/50">Rewarded transactions</span></div>
            <div><b className="block font-serif text-3xl accent-text">Everyone</b><span className="font-mono text-[11px] tracking-wider uppercase text-white/50">Welcome, no exceptions</span></div>
          </div>
        </div>
      </header>

      {/* MARQUEE */}
      <div className="bg-navy-deep dark:bg-navy-deep border-y border-gold/15 py-5 overflow-hidden whitespace-nowrap">
        <div className="inline-flex marquee-track">
          {[...quotes, ...quotes].map((q, i) => (
            <span key={i} className="font-serif italic text-white/85 text-xl px-9 inline-flex items-center gap-9">
              {q} <span className="text-gold text-sm not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* POSITIONING */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 max-w-xl mb-14">
            <p className="eyebrow text-gold-rich">01 · The positioning</p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl mt-4 leading-tight">Second-hand doesn't mean <span className="accent-text">second-best</span>.</h2>
            <p className="text-ink-soft dark:text-slate-400 mt-5 leading-relaxed">Marketi exists on one belief: quality shouldn't be locked behind a price tag designed to exclude people. We make what's genuinely good, available.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { n: '01', t: 'High quality, honest prices', d: 'Every listing is held to a standard condition, authenticity, and fair pricing so "affordable" never has to mean "compromised."' },
              { n: '02', t: 'Marketi Bill', d: 'Every transaction comes with a proper bill. Clear, traceable, professional because trust needs paperwork, not just promises.' },
              { n: '03', t: 'Marketi Protection', d: "Switch it on and your item is covered. Peace of mind isn't a luxury add-on here it's built into how we operate." },
            ].map((p) => (
              <div key={p.n} className="reveal opacity-0 translate-y-6 transition-all duration-700 card-premium rounded-2xl p-9 hover:shadow-glow transition-shadow duration-300">
                <div className="font-mono text-xs text-gold-rich tracking-wider">{p.n}</div>
                <h3 className="font-serif text-xl font-medium text-navy dark:text-slate-100 mt-4 mb-3">{p.t}</h3>
                <p className="text-sm text-ink-soft dark:text-slate-400 leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoldDivider/>

      {/* AUDIENCE */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 max-w-xl mb-14">
            <p className="eyebrow text-gold-rich">02 · Who it's for</p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl mt-4 leading-tight">Built for <span className="accent-text">every profile</span>.</h2>
            <p className="text-ink-soft dark:text-slate-400 mt-5 leading-relaxed">The fonctionnaire between paydays. The student furnishing a first room. The fashion-obsessed hunting the next find. Everyone is concerned.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {audience.map((a) => (
              <div key={a.title} className="rounded-2xl p-8 min-h-[220px] flex flex-col justify-end relative overflow-hidden border border-gold/20"
                style={{ background: 'linear-gradient(160deg, #17386B 0%, #0D2346 100%)' }}>
                <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full" style={{ background: 'radial-gradient(circle, rgba(234,178,27,0.30), transparent 70%)' }}/>
                <b className="font-serif text-xl text-white relative">{a.title}</b>
                <span className="text-sm text-white/55 mt-2 relative">{a.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 max-w-xl mb-14">
            <p className="eyebrow text-gold-rich">03 · What's inside</p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl mt-4 leading-tight">Everything a <span className="accent-text">fair marketplace</span> needs.</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.title} className="reveal opacity-0 translate-y-6 transition-all duration-700 card-premium rounded-2xl p-8 hover:shadow-glow transition-shadow duration-300">
                {f.soon && <span className="inline-block font-mono text-[10px] tracking-wider uppercase bg-green/10 text-green px-2.5 py-1 rounded-full mb-3">Upcoming</span>}
                <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center mb-4 shadow-glow">
                  <f.icon size={19} className="text-navy" />
                </div>
                <h4 className="font-serif font-semibold text-navy dark:text-slate-100 text-lg mb-1.5">{f.title}</h4>
                <p className="text-[13.5px] text-ink-soft dark:text-slate-400 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOWCASE — Video */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 max-w-xl mb-14">
            <p className="eyebrow text-gold-rich">06 · In action</p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl mt-4 leading-tight">See Marketi in <span className="accent-text">motion</span>.</h2>
            <p className="text-ink-soft dark:text-slate-400 mt-5 leading-relaxed">Watch how the platform works, from browsing to swapping. More stories coming soon.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {/* First video — firt.mp4 */}
            <div className="reveal opacity-0 translate-y-6 transition-all duration-700 card-premium rounded-2xl overflow-hidden group hover:shadow-glow transition-shadow duration-300">
              <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                <video
                  className="w-full h-full object-cover"
                  src={firtVideo}
                  controls
                  playsInline
                  preload="metadata"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="p-5">
                <h4 className="font-serif font-semibold text-navy dark:text-slate-100 text-lg">First look — Browse & swap</h4>
                <p className="text-[13.5px] text-ink-soft dark:text-slate-400 leading-relaxed mt-1">A quick walkthrough of browsing listings and proposing a TROC exchange.</p>
              </div>
            </div>

            {/* Placeholder 1 */}
            <div className="reveal opacity-0 translate-y-6 transition-all duration-700 card-premium rounded-2xl overflow-hidden group hover:shadow-glow transition-shadow duration-300">
              <div className="relative aspect-video bg-navy-deep flex flex-col items-center justify-center gap-3 border-2 border-dashed border-gold/20 group-hover:border-gold/40 transition-colors">
                <svg className="w-12 h-12 text-gold/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
                <span className="eyebrow text-gold/50 text-[11px]">Coming soon</span>
                <span className="text-xs text-white/30">How to sell in 60 seconds</span>
              </div>
              <div className="p-5">
                <h4 className="font-serif font-semibold text-navy dark:text-slate-100 text-lg">Sell an item</h4>
                <p className="text-[13.5px] text-ink-soft dark:text-slate-400 leading-relaxed mt-1">Step-by-step guide to listing your first item on Marketi.</p>
              </div>
            </div>

            {/* Placeholder 2 */}
            <div className="reveal opacity-0 translate-y-6 transition-all duration-700 card-premium rounded-2xl overflow-hidden group hover:shadow-glow transition-shadow duration-300">
              <div className="relative aspect-video bg-navy-deep flex flex-col items-center justify-center gap-3 border-2 border-dashed border-gold/20 group-hover:border-gold/40 transition-colors">
                <svg className="w-12 h-12 text-gold/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
                <span className="eyebrow text-gold/50 text-[11px]">Coming soon</span>
                <span className="text-xs text-white/30">Marketi Protection explained</span>
              </div>
              <div className="p-5">
                <h4 className="font-serif font-semibold text-navy dark:text-slate-100 text-lg">Marketi Protection</h4>
                <p className="text-[13.5px] text-ink-soft dark:text-slate-400 leading-relaxed mt-1">How escrow payments keep both buyers and sellers safe.</p>
              </div>
            </div>

            {/* Placeholder 3 */}
            <div className="reveal opacity-0 translate-y-6 transition-all duration-700 card-premium rounded-2xl overflow-hidden group hover:shadow-glow transition-shadow duration-300">
              <div className="relative aspect-video bg-navy-deep flex flex-col items-center justify-center gap-3 border-2 border-dashed border-gold/20 group-hover:border-gold/40 transition-colors">
                <svg className="w-12 h-12 text-gold/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
                <span className="eyebrow text-gold/50 text-[11px]">Coming soon</span>
                <span className="text-xs text-white/30">User testimonial & review</span>
              </div>
              <div className="p-5">
                <h4 className="font-serif font-semibold text-navy dark:text-slate-100 text-lg">Community stories</h4>
                <p className="text-[13.5px] text-ink-soft dark:text-slate-400 leading-relaxed mt-1">Real experiences from early Marketi users across Cameroon.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="bg-cta-gradient text-white py-28 md:py-32 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] gold-glow-bg pointer-events-none"/>
        <div className="max-w-3xl mx-auto px-6 relative">
          <p className="reveal opacity-0 translate-y-6 transition-all duration-700 eyebrow text-gold mb-6">04 · The mission</p>
          <p className="reveal opacity-0 translate-y-6 transition-all duration-700 font-serif italic text-2xl md:text-4xl leading-snug">
            "We're not just building a marketplace we're standing <span className="accent-text not-italic font-medium">between</span> our people and prices designed to <span className="accent-text not-italic font-medium">exploit</span> them."
          </p>
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 w-14 h-0.5 bg-accent-gradient mx-auto my-9"/>
          <p className="reveal opacity-0 translate-y-6 transition-all duration-700 text-white/60 leading-relaxed max-w-lg mx-auto">
            Marketi negotiates directly with local enterprises so buyers get fair prices and sellers still keep a healthy margin. Less waste, more sharing.
          </p>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 max-w-xl mb-14">
            <p className="eyebrow text-gold-rich">05 · The voices</p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl mt-4 leading-tight">What our early <span className="accent-text">community</span> is saying.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="reveal opacity-0 translate-y-6 transition-all duration-700 card-premium rounded-2xl p-8 flex flex-col justify-between min-h-[260px] hover:shadow-glow transition-shadow duration-300">
                <div>
                  <div className="accent-text font-serif text-4xl font-semibold leading-none">"</div>
                  <p className="text-[15px] text-ink dark:text-slate-200 leading-relaxed mt-2">{t.text}</p>
                </div>
                <div className="flex items-center gap-3 mt-7">
                  <div className="w-9 h-9 rounded-full bg-gold-gradient flex items-center justify-center text-navy font-serif font-semibold text-sm">{t.name[0]}</div>
                <div><b className="text-[13.5px] block text-navy dark:text-slate-100">{t.name}</b><span className="text-xs text-ink-soft dark:text-slate-400">{t.role}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden text-center py-32 md:py-40" style={{ background: 'linear-gradient(120deg, #0D2346, #102C59, #17386B)' }}>
        <div className="absolute w-[600px] h-[600px] rounded-full -top-52 left-1/2 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(234,178,27,0.20), transparent 70%)' }}/>
        <div className="max-w-2xl mx-auto px-6 relative z-10">
          <div className="inline-flex items-center font-mono text-xs bg-white/6 border border-gold/25 px-4 py-2 rounded-full mb-7 text-white/85">
            <span className="w-2 h-2 rounded-full bg-gold inline-block mr-2 animate-pulse"/> Early access is open right now
          </div>
          <h2 className="font-serif font-medium text-white text-4xl md:text-6xl leading-tight mb-6">The earlier you're in, the more you gain.</h2>
          <p className="text-white/65 mb-10">Early members get first access to every reward Marketi launches with.</p>
          <div className="relative inline-block">
            <div className="absolute inset-0 gold-glow-bg scale-150 pointer-events-none"/>
            <a href={JOIN_URL} target="_blank" rel="noopener noreferrer" className="btn-gold relative">Join Marketi <ArrowRight size={16}/></a>
          </div>
        </div>
      </section>
    </div>
  );
}