import { useEffect, useRef } from 'react';
import { ArrowRight, Repeat2, CheckCircle, Scale, Users, Shield, HeartHandshake, BookOpen, FileText, Sparkles, Globe, Wallet, Award } from 'lucide-react';

const JOIN_URL = 'https://marketi-cm.com';

const steps = [
  {
    step: 1,
    title: 'Find an item marked TROC',
    text: 'Browse any category. Items open to exchange carry a gold TROC badge. When you see something you want and you own something of comparable value you\'re ready to propose a swap.',
  },
  {
    step: 2,
    title: 'Click "Propose a swap"',
    text: 'This opens a direct conversation with the seller. You\'ll be asked to select one of your own listed items to offer in exchange. Only items you\'ve listed on Marketi can be proposed no off-platform offers.',
  },
  {
    step: 3,
    title: 'Negotiate & agree',
    text: 'Both parties discuss the terms through Marketi\'s dedicated chat. You can ask questions, share additional photos, and decide if the swap works for both sides. No pressure, no rush.',
  },
  {
    step: 4,
    title: 'Confirm the exchange',
    text: 'Once both parties agree, the swap is confirmed. Marketi generates a Marketi Bill an official receipt documenting the exchange with a unique reference number, date, item details, and both parties\' information.',
  },
  {
    step: 5,
    title: 'Ship & receive',
    text: 'Both items are shipped through Marketi\'s trusted logistics partners. Full tracking is provided. Delivery within the same city takes 1-2 business days; between major cities, 2-4 days.',
  },
  {
    step: 6,
    title: 'Confirm satisfaction',
    text: 'When both items arrive, each party confirms they\'re satisfied. If something is wrong, Marketi Protection (optional) steps in for resolution. Once confirmed, the exchange is complete and both earn reward points.',
  },
];

const benefits = [
  {
    icon: Wallet,
    title: 'Zero cash required',
    text: 'TROC is a pure swap. No money changes hands you trade items of comparable value. Your wallet stays untouched, but your wardrobe, home, or life gets refreshed.',
  },
  {
    icon: Scale,
    title: 'Fair value matching',
    text: 'Marketi\'s system helps match items of comparable value. While you and the other party agree on the trade, the platform provides guidance so both sides walk away feeling they got a fair deal.',
  },
  {
    icon: Globe,
    title: 'Sustainable by design',
    text: 'Every swap is one less item in a landfill. TROC extends the life of quality goods, reduces waste, and builds a culture of reuse. It\'s good for your pocket and the planet.',
  },
  {
    icon: Users,
    title: 'Community connection',
    text: 'TROC isn\'t just a transaction it\'s an interaction. You connect with people in your city who share your tastes. Many users report that TROC conversations feel more human than a simple buy.',
  },
  {
    icon: HeartHandshake,
    title: 'Trust through process',
    text: 'Unlike casual swaps on social media, every TROC on Marketi follows a structured process with chat, logistics, a Marketi Bill, and optional Protection. Trust is built into the workflow.',
  },
  {
    icon: Award,
    title: 'Rewards on every swap',
    text: 'Every successful TROC exchange earns you reward points. These can unlock featured listings, discounts on Protection, exclusive badges, and community recognition. Swapping doesn\'t just save it earns.',
  },
];

