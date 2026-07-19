# Marketi — Frontend (React + Vite + Tailwind)

## Setup
```
npm install
npm run dev
```

## Structure
- `src/pages/` — Landing, Browse, ListingDetail, Login, Register, Dashboard, Messages, Troc, Sell
- `src/components/` — Navbar, Footer, Logo, ListingCard
- `src/data/mockData.js` — mock listings, users, conversations (swap for real API calls once backend is wired up)
- `db/schema.sql` — PostgreSQL schema/migrations for the backend (users, listings, TROC, messages, transactions, rewards, reviews)

## Brand
- Navy #0B2D63 · Gold #F4B73D · Green #2E9B36 · Background #F7F9FC · Ink #1F2937
- Fonts: Fraunces (display/serif), Inter (body), JetBrains Mono (labels)

## Next steps (backend)
1. Stand up a Node.js + Express (or Fastify) API against the PostgreSQL schema in `db/schema.sql`
2. Auth: JWT-based sessions, bcrypt password hashing
3. Replace `src/data/mockData.js` reads with API calls (React Query recommended)
4. Real-time messages: Socket.io or Postgres LISTEN/NOTIFY
5. Escrow payments: integrate a Cameroon-compatible payment provider (e.g. Mobile Money via CamPay/Notchpay) once ready
