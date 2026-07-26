import { useEffect, useRef } from 'react';
import { ArrowRight, Repeat2, ShieldCheck, Wallet, Truck, Award, Sparkles } from 'lucide-react';
import { categories } from '../data/mockData';
import fashionImg from '../assets/categories/fashion.jpg';
import electronicsImg from '../assets/categories/electronics.jpg';
import homeImg from '../assets/categories/home.jpg';
import booksImg from '../assets/categories/books.jpg';
import beautyImg from '../assets/categories/beauty.jpg';
import kidsImg from '../assets/categories/kids.jpg';
import sportsImg from '../assets/categories/sports.jpg';
import vehiclesImg from '../assets/categories/vehicles.jpg';

const JOIN_URL = 'https://marketi-cm.com';

const categoryImages = {
  Fashion: {
    image: fashionImg,
    description: 'Designer pieces, streetwear, vintage curated style at honest prices.',
  },
  Electronics: {
    image: electronicsImg,
    description: 'Phones, laptops, audio, cameras tech that keeps you ahead.',
  },
  'Home & Living': {
    image: homeImg,
    description: 'Furniture, decor, kitchenware make your space yours.',
  },
  'Books & Media': {
    image: booksImg,
    description: 'Novels, textbooks, vinyl, films feed your curiosity.',
  },
  Beauty: {
    image: beautyImg,
    description: 'Skincare, makeup, fragrance luxury for your routine.',
  },
  'Kids & Baby': {
    image: kidsImg,
    description: 'Clothes, toys, strollers, gear growing up, wisely.',
  },
  Sports: {
    image: sportsImg,
    description: 'Gear, apparel, equipment train, play, perform.',
  },
  Vehicles: {
    image: vehiclesImg,
    description: 'Bikes, scooters, cars mobility that moves with you.',
  },
};

const highlights = [
  { icon: Repeat2, title: 'TROC Exchange', text: 'Swap items of comparable value no cash, no stress.' },
  { icon: ShieldCheck, title: 'Marketi Protection', text: 'Optional coverage at checkout. Peace of mind, included.' },
  { icon: Wallet, title: '100% Free', text: 'No subscriptions, no listing fees, no hidden charges. Ever.' },
  { icon: Truck, title: 'Fast Delivery', text: 'Partners with top logistics across Cameroon. Tracked, reliable.' },
];

