import { useState } from 'react';
import { Send, Repeat2 } from 'lucide-react';
import { conversations, messagesThread } from '../data/mockData';

export default function Messages() {
  const [active, setActive] = useState(conversations[0]);
  const [draft, setDraft] = useState('');

  return (
    <div className="pt-28 pb-24 bg-bg min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <p className="eyebrow text-gold-rich">Inbox</p>
        <h1 className="font-serif font-medium text-3xl text-navy mt-3 mb-8">Messages</h1>

        <div className="grid md:grid-cols-[300px_1fr] gap-6 card-premium rounded-2xl overflow-hidden min-h-[520px]">
          {/* conversation list */}
          <div className="border-r border-gold/15">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c)}
                className={`w-full text-left px-5 py-4 border-b border-navy/6 transition-colors ${active.id === c.id ? 'bg-bg' : 'hover:bg-bg/60'}`}
              >
                <div className="flex justify-between items-start">
                  <b className="text-sm text-ink">{c.withUser}</b>
                  <span className="text-[11px] text-ink-soft">{c.time}</span>
                </div>
                <p className="text-xs text-ink-soft mt-1 truncate">{c.lastMessage}</p>
                <span className="text-[11px] text-navy/50 mt-1 block">re: {c.listing}</span>
                {c.unread && <span className="inline-block w-2 h-2 rounded-full bg-gold mt-2"/>}
              </button>
            ))}
          </div>

          {/* thread */}
          <div className="flex flex-col">
            <div className="px-6 py-4 border-b border-gold/15 flex items-center justify-between">
              <div>
                <b className="text-sm text-navy block">{active.withUser}</b>
                <span className="text-xs text-ink-soft">re: {active.listing}</span>
              </div>
              <button className="btn-outline text-xs py-2 px-3"><Repeat2 size={14}/> Propose TROC</button>
            </div>
            <div className="flex-1 px-6 py-5 flex flex-col gap-3 overflow-y-auto">
              {messagesThread.map((m, i) => (
                <div key={i} className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${m.from === 'me' ? 'bg-navy text-white self-end rounded-br-sm' : 'bg-bg text-ink self-start rounded-bl-sm'}`}>
                  {m.text}
                </div>
              ))}
            </div>
            <div className="px-6 py-4 border-t border-gold/15 flex gap-3">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-bg rounded-xl px-4 py-3 text-sm outline-none"
              />
              <button className="btn-gold px-4"><Send size={16}/></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
