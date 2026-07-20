import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Send, Bot, Sparkles, Loader2, LogIn, UserPlus, MessageCircle, ExternalLink } from 'lucide-react';

const AUTH_KEY = 'marketi-auth';

const suggestedQuestions = [
  'How do I sell an item on Marketi?',
  'Can you explain TROC exchange in detail?',
  'How does payment security work?',
  'What rewards can I earn?',
  'Tell me about Marketi Protection',
];

// ===== KNOWLEDGE ENGINE =====
// Topics organized by category for comprehensive, detailed responses

const knowledge = {
  selling: {
    keywords: ['sell', 'selling', 'list', 'listing', 'post', 'publish', 'offer', 'put up'],
    response: `Absolutely! Here's a complete guide to selling on Marketi 📦

**Step 1 — Start a listing**
Click the "Sell an item" button in the top navigation bar. It's gold-coloured and easy to spot.

**Step 2 — Add great photos**
Take clear, well-lit photos of your item from different angles. Good photos help your item sell faster and build trust with buyers.

**Step 3 — Write a compelling title**
Be specific! Instead of "Bag for sale", try "Genuine Leather Weekender Bag — Brown, barely used". Include the brand, size, colour, and condition.

**Step 4 — Choose the right category**
Select from categories like Fashion, Electronics, Home & Living, Books & Media, Beauty, Kids & Baby, Sports, or Vehicles. This helps buyers find your item.

**Step 5 — Set a fair price**
Price your item honestly. Check similar listings on Marketi to see what comparable items are going for. Remember, Marketi is about making quality affordable!

**Step 6 — Describe thoroughly**
Write a detailed description covering the item's condition (any scratches, wear, or defects), its story (how long you've had it, why you're selling), and why it's worth the price. Honesty is everything here.

**Step 7 — TROC eligibility (optional)**
You can mark your item as open to TROC — meaning you're willing to swap it for another item instead of selling. This opens up more possibilities!

**Step 8 — Publish!**
Once published, your listing appears in the Browse section where hundreds of potential buyers can discover it.

**Pro tips:**
✨ Featured listings get more visibility
🏷️ Competitive pricing attracts faster sales
💬 Respond quickly to buyer messages
📋 Every sale comes with a Marketi Bill for professionalism

That's it! Simple, free, and effective. Ready to start listing? 😊`,
  },

  troc: {
    keywords: ['troc', 'exchange', 'swap', 'trade', 'barter', 'switch'],
    response: `Great question! Let me explain TROC in full detail 🔄

**What is TROC?**
TROC (pronounced "trok") is Marketi's intelligent exchange system. Instead of selling an item for cash, you can propose swapping it with another item of comparable value. Think of it as a modern, digital version of traditional bartering — but smarter and safer!

**How does it work?**

1️⃣ **Find a TROC-eligible item**
Items marked with a "TROC" badge in the Browse section are open to exchange. You'll see this badge clearly on listing cards and detail pages.

2️⃣ **Propose a swap**
When you find something you want, instead of clicking "Buy now", you can click "Propose a swap". This starts a conversation where you can offer one of your own items in exchange.

3️⃣ **Negotiate fairly**
Marketi's system helps match items of comparable value, so both sides get a fair deal. You discuss and agree on the swap through the chat system.

4️⃣ **Complete the exchange**
Once both parties agree, you ship your items to each other. Marketi's logistics partners make this smooth and trackable.

**Why use TROC?**
💰 **Save cash** — No money needs to change hands!
♻️ **Sustainable** — Give items a second life
🤝 **Community** — Build connections with other users
🎯 **Access items you couldn't otherwise afford**

**Perfect for:**
- Fashion lovers swapping clothes they've outgrown
- Students trading textbooks and furniture
- Families exchanging baby items as children grow
- Anyone who has something valuable they no longer need

The beauty of TROC is that both people walk away happy — you get something you want, and you pass along something someone else needs. It's Marketi's most loved feature! 💛`,
  },

  protection: {
    keywords: ['protection', 'protect', 'insurance', 'secure', 'safety', 'safe', 'guarantee', 'warranty', 'cover'],
    response: `Let me explain Marketi Protection in detail 🛡️

**What is Marketi Protection?**
Marketi Protection is an optional coverage layer that you can activate when making a purchase. Think of it as a safety net for your transaction.

**How it works:**

✅ **At checkout** — You'll see the option to toggle Marketi Protection on
✅ **If something goes wrong** — Whether the item doesn't arrive, arrives damaged, or isn't as described, Marketi steps in
✅ **We help make it right** — Depending on the situation, this could mean a refund, a return, or mediation between buyer and seller

**What's covered:**
- Items that don't arrive within the expected delivery window
- Items arriving significantly damaged or broken
- Items that don't match the listing description
- Authenticity issues (for branded items)

**What's not covered:**
- Normal wear and tear as described
- Buyer's remorse (change of mind)
- Items not picked up from delivery point

**Why it matters:**
Cameroon's second-hand market has traditionally been based on trust alone. Marketi Protection brings professional-grade security to every transaction. It means you can shop with confidence, knowing that your purchase is backed by more than just a promise.

**Cost?**
Marketi Protection is optional and reasonably priced. You'll see the exact cost at checkout before you confirm your purchase.

**The Marketi Bill difference**
Every transaction — protected or not — comes with a Marketi Bill. This official receipt includes all transaction details: item, price, date, seller, buyer, and a unique reference number. It's traceable and professional, bringing proper paperwork to the second-hand market.

Think of Marketi Protection as peace of mind, and the Marketi Bill as proof. Together, they make second-hand shopping as secure as buying new! 🎯`,
  },

  pricing: {
    keywords: ['free', 'cost', 'price', 'fee', 'subscription', 'pay', 'charge', 'pricing', 'money', 'commission'],
    response: `Let me be crystal clear about Marketi's pricing 💯

**Marketi is 100% FREE. Forever. No exceptions.**

Here's what that means for you:

✅ **No subscription fees** — Unlike some platforms that charge monthly or yearly, Marketi costs absolutely nothing to use
✅ **No listing fees** — You can list as many items as you want without paying a single franc
✅ **No transaction fees** — When you sell something, you keep the full amount
✅ **No hidden charges** — What you see is what you get. No surprises.
✅ **No tiers or premium plans** — Everyone gets the same great experience

**How is Marketi free?**
Great question! Marketi operates differently from traditional marketplaces. We believe that access to quality second-hand goods shouldn't be a luxury. The platform is built by Cameroonian youth who understand the financial realities of our community. Our mission is social impact, not profit extraction.

**What about TROC?**
TROC exchanges are also completely free! Whether you're swapping or selling, Marketi never takes a cut.

**Optional paid features (in development):**
- Marking a listing as "Featured" for extra visibility
- Marketi Protection (insurance for high-value purchases)

But the core marketplace? Always free, always accessible.

**Our promise to you:**
Marketi exists to stand between our people and prices designed to exploit them. Free access isn't a promotion — it's our founding principle. 🤝`,
  },

  bill: {
    keywords: ['bill', 'invoice', 'receipt', 'paperwork', 'document', 'proof', 'receipt', 'official'],
    response: `Let me explain the Marketi Bill in detail 📋

**What is the Marketi Bill?**
The Marketi Bill is an official, professional receipt that's automatically generated with every transaction on the platform. It's not just a piece of paper — it's a commitment to transparency and professionalism.

**What's on the Marketi Bill?**
🧾 **Item details** — Name, category, condition, and description
💰 **Price** — The exact amount paid
👤 **Buyer information** — Name or pseudonym
👤 **Seller information** — Name or pseudonym
📅 **Date of transaction** — Exact timestamp
🔢 **Unique reference number** — A traceable transaction ID
📌 **Marketi Protection status** — Whether coverage was selected

**Why is it important?**

1️⃣ **Trust** — In many second-hand markets, transactions happen informally with no record. The Marketi Bill changes that by creating a traceable, professional record.

2️⃣ **Proof of purchase** — If you ever need to return an item, prove ownership, or reference a transaction, your Marketi Bill is your official record.

3️⃣ **Professionalism** — Whether you're a student, fonctionnaire, or fashion lover, every transaction you make on Marketi comes with proper documentation.

4️⃣ **Dispute resolution** — In the rare case something goes wrong, the Marketi Bill provides all the details needed to resolve the issue fairly.

**It's automatic!**
You don't have to do anything — the Marketi Bill is generated automatically for every completed transaction. No requesting, no extra steps, no hassle.

This is just one of the ways Marketi is bringing professionalism and trust to Cameroon's second-hand market. We believe trust needs paperwork, not just promises! 📄✨`,
  },

  registration: {
    keywords: ['register', 'sign up', 'create account', 'join', 'account', 'registration', 'become a member'],
    response: `Creating a Marketi account is quick, easy, and completely free! Let me walk you through it 🚀

**How to register:**

1️⃣ Click "Create an account" on the login page
2️⃣ Enter your full name (or choose a pseudonym for privacy!)
3️⃣ Provide your email address or phone number
4️⃣ Create a secure password
5️⃣ Select your country of origin
6️⃣ Optionally toggle "Use a pseudonym" to trade anonymously
7️⃣ Click "Create account" — done!

**What happens after registration?**

🎉 **Welcome!** You're now part of the Marketi community
📊 **Access your Dashboard** — Manage all your activity from one place
💬 **Chat with the Marketi Assistant** — Get answers to any question
📦 **Start listing items** — Sell or trade right away
🔍 **Browse listings** — Discover treasures at honest prices

**Why create an account?**

✅ **Sell items** — List your belongings for cash or TROC exchange
✅ **Buy with confidence** — Use escrow payments and Marketi Protection
✅ **Track rewards** — Earn points from every transaction
✅ **Manage messages** — One inbox for all your conversations
✅ **Full control** — Edit your profile, listings, and settings anytime

**Privacy options:**
You can choose to use a pseudonym (a handle like @fashion_lover_cm) instead of your real name. Your identity stays private while you trade. You can change this preference anytime in your account settings.

**No strings attached:**
No credit card required. No subscription. No hidden fees. Marketi is free, always.

Ready to join? Click "Create an account" and become part of Cameroon's most exciting marketplace! 🇨🇲✨`,
  },

  rewards: {
    keywords: ['reward', 'points', 'loyalty', 'earn', 'benefit', 'bonus', 'credit', 'incentive'],
    response: `Let me tell you about Marketi's reward system — it's one of my favourite features! 🎁

**How it works:**
Every time you complete a transaction on Marketi — whether you're buying, selling, or trading via TROC — you earn reward points. It's our way of saying thank you for being part of the community!

**What earns you points:**
🛍️ **Buying an item** — Points for every purchase
📦 **Selling an item** — Points when your item sells
🔄 **Completing a TROC** — Points for successful swaps
⭐ **Getting positive reviews** — Bonus points for great experiences
🏆 **Winning challenges** — Extra points from games

**What can you do with points?**

As the program grows, points will unlock:
- **Featured listings** — Get more visibility for your items
- **Discounts on Marketi Protection** — Save on purchase insurance
- **Exclusive badges** — Show off your Marketi status
- **Community recognition** — Top earners get special perks

**Our philosophy:**
"Every transaction rewarded" isn't just a tagline — it's how we operate. Traditional marketplaces take value out of the community. Marketi puts value back in. Every action you take builds value that comes back to you.

**Loyalty that's actually loyal:**
Unlike programs that make you jump through hoops or pay for premium tiers, Marketi rewards are earned naturally through participation. The more you use Marketi, the more you gain.

**Current status:**
Reward points are already being tracked on your Dashboard. The full redemption system is launching soon — and early members get first access to everything!

Think of it as the marketplace that invests in you, not the other way around. 💛`,
  },

  delivery: {
    keywords: ['delivery', 'shipping', 'logistics', 'transport', 'ship', 'courier', 'post', 'mail', 'receive', 'arrive'],
    response: `Let me explain how delivery works on Marketi 🚚

**Our logistics partner:**
Marketi partners with top-tier logistics providers across Cameroon to handle all deliveries. This means your items are transported safely, professionally, and with full tracking.

**How delivery works:**

1️⃣ **After purchase confirmation** — The seller prepares your item for shipping
2️⃣ **Pickup** — Our logistics partner collects the item from the seller
3️⃣ **In transit** — Your item is transported with tracking every step of the way
4️⃣ **Delivery** — You receive your item at your specified address
5️⃣ **Confirmation** — Both parties confirm satisfaction, then funds are released

**Coverage areas:**
We currently serve major cities including:
📍 Yaoundé
📍 Douala
📍 Bafoussam
📍 Bamenda
📍 And expanding to more locations!

**Delivery times:**
- Within the same city: usually 1-2 business days
- Between major cities: 2-4 business days
- Remote areas: may take longer (we'll keep you informed)

**Cost:**
Delivery costs are calculated based on distance, item size, and weight. You'll see the exact cost before confirming your purchase — no surprises!

**Tracking:**
Every delivery comes with a tracking number so you always know where your item is. No more wondering "is it there yet?"

**Safety first:**
All deliveries are handled by vetted, professional logistics staff. Your items are handled with care and respect.

**For sellers:**
When you sell an item, you just need to package it securely and hand it to our logistics partner. They handle the rest!

Marketi makes delivery simple so you can focus on what matters — finding and sharing treasures! 🎯`,
  },

  payment: {
    keywords: ['payment', 'escrow', 'pay', 'money', 'fcfA', 'transfer', 'payment method', 'mobile money', 'orange money', 'mtn', 'wave'],
    response: `Let me explain how payments work on Marketi — it's designed for your safety 🔒

**The Escrow System:**
Marketi uses an in-app escrow payment system. "Escrow" means a neutral third party holds the funds until both sides are satisfied. Here's how it works:

**Step-by-step:**

1️⃣ **You buy** — When you click "Buy now", your payment is collected and held securely by Marketi
2️⃣ **Seller ships** — The seller sends the item through our logistics partner
3️⃣ **You receive** — The item arrives at your door
4️⃣ **You confirm** — Once you're happy with the item, you confirm satisfaction
5️⃣ **Funds released** — The money is released to the seller

**Why escrow?**

🔐 **Security** — Your money is never sent directly to a stranger
🤝 **Fairness** — Sellers know you're serious because funds are already secured
🛡️ **Protection** — If the item never arrives or isn't as described, your funds are protected
😌 **Peace of mind** — Both sides can transact with confidence

**Payment methods (coming soon):**
- Mobile Money (Orange Money, MTN Mobile Money)
- Wave
- Bank transfer
- Cash on delivery (in select areas)

**The Marketi Promise:**
Every transaction on Marketi is designed so that BOTH parties feel secure. The buyer knows their money is safe until they receive the item. The seller knows the buyer is committed because funds are already held.

**What about TROC?**
TROC exchanges don't involve money — it's item-for-item! But both parties still confirm satisfaction before the swap is finalised.

**No hidden fees:**
Marketi never takes a cut of your payments. 100% free, always.`,
  },

  condition: {
    keywords: ['condition', 'quality', 'used', 'second-hand', 'authentic', 'genuine', 'grade', 'state'],
    response: `Great question about item quality and condition! Let me explain how Marketi handles this ✅

**Condition ratings:**
Every listing on Marketi includes a clear condition rating so you know exactly what to expect:

🌟 **Like New** — Barely used, no visible wear, works perfectly. Often includes original packaging.
👍 **Very Good** — Lightly used with minimal signs of wear. Fully functional and well-maintained.
🙂 **Good** — Normal signs of use but still in solid shape. All features work properly.
👌 **Fair** — Visible wear and possibly some cosmetic issues, but still functional and usable.

**Quality standards:**
- Sellers are encouraged to describe honestly
- Detailed photos are recommended for transparency
- The description should mention any defects, scratches, or issues
- Marketi encourages fair pricing based on condition

**Authenticity:**
For branded items, sellers should indicate authenticity. The Marketi community values honesty, and authentic items build trust.

**What if the item isn't as described?**
If you receive an item that significantly differs from its listing (wrong condition, wrong item, undisclosed damage):
1. Contact the seller through the chat system
2. If unresolved, Marketi can help mediate
3. With Marketi Protection, you may be eligible for a resolution

**For sellers:**
Being honest about condition builds your reputation. Happy buyers leave good reviews and come back for more. Plus, every transaction with proper paperwork (Marketí Bill) builds trust in the whole community.

**Our philosophy:**
"Second-hand doesn't mean second-best." Quality items at honest prices — that's what Marketi is all about. Every item has a story, and we help it find its next chapter. 💫`,
  },

  privacy: {
    keywords: ['privacy', 'pseudonym', 'anonymous', 'identity', 'anonymous', 'handle', 'username', 'private', 'hidden'],
    response: `Marketi takes your privacy seriously. Let me explain your options 🔐

**Trade with confidence:**
When you register, you have the option to use a pseudonym (a handle like @thrift_queen or @anon_ray22) instead of your real name. This means:

✅ **Your real name stays private** — Other users only see your chosen handle
✅ **Full functionality** — You can buy, sell, and trade just like anyone else
✅ **Change anytime** — You can switch between real name and pseudonym in your settings
✅ **Your choice** — Some people prefer real names for trust, others prefer privacy

**Why use a pseudonym?**
- You value your privacy
- You're selling personal items you'd rather not attach your name to
- You want to keep your Marketi activity separate from other parts of your life
- You simply prefer the freedom of anonymity

**Why use your real name?**
- Builds trust with buyers and sellers
- Creates a more personal connection in the community
- Makes conversations feel more genuine
- Some people prefer transparency

**Both choices are respected:**
Marketi believes that "your identity, your call" — confidentiality is a setting, not a compromise. Whether you trade as yourself or behind a handle, you get the same great experience.

**Security:**
Your account data is stored securely. Your email and personal details are never shared with other users unless you choose to reveal them.

**Changing your preference:**
You can update your choice anytime in your Dashboard's Profile Settings section.

Privacy isn't just a feature on Marketi — it's a fundamental right we protect. 🛡️`,
  },

  games: {
    keywords: ['game', 'challenge', 'fun', 'win', 'play', 'gamification', 'quiz', 'contest'],
    response: `Let me tell you about the fun side of Marketi — our games and challenges! 🎮

**What are Marketi Challenges?**
Small, fun activities built into the app that keep things exciting! Every challenge you complete earns you reward points that add real value back to your account.

**Types of challenges:**

🏆 **Listing challenges** — List a certain number of items within a timeframe
🔄 **TROC challenges** — Complete a TROC exchange
⭐ **Review challenges** — Leave reviews for transactions
🎯 **Engagement challenges** — Browse, message, and interact with the community

**Why games?**
Marketi isn't just about transactions — it's about building a community. Games make the experience more enjoyable and rewarding. We believe that:
- Shopping should be fun
- Selling should be satisfying
- Trading should be an adventure

**What you can win:**
- Reward points (which build value in your account)
- Exclusive badges for your profile
- Featured listing slots
- Special recognition in the community

**Our philosophy:**
"Small challenges built into the app keep things fun, and every win adds real value back." We're building more than a marketplace — we're building an experience.

**Coming soon:**
More games, bigger challenges, and even better rewards are on the way. Early members get first access to everything Marketi launches with! 🚀`,
  },

  target: {
    keywords: ['who', 'for whom', 'audience', 'target', 'persona', 'student', 'fonctionnaire', 'fashion', 'declutter', 'job', 'everyone'],
    response: `Marketi is built for EVERYONE in Cameroon who believes quality shouldn't be a luxury 🎯

**Our five key profiles:**

👔 **The Fonctionnaire**
Steady income, sharper choices. Between paydays, or simply wanting to stretch your salary further, Marketi helps you find what you need without breaking the bank.

📚 **The Student**
Kitting out a life, on a budget. From textbooks to furniture to fashion, students can furnish their entire lifestyle through Marketi at a fraction of retail prices.

👗 **The Fashion Lover**
Chasing the find, not the price tag. For those who love style but refuse to pay inflated prices. TROC is perfect for refreshing your wardrobe without spending cash.

💼 **Between Jobs**
Turning what you own into what you need. When money is tight, Marketi lets you sell what you're not using and buy what you actually need. A lifeline, not just a marketplace.

🏠 **The Declutterer**
Someone else needs it more than your closet does. Turn unused items into cash or trades. Decluttering has never been more rewarding.

**But really, Marketi is for:**
- Young professionals starting out
- Parents looking for affordable kids' items
- Anyone who loves a good deal
- People who believe in sustainable consumption
- The entire Cameroonian community

**No exceptions:**
We say "Everyone welcome, no exceptions" because we mean it. Marketi is designed to be accessible to all — regardless of your budget, background, or browsing habits.

**Our mission:**
"We're not just building a marketplace — we're standing between our people and prices designed to exploit them."

Marketi is made by Cameroonian youth, for everyone. And everyone means YOU. 🇨🇲💛`,
  },

  general: {
    keywords: ['what is marketi', 'about', 'platform', 'marketi', 'website', 'app', 'tell me about'],
    response: `I'd love to tell you about Marketi! 🎉

**What is Marketi?**
Marketi is a Cameroonian marketplace built by youth, for everyone. We connect people who want to buy, sell, and trade quality second-hand goods at honest prices. Think of it as Cameroon's most trusted second-hand marketplace.

**Our mission:**
"Everyday treasures, luxury made available." We believe quality shouldn't be locked behind a price tag designed to exclude people. We make what's genuinely good, available.

**Key features at a glance:**

🔄 **TROC** — Intelligent item exchange (swap instead of sell)
🛡️ **Marketi Protection** — Optional purchase coverage
📋 **Marketi Bill** — Official receipt for every transaction
💰 **Escrow Payments** — Secure, held funds until satisfaction
⭐ **Reward Points** — Earn from every transaction
💬 **Dedicated Chat** — One inbox for everything
🎮 **Games & Challenges** — Fun activities that earn rewards
🔐 **Privacy Options** — Trade under your real name or a pseudonym
🚚 **Professional Delivery** — Top-tier logistics partners
💯 **Free Forever** — No subscriptions, no hidden fees

**For everyone:**
- The fonctionnaire between paydays
- The student furnishing a first room
- The fashion lover hunting the next find
- Anyone between jobs
- The declutterer with items to share

**Our values:**
🤝 **Community-first** — Built by Cameroonian youth
💛 **Fair prices** — Negotiated with local enterprises
📄 **Transparency** — Proper paperwork for every transaction
🔒 **Security** — Escrow payments and optional protection
🌍 **Accessible** — Free for everyone, always

**The story:**
Marketi exists on one belief: that the second-hand market can be professional, trustworthy, and accessible. We're not just building a marketplace — we're creating a movement toward conscious consumption and community support.

**Join us!**
Create an account (it's free!) and start exploring. Whether you're buying, selling, or trading, Marketi is your platform. 🇨🇲✨`,
  },
};

