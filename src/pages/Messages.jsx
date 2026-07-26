import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Send, Bot, Sparkles, Loader2, LogIn, UserPlus, MessageCircle } from 'lucide-react';

const AUTH_KEY = 'marketi-auth';

const SUGGESTED = [
  'How do I sell an item on Marketi?',
  'Can you explain TROC exchange?',
  'How does payment security work?',
  'What rewards can I earn?',
  'Tell me about Marketi Protection',
];

const SELL_R = 'Here is a complete guide to selling on Marketi. First, click the Sell an item button in the navigation bar. Add clear photos from different angles. Write a specific title including brand, size, colour, and condition. Choose the right category like Fashion, Electronics, or Home. Set a fair price by checking similar listings. Write a detailed description covering condition, history, and why it is worth the price. Optionally mark it as open to TROC exchange. Then publish. Your listing will appear in Browse for buyers to discover. Pro tips: featured listings get more visibility, competitive pricing attracts faster sales, respond quickly to messages, and every sale comes with a Marketi Bill for professionalism.';

const TROC_R = 'TROC is Marketi intelligent exchange system. Instead of selling for cash, you propose swapping items of comparable value. Items marked with a TROC badge are open to exchange. When you find something you want, click "Propose a swap" to start a conversation and offer one of your own items. Once both parties agree, you ship to each other through Marketi logistics partners. Why use TROC? Save cash, sustainable giving items a second life, build community connections, and access items you could not otherwise afford. Perfect for fashion lovers, students, families, and anyone with items to share.';

const PROTECT_R = 'Marketi Protection is optional coverage at checkout. If something goes wrong - item does not arrive, arrives damaged, or is not as described - Marketi steps in to help. This can mean a refund, return, or mediation. Coverage includes items that do not arrive within expected delivery, items arriving damaged, items not matching description, and authenticity issues. Not covered: normal wear and tear, buyer remorse, items not picked up. The cost is shown at checkout. Every transaction also comes with a Marketi Bill, an official receipt with item, price, date, seller, buyer, and unique reference number.';

const FREE_R = 'Marketi is 100% free forever. No subscriptions, no listing fees, no transaction fees, no hidden charges, no premium tiers. You can list unlimited items, buy, sell, and trade without paying anything. TROC exchanges are also completely free. Marketi operates differently because access to quality second-hand goods should not be a luxury. The platform is built by Cameroonian youth who understand local financial realities. Optional paid features like Featured listings and Marketi Protection may be introduced, but the core marketplace is always free.';

const BILL_R = 'The Marketi Bill is an official receipt automatically generated with every transaction. It includes item details (name, category, condition), price, buyer and seller information, date, unique reference number, and Protection status. This brings trust and professionalism to second-hand transactions. It serves as proof of purchase, helps with dispute resolution, and professionalises every transaction. You do not need to request it. It is generated automatically for every completed transaction.';

const REG_R = 'Creating a Marketi account is quick and free. Click "Create an account" on the login page. Enter your name or a pseudonym for privacy. Provide your email or phone number. Create a secure password. Select your country. Optionally toggle pseudonym mode. Click create. Once registered, you can access your Dashboard, chat with the assistant, list items, browse listings, earn rewards, and manage everything from one place. No credit card required. No subscription. No hidden fees. Completely free.';

const REWARD_R = 'Every transaction on Marketi earns reward points - buying, selling, or trading via TROC. Points earn from purchases, sales, TROC swaps, positive reviews, and winning challenges. Points can unlock featured listings, discounts on Protection, exclusive badges, and community recognition. The philosophy is "every transaction rewarded". Traditional marketplaces take value out. Marketi puts value back in. Rewards are tracked on your Dashboard. The full redemption system is launching soon.';

const DELIVERY_R = 'Marketi partners with top-tier logistics providers across Cameroon. After purchase, the seller prepares the item, our partner collects it, it is transported with full tracking, delivered to your address, and both parties confirm satisfaction. We serve Yaounde, Douala, Bafoussam, Bamenda, and expanding. Delivery within the same city takes 1-2 business days. Between major cities 2-4 days. Costs calculated based on distance, size, and weight. Every delivery includes a tracking number.';

const PAYMENT_R = 'Marketi uses an in-app escrow system. When you buy, your payment is held securely until you confirm satisfaction. Only then is the money released to the seller. Your money is never sent directly to a stranger. Sellers know buyers are serious because funds are secured. Both sides transact with confidence. TROC exchanges do not involve money. Supported methods coming soon: Orange Money, MTN Mobile Money, Wave, bank transfer. Marketi never takes a cut of payments.';

const CONDITION_R = 'Every listing has a condition rating. Like New: barely used, no wear, works perfectly. Very Good: light use, minimal wear, fully functional. Good: normal use, solid shape, all features work. Fair: visible wear, possibly cosmetic issues, still usable. Sellers should describe honestly with detailed photos. If an item differs significantly from its listing, contact the seller first. If unresolved, Marketi can mediate. With Protection, you may be eligible for resolution.';