function GoldDivider() {
  return <div className="h-px bg-accent-gradient opacity-40 max-w-6xl mx-auto" />;
}

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('opacity-100', 'translate-y-0');
      });
    }, { threshold: 0.15 });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function Browse() {
  const ref = useReveal();

  return (
    <div ref={ref}>
      {/* HERO */}
      <header
        className="relative min-h-[70vh] flex flex-col justify-center overflow-hidden pt-32 pb-20"
        style={{
          background: 'radial-gradient(140% 100% at 15% 0%, #17386B 0%, #0D2346 45%, #081830 100%)',
        }}
      >
        <div className="absolute inset-0 flex items-center justify-end opacity-90 pointer-events-none">
          <svg viewBox="0 0 500 500" className="w-[70vw] max-w-[900px] translate-x-[12%]">
            <path
              d="M150 160 C150 110 180 80 230 80 C280 80 310 110 310 160 L340 340 C340 370 315 390 285 390 L175 390 C145 390 120 370 120 340 Z"
              fill="#FFFFFF"
              opacity="0.14"
            />
            <path d="M310 150 L400 110 L380 200 Z" fill="#EAB21B" opacity="0.65" />
          </svg>
        </div>
        <div className="absolute top-1/4 left-1/3 w-72 h-72 gold-glow-bg pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 eyebrow text-gold flex items-center gap-2.5 mb-7">
            <span className="w-7 h-px bg-accent-gradient inline-block" />
            Marketi · Discover luxury, affordably
          </div>
          <h1 className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-100 font-serif font-medium text-white leading-[1.03] text-[42px] md:text-[76px] max-w-3xl">
            Find what you love,
            <br />
            <em className="accent-text font-normal italic">without</em> the price tag.
          </h1>
          <p className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-200 text-white/70 text-lg max-w-xl mt-7 leading-relaxed">
            Browse our curated categories. Every piece is pre-loved, quality-checked, and
            priced with respect. When you're ready, head to{' '}
            <span className="text-gold font-semibold">Marketi-cm.com</span> to claim it.
          </p>
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-300 flex items-center gap-5 mt-11 flex-wrap">
            <a
              href={JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold relative"
            >
              Join Marketi <ArrowRight size={16} />
            </a>
          </div>
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-500 flex gap-14 mt-20 flex-wrap">
            <div>
              <b className="block font-serif text-3xl accent-text">8</b>
              <span className="font-mono text-[11px] tracking-wider uppercase text-white/50">
                Curated categories
              </span>
            </div>
            <div>
              <b className="block font-serif text-3xl accent-text">0%</b>
              <span className="font-mono text-[11px] tracking-wider uppercase text-white/50">
                Hidden fees
              </span>
            </div>
            <div>
              <b className="block font-serif text-3xl accent-text">100%</b>
              <span className="font-mono text-[11px] tracking-wider uppercase text-white/50">
                Secure transactions
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* DIVIDER */}
      <div className="bg-bg dark:bg-[#0F172A]">
        <GoldDivider />
      </div>

      {/* CATEGORIES SHOWCASE */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 max-w-xl mb-14">
            <p className="eyebrow text-gold-rich">Explore</p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl mt-4 leading-tight">
              A universe of <span className="accent-text">treasures</span>, by category.
            </h2>
            <p className="text-ink-soft dark:text-slate-400 mt-5 leading-relaxed">
              From vintage fashion to the latest electronics every category is filled with
              pre-loved gems at prices that make sense. No price tags here.{' '}
              <span className="text-navy dark:text-slate-200 font-medium">
                Discover, then head to Marketi-cm.com.
              </span>
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {categories.map((cat, i) => {
              const info = categoryImages[cat];
              return (
                <a
                  key={cat}
                  href={JOIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal opacity-0 translate-y-6 transition-all duration-700 group block card-premium rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-glow transition-all duration-300 dark:hover:shadow-glow"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  {/* Image area */}
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={info.image}
                      alt={cat}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute bottom-4 right-4 text-white/70 text-[11px] font-mono font-semibold uppercase tracking-wider bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm">
                      Explore
                    </span>
                  </div>

                  {/* Text area */}
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif font-bold text-lg text-navy dark:text-slate-100 group-hover:text-navy-soft dark:group-hover:text-gold transition-colors">
                        {cat}
                      </h3>
                      <span className="text-gold-rich group-hover:translate-x-1 transition-transform">
                        <ArrowRight size={18} />
                      </span>
                    </div>
                    <p className="text-[13px] text-ink-soft dark:text-slate-400 mt-2 leading-relaxed">
                      {info.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="bg-bg dark:bg-[#0F172A]">
        <GoldDivider />
      </div>

      {/* HOW IT WORKS */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 max-w-xl mb-14">
            <p className="eyebrow text-gold-rich">How it works</p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl mt-4 leading-tight">
              More than a marketplace.{' '}
              <span className="accent-text">A movement.</span>
            </h2>
            <p className="text-ink-soft dark:text-slate-400 mt-5 leading-relaxed">
              Every feature is designed to make second-hand feel like first choice.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {highlights.map((h, i) => (
              <div
                key={h.title}
                className="reveal opacity-0 translate-y-6 transition-all duration-700 card-premium rounded-2xl p-8 hover:shadow-glow transition-shadow duration-300 text-center"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-gold-gradient flex items-center justify-center mx-auto mb-5 shadow-glow">
                  <h.icon size={24} className="text-navy" />
                </div>
                <h4 className="font-serif font-semibold text-navy dark:text-slate-100 text-lg mb-2">
                  {h.title}
                </h4>
                <p className="text-[13.5px] text-ink-soft dark:text-slate-400 leading-relaxed">
                  {h.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="bg-bg dark:bg-[#0F172A]">
        <GoldDivider />
      </div>

      {/* TESTIMONIAL SPOT */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700">
            <p className="eyebrow text-gold-rich mb-6">Why our community loves it</p>
            <div className="card-premium rounded-2xl p-10 md:p-14 max-w-2xl mx-auto">
              <div className="font-serif text-6xl text-gold-rich/40 leading-none mb-4">"</div>
              <p className="font-serif text-xl md:text-2xl text-navy dark:text-slate-100 leading-relaxed italic">
                I traded three pieces I never wore for one jacket I actually love no cash,
                no stress.
              </p>
              <div className="flex items-center justify-center gap-3 mt-8">
                <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center text-navy font-serif font-semibold text-sm">
                  A
                </div>
                <div className="text-left">
                  <b className="text-sm block text-navy dark:text-slate-100">Aïcha, 22</b>
                  <span className="text-xs text-ink-soft dark:text-slate-400">
                    Fashion enthusiast
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="relative overflow-hidden text-center py-32 md:py-40"
        style={{
          background: 'linear-gradient(120deg, #0D2346, #102C59, #17386B)',
        }}
      >
        <div className="absolute w-[600px] h-[600px] rounded-full -top-52 left-1/2 -translate-x-1/2"
          style={{ background: 'radial-gradient(circle, rgba(234,178,27,0.20), transparent 70%)' }}
        />
        <div className="max-w-2xl mx-auto px-6 relative z-10">
          <div className="inline-flex items-center font-mono text-xs bg-white/6 border border-gold/25 px-4 py-2 rounded-full mb-7 text-white/85">
            <Sparkles size={14} className="text-gold mr-2" />
            Early access is open
          </div>
          <h2 className="font-serif font-medium text-white text-4xl md:text-6xl leading-tight mb-6">
            Start discovering today.
          </h2>
          <p className="text-white/65 mb-10 max-w-lg mx-auto">
            Join thousands of Cameroonians buying, selling, and trading quality second-hand
            goods. Free forever.
          </p>
          <a
            href={JOIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-lg px-12 py-4"
          >
            Join Marketi <ArrowRight size={18} />
          </a>
          <p className="text-xs text-white/40 mt-6">Marketi-cm.com · Free · For everyone</p>
        </div>
      </section>
    </div>
  );
}