// Response templates for when no specific topic is matched
const discoveryResponses = [
  `That's an interesting question! While I think about the best answer, here's something you might not know about Marketi:

Did you know that Marketi was built entirely by Cameroonian youth? We understand the local market because we live in it. Every feature — from TROC exchanges to escrow payments — was designed with the Cameroonian community in mind.

Could you tell me a bit more about what you're looking for? I'm happy to help with anything about selling, buying, TROC, payments, delivery, rewards, or privacy! 💛`,

  `Great question! Marketi has so many features that I love sharing about. Let me give you a quick overview:

🌟 We're Cameroon's most exciting second-hand marketplace — completely free, always fair, and built for everyone.

What would you like to explore further? I can dive deep into:
• How to sell items step by step
• The TROC exchange system
• Payment security and escrow
• Marketi Protection and the Marketi Bill
• Reward points and games
• Privacy and pseudonyms
• Delivery and logistics

Just let me know what interests you! 🚀`,

  `Thanks for reaching out! I'm here to help you understand everything about Marketi.

Here's a quick fact: Marketi negotiates directly with local enterprises so buyers get fair prices while sellers still keep healthy margins. Less waste, more sharing — that's what we're about.

What specific aspect of Marketi would you like me to explain? I'm an expert on all our features and I'd love to help! 😊`,

  `I love your curiosity! Marketi is built on a simple belief: quality second-hand goods should be accessible to everyone in Cameroon, not just those who can afford retail prices.

Some things you can ask me about:
• "How do I start selling?" 
• "What is TROC and how do I use it?"
• "Is my money safe when I buy?"
• "How do I earn rewards?"
• "Can I trade anonymously?"

What catches your interest? 💫`,
];