const PRIVACY_R = 'You can use a pseudonym instead of your real name. Your real name stays private. You have full functionality to buy, sell, and trade. You can change this preference anytime in settings. Both choices are respected. Your account data is stored securely and never shared with other users unless you choose to reveal it. Privacy is a fundamental right we protect.';

const GAME_R = 'Marketi includes fun challenges that earn reward points. Types include listing challenges, TROC challenges, review challenges, and engagement challenges. You can win reward points, exclusive profile badges, featured listing slots, and community recognition. More games and bigger rewards are coming soon.';

const WHO_R = 'Marketi is built for everyone in Cameroon. Key profiles: the Fonctionnaire (steady income, sharper choices), the Student (kitting out a life on a budget), the Fashion Lover (chasing the find, not the price tag), those Between Jobs (turning what you own into what you need), and the Declutterer (someone else needs it more). Also for young professionals, parents, bargain lovers, and sustainability advocates. Everyone welcome, no exceptions.';

const ABOUT_R = 'Marketi is a Cameroonian marketplace built by youth for everyone. We connect people who want to buy, sell, and trade quality second-hand goods at honest prices. Mission: everyday treasures, luxury made available. Features: TROC exchange, Marketi Protection, Marketi Bill, escrow payments, reward points, dedicated chat, games and challenges, privacy options, professional delivery, all free forever. Built on community, fair prices, transparency, security, and accessibility.';

const KNOWLEDGE = [
  { k: ['sell', 'listing', 'list', 'publish', 'post', 'offer'], r: SELL_R },
  { k: ['troc', 'exchange', 'swap', 'trade', 'barter'], r: TROC_R },
  { k: ['protection', 'protect', 'insurance', 'secure', 'safety', 'guarantee', 'cover'], r: PROTECT_R },
  { k: ['free', 'cost', 'price', 'fee', 'subscription', 'charge', 'commission', 'pricing'], r: FREE_R },
  { k: ['bill', 'invoice', 'receipt', 'paperwork', 'document', 'proof', 'official'], r: BILL_R },
  { k: ['register', 'sign up', 'create account', 'join', 'account', 'registration'], r: REG_R },
  { k: ['reward', 'points', 'loyalty', 'earn', 'benefit', 'bonus', 'credit'], r: REWARD_R },
  { k: ['delivery', 'shipping', 'logistics', 'transport', 'ship', 'courier', 'receive', 'arrive'], r: DELIVERY_R },
  { k: ['payment', 'escrow', 'pay', 'transfer', 'mobile money', 'orange', 'mtn', 'wave'], r: PAYMENT_R },
  { k: ['condition', 'quality', 'used', 'second-hand', 'authentic', 'genuine', 'grade'], r: CONDITION_R },
  { k: ['privacy', 'pseudonym', 'anonymous', 'identity', 'handle', 'username', 'private'], r: PRIVACY_R },
  { k: ['game', 'challenge', 'fun', 'win', 'play', 'quiz', 'contest'], r: GAME_R },
  { k: ['who', 'audience', 'target', 'student', 'fonctionnaire', 'fashion', 'everyone'], r: WHO_R },
  { k: ['what is marketi', 'about', 'platform', 'tell me about', 'marketi'], r: ABOUT_R },
];

const DISCOVERY = [
  'That is an interesting question. Did you know Marketi was built entirely by Cameroonian youth? We understand the local market because we live in it. Every feature was designed with our community in mind. What specific aspect would you like me to explain in more detail?',
  'Great question. Marketi is Cameroon most exciting second-hand marketplace completely free, always fair, and built for everyone. Would you like me to explain selling, TROC, payments, protection, rewards, or privacy?',
  'Thanks for asking. Marketi negotiates directly with local enterprises so buyers get fair prices while sellers keep healthy margins. Less waste, more sharing. What interests you most about the platform?',
  'I love your curiosity. Marketi stands between our people and prices designed to exploit them. You can ask me about selling, TROC, payment security, rewards, privacy, delivery, or anything else about the platform.',
];

function findResponse(msg) {
  const m = msg.toLowerCase().trim();
  for (const t of KNOWLEDGE) {
    if (t.k.some(kw => m.includes(kw))) return t.r;
  }
  return DISCOVERY[Math.floor(Math.random() * DISCOVERY.length)];
}

function ChatMessage({ role, content }) {
  const isBot = role === 'bot';
  return (
    <div className={'flex items-start gap-3 ' + (isBot ? '' : 'flex-row-reverse')}>
      <div className={'w-8 h-8 rounded-full flex items-center justify-center shrink-0 ' + (isBot ? 'bg-gold-gradient text-navy shadow-glow' : 'bg-navy dark:bg-slate-600 text-white')}>
        {isBot ? <Bot size={16} /> : <MessageCircle size={16} />}
      </div>
      <div className={'max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ' + (isBot ? 'bg-white dark:bg-slate-800 text-ink dark:text-slate-200 rounded-bl-sm border border-gold/10' : 'bg-navy dark:bg-slate-700 text-white rounded-br-sm')}>
        {content}
      </div>
    </div>
  );
}