const policies = [
  {
    icon: FileText,
    title: 'Eligibility & listing rules',
    content: 'Only items listed on Marketi can be proposed in a TROC exchange. All items must meet the platform\'s quality standards they must be authentic, accurately described, and in the stated condition. Prohibited items include counterfeit goods, stolen property, illegal items, and items that pose safety risks. Marketi reserves the right to remove any listing that violates these rules.',
  },
  {
    icon: Shield,
    title: 'Dispute resolution & Protection',
    content: 'If an item arrives and does not match its description wrong condition, damaged, or not as shown — the affected party can open a dispute within 48 hours of delivery. Marketi will mediate and, if Marketi Protection was selected at checkout, may offer a refund, return, or alternative resolution. Both parties are expected to communicate in good faith. Fraudulent claims may result in account suspension.',
  },
  {
    icon: BookOpen,
    title: 'Privacy & pseudonym policy',
    content: 'Marketi respects your privacy. You can use a pseudonym (handle) throughout the TROC process. Your real name is never shared unless you choose to reveal it. Your contact information remains confidential. Conversations are stored securely and are only visible to the parties involved. Marketi does not sell or share your personal data with third parties.',
  },
  {
    icon: HeartHandshake,
    title: 'Code of conduct',
    content: 'All users are expected to treat each other with respect. Harassment, spam, scam attempts, or any form of abusive behaviour will result in immediate account suspension. Users must respond to TROC proposals within a reasonable timeframe (48 hours recommended). Ghosting — agreeing to a swap and then disappearing — is considered bad faith and may affect your standing on the platform.',
  },
  {
    icon: Scale,
    title: 'Shipping & liability',
    content: 'Items must be shipped within 3 business days of confirming a TROC exchange. Both parties are responsible for packaging their items securely. Marketi\'s logistics partners handle transport, and each shipment carries a tracking number. The sender is liable until the item is confirmed received by the recipient. Disputes about shipping damage are handled through the Protection process.',
  },
  {
    icon: FileText,
    title: 'Marketi Bill & legal value',
    content: 'Every TROC exchange generates a Marketi Bill an official receipt recognised as proof of transaction. It includes: item name, category, condition, date of exchange, names (or pseudonyms) of both parties, a unique reference number, and Protection status. This bill serves as legal documentation of the swap and can be used for warranty claims, insurance, or personal records.',
  },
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

export default function Troc() {
  const ref = useReveal();

  return (
    <div ref={ref}>
      {/* HERO */}
      <header
        className="relative min-h-[75vh] flex flex-col justify-center overflow-hidden pt-32 pb-20"
        style={{
          background: 'radial-gradient(140% 100% at 15% 0%, #17386B 0%, #0D2346 45%, #081830 100%)',
        }}
      >
        <div className="absolute inset-0 flex items-center justify-end opacity-90 pointer-events-none">
          <svg viewBox="0 0 500 500" className="w-[70vw] max-w-[900px] translate-x-[12%]">
            <path
              d="M150 160 C150 110 180 80 230 80 C280 80 310 110 310 160 L340 340 C340 370 315 390 285 390 L175 390 C145 390 120 370 120 340 Z"
              fill="#FFFFFF"
              opacity="0.10"
            />
            <path d="M310 150 L400 110 L380 200 Z" fill="#EAB21B" opacity="0.60" />
            <circle cx="200" cy="200" r="60" fill="none" stroke="#EAB21B" strokeWidth="1" opacity="0.20" />
            <path d="M180 200 L200 180 L220 200 L200 220 Z" fill="#EAB21B" opacity="0.40" />
          </svg>
        </div>
        <div className="absolute top-1/3 left-1/4 w-80 h-80 gold-glow-bg pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 eyebrow text-gold flex items-center gap-2.5 mb-7">
            <span className="w-7 h-px bg-accent-gradient inline-block" />
            Marketi TROC · Intelligent exchange
          </div>
          <h1 className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-100 font-serif font-medium text-white leading-[1.03] text-[42px] md:text-[76px] max-w-3xl">
            Swap what you own
            <br />
            for what you <em className="accent-text font-normal italic">really</em> need.
          </h1>
          <p className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-200 text-white/70 text-lg max-w-xl mt-7 leading-relaxed">
            TROC is Marketi's intelligent exchange system. No cash just a fair trade between
            two people who both come out ahead. Every swap is tracked, protected, and rewarded.
          </p>
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-300 flex items-center gap-5 mt-11 flex-wrap">
            <a
              href={JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold relative"
            >
              Start swapping <ArrowRight size={16} />
            </a>
          </div>
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-500 flex gap-14 mt-20 flex-wrap">
            <div>
              <b className="block font-serif text-3xl accent-text">No cash</b>
              <span className="font-mono text-[11px] tracking-wider uppercase text-white/50">
                Pure swaps only
              </span>
            </div>
            <div>
              <b className="block font-serif text-3xl accent-text">Tracked</b>
              <span className="font-mono text-[11px] tracking-wider uppercase text-white/50">
                Every step logged
              </span>
            </div>
            <div>
              <b className="block font-serif text-3xl accent-text">Rewarded</b>
              <span className="font-mono text-[11px] tracking-wider uppercase text-white/50">
                Points on every swap
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-bg dark:bg-[#0F172A]">
        <GoldDivider />
      </div>

      {/* WHAT IS TROC */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 max-w-2xl mb-16">
            <p className="eyebrow text-gold-rich">Understanding TROC</p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl mt-4 leading-tight">
              What is <span className="accent-text">TROC</span>?
            </h2>
            <p className="text-ink-soft dark:text-slate-400 mt-6 leading-relaxed text-[16px]">
              TROC short for <strong className="text-navy dark:text-slate-200">"troc"</strong> (the French word for barter) is Marketi's
              intelligent exchange system. Instead of selling an item for cash, you propose a
              direct swap with another user. Both items need to be of comparable value, but no
              money is involved.
            </p>
            <p className="text-ink-soft dark:text-slate-400 mt-4 leading-relaxed text-[16px]">
              Think of it as a digital marketplace where your unused items become currency.
              That jacket you never wear could become a lamp you've been wanting. Those books
              collecting dust could become a pair of sneakers. TROC makes it possible
              securely, fairly, and with full traceability.
            </p>
          </div>

          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 bg-navy rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 justify-between">
            <div className="text-white flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center shrink-0 shadow-glow">
                <Repeat2 size={22} className="text-navy" />
              </div>
              <div>
                <b className="font-serif text-xl block mb-1">Ready to try TROC?</b>
                <span className="text-white/60 text-sm">
                  Every item marked with a gold TROC badge is open for exchange. No cash, no
                  stress just fair swaps.
                </span>
              </div>
            </div>
            <a
              href={JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold whitespace-nowrap"
            >
              Join Marketi <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <div className="bg-bg dark:bg-[#0F172A]">
        <GoldDivider />
      </div>

      {/* HOW IT WORKS — STEP BY STEP */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 max-w-xl mb-16">
            <p className="eyebrow text-gold-rich">Step by step</p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl mt-4 leading-tight">
              How a TROC exchange <span className="accent-text">works</span>.
            </h2>
            <p className="text-ink-soft dark:text-slate-400 mt-5 leading-relaxed">
              From finding an item to confirming satisfaction here's exactly how every TROC
              exchange unfolds on Marketi.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {steps.map((s) => (
              <div
                key={s.step}
                className="reveal opacity-0 translate-y-6 transition-all duration-700 card-premium rounded-2xl p-8 hover:shadow-glow transition-shadow duration-300"
                style={{ transitionDelay: `${s.step * 80}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-gold-gradient flex items-center justify-center text-navy font-serif font-bold text-sm shadow-glow">
                    {s.step}
                  </div>
                  <h3 className="font-serif font-semibold text-lg text-navy dark:text-slate-100">
                    {s.title}
                  </h3>
                </div>
                <p className="text-[13.5px] text-ink-soft dark:text-slate-400 leading-relaxed">
                  {s.text}
                </p>
              </div>
            ))}
          </div>

          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 mt-12 card-premium rounded-2xl p-8 flex items-start gap-4">
            <CheckCircle size={22} className="text-green shrink-0 mt-0.5" />
            <div>
              <b className="text-navy dark:text-slate-100 font-semibold">Once both confirm satisfaction:</b>
              <p className="text-sm text-ink-soft dark:text-slate-400 mt-1">
                The exchange is complete. Both parties earn reward points. A Marketi Bill is
                issued automatically. You can rate your experience and leave a review.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-bg dark:bg-[#0F172A]">
        <GoldDivider />
      </div>

      {/* BENEFITS */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 max-w-xl mb-16">
            <p className="eyebrow text-gold-rich">Why swap?</p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl mt-4 leading-tight">
              The <span className="accent-text">benefits</span> of TROC.
            </h2>
            <p className="text-ink-soft dark:text-slate-400 mt-5 leading-relaxed">
              More than just a trade — TROC changes how you think about value.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <div
                key={b.title}
                className="reveal opacity-0 translate-y-6 transition-all duration-700 card-premium rounded-2xl p-8 hover:shadow-glow transition-shadow duration-300"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center mb-4 shadow-glow">
                  <b.icon size={19} className="text-navy" />
                </div>
                <h4 className="font-serif font-semibold text-navy dark:text-slate-100 text-lg mb-2">
                  {b.title}
                </h4>
                <p className="text-[13.5px] text-ink-soft dark:text-slate-400 leading-relaxed">
                  {b.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-bg dark:bg-[#0F172A]">
        <GoldDivider />
      </div>

      {/* POLICIES & TERMS */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 max-w-2xl mb-16">
            <p className="eyebrow text-gold-rich">Policies & terms</p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl mt-4 leading-tight">
              How Marketi <span className="accent-text">operates</span>.
            </h2>
            <p className="text-ink-soft dark:text-slate-400 mt-5 leading-relaxed">
              Transparency is at the heart of Marketi. These policies govern every
              transaction — buying, selling, and TROC exchanges. Understanding them ensures
              a smooth, trusted experience for everyone.
            </p>
            <div className="inline-flex items-center gap-2 mt-4 bg-gold/10 border border-gold/20 rounded-full px-4 py-2">
              <Sparkles size={14} className="text-gold-rich" />
              <span className="text-[12px] font-mono text-navy dark:text-slate-300 font-medium">
                Last updated: July 2026
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            {policies.map((p, i) => (
              <div
                key={p.title}
                className="reveal opacity-0 translate-y-6 transition-all duration-700 card-premium rounded-2xl p-8 hover:shadow-glow transition-shadow duration-300"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-navy dark:bg-slate-700 flex items-center justify-center shrink-0">
                    <p.icon size={17} className="text-gold" />
                  </div>
                  <h3 className="font-serif font-semibold text-navy dark:text-slate-100 text-lg">
                    {p.title}
                  </h3>
                </div>
                <p className="text-[13.5px] text-ink-soft dark:text-slate-400 leading-relaxed">
                  {p.content}
                </p>
              </div>
            ))}
          </div>

          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 mt-12 card-premium rounded-2xl p-8 bg-navy text-white">
            <div className="flex flex-col md:flex-row items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center shrink-0 shadow-glow">
                <BookOpen size={22} className="text-navy" />
              </div>
              <div>
                <h3 className="font-serif font-semibold text-xl mb-2">General terms of use</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  By using Marketi, you agree to: (1) provide accurate information when creating
                  your account, (2) list only items you own and have the right to exchange, (3)
                  communicate respectfully with other users, (4) complete transactions in good
                  faith, (5) not misuse the platform for fraudulent or illegal activity. Marketi
                  reserves the right to suspend or terminate accounts that violate these terms.
                  All transactions are final once both parties confirm satisfaction. The platform
                  serves as a facilitator and is not a party to any exchange. Marketi is free to
                  use no subscriptions, no listing fees, no transaction fees. Optional features
                  like Protection may carry a fee, shown clearly at checkout.
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs text-white/50">
                  <span className="bg-white/10 rounded-full px-3 py-1">No hidden fees</span>
                  <span className="bg-white/10 rounded-full px-3 py-1">Respectful community</span>
                  <span className="bg-white/10 rounded-full px-3 py-1">Privacy by default</span>
                  <span className="bg-white/10 rounded-full px-3 py-1">Dispute mediation available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-bg dark:bg-[#0F172A]">
        <GoldDivider />
      </div>

      {/* QUICK SUMMARY */}
      <section className="bg-page-gradient dark:bg-none dark:bg-[#0F172A] py-28 md:py-32">
        <div className="max-w-4xl mx-auto px-6">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 text-center mb-12">
            <p className="eyebrow text-gold-rich">At a glance</p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl mt-4 leading-tight">
              Marketi in <span className="accent-text">one minute</span>.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {[
              { label: 'Registration', value: 'Free, 2 minutes' },
              { label: 'Listing items', value: 'Unlimited, free' },
              { label: 'TROC exchanges', value: 'No cash involved' },
              { label: 'Cash transactions', value: 'Escrow-secured' },
              { label: 'Subscription fees', value: 'Zero, forever' },
              { label: 'Transaction fees', value: 'None' },
              { label: 'Marketi Bill', value: 'Automatic, official' },
              { label: 'Protection', value: 'Optional, at checkout' },
              { label: 'Delivery', value: '1–4 business days' },
              { label: 'Reward points', value: 'Earn on every action' },
              { label: 'Privacy', value: 'Pseudonym supported' },
              { label: 'Identity', value: 'Your choice, always' },
            ].map((item) => (
              <div
                key={item.label}
                className="reveal opacity-0 translate-y-6 transition-all duration-700 flex items-center justify-between card-premium rounded-xl px-5 py-3"
              >
                <span className="text-sm text-ink-soft dark:text-slate-400">{item.label}</span>
                <span className="text-sm font-semibold text-navy dark:text-slate-100">{item.value}</span>
              </div>
            ))}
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
        <div
          className="absolute w-[600px] h-[600px] rounded-full -top-52 left-1/2 -translate-x-1/2"
          style={{ background: 'radial-gradient(circle, rgba(234,178,27,0.20), transparent 70%)' }}
        />
        <div className="max-w-2xl mx-auto px-6 relative z-10">
          <div className="inline-flex items-center font-mono text-xs bg-white/6 border border-gold/25 px-4 py-2 rounded-full mb-7 text-white/85">
            <Sparkles size={14} className="text-gold mr-2" />
            Join thousands of swappers
          </div>
          <h2 className="font-serif font-medium text-white text-4xl md:text-6xl leading-tight mb-6">
            Ready to make your first swap?
          </h2>
          <p className="text-white/65 mb-10 max-w-lg mx-auto">
            What you own right now could be exactly what someone else is looking for.
            Join Marketi and start swapping today.
          </p>
          <a
            href={JOIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-lg px-12 py-4"
          >
            Join Marketi <ArrowRight size={18} />
          </a>
          <p className="text-xs text-white/40 mt-6">
            Marketi-cm.com · Free · Swaps, buys & sells
          </p>
        </div>
      </section>
    </div>
  );
}