// ===== RESPONSE ENGINE =====
function findBestResponse(message) {
  const msg = message.toLowerCase().trim();

  // Check all knowledge topics for keyword matches
  for (const [, topic] of Object.entries(knowledge)) {
    const match = topic.keywords.some((kw) => msg.includes(kw));
    if (match) {
      return topic.response;
    }
  }

  // If no topic matched, use a discovery response to engage the user
  return discoveryResponses[Math.floor(Math.random() * discoveryResponses.length)];
}

function ChatMessage({ role, content }) {
  const isBot = role === 'bot';
  return (
    <div className={`flex items-start gap-3 ${isBot ? '' : 'flex-row-reverse'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isBot ? 'bg-gold-gradient text-navy shadow-glow' : 'bg-navy dark:bg-slate-600 text-white'}`}>
        {isBot ? <Bot size={16} /> : <MessageCircle size={16} />}
      </div>
      <div
        className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
          isBot
            ? 'bg-white dark:bg-slate-800 text-ink dark:text-slate-200 rounded-bl-sm border border-gold/10'
            : 'bg-navy dark:bg-slate-700 text-white rounded-br-sm'
        }`}
      >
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
          Chat with our AI assistant to learn everything about Marketi — how to sell, trade with TROC, payments, protection, and more.
        </p>
        <p className="text-xs text-ink-soft dark:text-slate-400 mb-8">
          You need an account to use the assistant.
        </p>
        <div className="flex flex-col gap-3">
          <Link to="/login" className="btn-gold justify-center"><LogIn size={16}/> Sign in</Link>
          <Link to="/register" className="btn-outline justify-center dark:text-slate-100 dark:border-slate-600"><UserPlus size={16}/> Create an account</Link>
        </div>
      </div>
    </div>
  );
}

export default function Messages() {
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      content:
        "👋 Bonjour! I'm the Marketi assistant. I'm here to answer any questions you have about the marketplace — selling, TROC exchanges, payments, protection, rewards, and more. Feel free to ask me anything! How can I help you today?",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem(AUTH_KEY);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setIsLoggedIn(!!data.email);
      } catch {
        setIsLoggedIn(false);
      }
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getResponse = (text) => {
    return new Promise((resolve) => {
      // Simulate AI thinking time for natural feel
      const delay = 800 + Math.random() * 700;
      setTimeout(() => {
        resolve(findBestResponse(text));
      }, delay);
    });
  };

  const handleSend = async () => {
    const text = draft.trim();
    if (!text || isTyping) return;

    setDraft('');
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setIsTyping(true);

    const response = await getResponse(text);
    setMessages((prev) => [...prev, { role: 'bot', content: response }]);
    setIsTyping(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const askQuestion = async (q) => {
    setMessages((prev) => [...prev, { role: 'user', content: q }]);
    setIsTyping(true);

    const response = await getResponse(q);
    setMessages((prev) => [...prev, { role: 'bot', content: response }]);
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
              <Sparkles size={12} className="text-gold" /> I know everything about Marketi — ask me anything!
            </p>
          </div>
        </div>

        <div className="card-premium rounded-2xl overflow-hidden min-h-[560px] flex flex-col shadow-sm">
          {/* Messages area */}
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

          {/* Suggested questions */}
          {messages.length <= 2 && (
            <div className="px-5 md:px-6 pb-2">
              <p className="text-[11px] font-mono tracking-wider uppercase text-ink-soft dark:text-slate-400 mb-2">
                Try asking
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => askQuestion(q)}
                    className="text-xs bg-bg dark:bg-slate-700 text-ink-soft dark:text-slate-300 px-3 py-1.5 rounded-full border border-gold/15 hover:border-gold/40 hover:text-navy dark:hover:text-slate-100 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="px-5 md:px-6 py-4 border-t border-gold/10">
            <div className="flex gap-3">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything about Marketi..."
                className="flex-1 bg-bg dark:bg-slate-800 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gold/30 dark:text-slate-100 dark:placeholder-slate-400"
              />
              <button
                onClick={handleSend}
                disabled={!draft.trim() || isTyping}
                className="btn-gold px-4 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