function NotLoggedIn() {
  return (
    <div className="min-h-screen bg-bg dark:bg-[#0F172A] flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-md card-premium rounded-2xl p-9 shadow-sm text-center">
        <div className="w-14 h-14 rounded-2xl bg-gold-gradient flex items-center justify-center mx-auto mb-6 shadow-glow">
          <Bot size={28} className="text-navy" />
        </div>
        <h1 className="font-serif font-medium text-2xl text-navy dark:text-slate-100 mb-2">Marketi Assistant</h1>
        <p className="text-sm text-ink-soft dark:text-slate-400 mb-6 leading-relaxed">
          Chat with our AI assistant to learn everything about Marketi.
        </p>
        <p className="text-xs text-ink-soft dark:text-slate-400 mb-8">You need an account to use the assistant.</p>
        <div className="flex flex-col gap-3">
          <Link to="/login" className="btn-gold justify-center"><LogIn size={16} /> Sign in</Link>
          <Link to="/register" className="btn-outline justify-center dark:text-slate-100 dark:border-slate-600"><UserPlus size={16} /> Create an account</Link>
        </div>
      </div>
    </div>
  );
}

export default function Messages() {
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([{
    role: 'bot',
    content: 'Bonjour! I am the Marketi assistant. I can answer any questions about the marketplace selling, TROC exchanges, payments, protection, rewards, and more. How can I help you today?',
  }]);
  const [isTyping, setIsTyping] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem(AUTH_KEY);
    if (saved) {
      try { setIsLoggedIn(!!JSON.parse(saved).email); } catch { setIsLoggedIn(false); }
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getResponse = (text) => new Promise(resolve => {
    setTimeout(() => resolve(findResponse(text)), 800 + Math.random() * 700);
  });

  const handleSend = async () => {
    const text = draft.trim();
    if (!text || isTyping) return;
    setDraft('');
    setIsTyping(true);
    const response = await getResponse(text);
    setMessages(prev => [...prev, { role: 'user', content: text }, { role: 'bot', content: response }]);
    setIsTyping(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const askQuestion = async (q) => {
    setIsTyping(true);
    const response = await getResponse(q);
    setMessages(prev => [...prev, { role: 'user', content: q }, { role: 'bot', content: response }]);
    setIsTyping(false);
  };

  if (!isLoggedIn) return <NotLoggedIn />;

  return (
    <div className="pt-28 pb-24 bg-bg dark:bg-[#0F172A] min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center shadow-glow">
            <Bot size={22} className="text-navy" />
          </div>
          <div>
            <h1 className="font-serif font-medium text-3xl text-navy dark:text-slate-100">Marketi Assistant</h1>
            <p className="text-xs text-ink-soft dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
              <Sparkles size={12} className="text-gold" /> I know everything about Marketi. Ask me anything!
            </p>
          </div>
        </div>

        <div className="card-premium rounded-2xl overflow-hidden min-h-[560px] flex flex-col shadow-sm">
          <div className="flex-1 p-5 md:p-6 overflow-y-auto flex flex-col gap-4 max-h-[480px]">
            {messages.map((m, i) => (
              <ChatMessage key={i} role={m.role} content={m.content} />
            ))}
            {isTyping && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center shrink-0 shadow-glow">
                  <Bot size={16} className="text-navy" />
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-2xl rounded-bl-sm px-4 py-3 border border-gold/10">
                  <div className="flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin text-gold-rich" />
                    <span className="text-xs text-ink-soft dark:text-slate-400">Thinking...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {messages.length <= 2 && (
            <div className="px-5 md:px-6 pb-2">
              <p className="text-[11px] font-mono tracking-wider uppercase text-ink-soft dark:text-slate-400 mb-2">Try asking</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED.map((q) => (
                  <button key={q} onClick={() => askQuestion(q)}
                    className="text-xs bg-bg dark:bg-slate-700 text-ink-soft dark:text-slate-300 px-3 py-1.5 rounded-full border border-gold/15 hover:border-gold/40 hover:text-navy dark:hover:text-slate-100 transition-colors">
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="px-5 md:px-6 py-4 border-t border-gold/10">
            <div className="flex gap-3">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything about Marketi..."
                className="flex-1 bg-bg dark:bg-slate-800 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gold/30 dark:text-slate-100 dark:placeholder-slate-400"
              />
              <button onClick={handleSend} disabled={!draft.trim() || isTyping}
                className="btn-gold px-4 disabled:opacity-40 disabled:cursor-not-allowed">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

