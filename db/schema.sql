-- ============================================================
-- Marketi — PostgreSQL schema / initial migration
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ---------- USERS ----------
CREATE TABLE users (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name         VARCHAR(120) NOT NULL,
  email             VARCHAR(180) UNIQUE NOT NULL,
  phone             VARCHAR(20) UNIQUE,
  password_hash     TEXT NOT NULL,
  pseudonym         VARCHAR(60) UNIQUE,
  use_pseudonym     BOOLEAN NOT NULL DEFAULT FALSE,
  city              VARCHAR(80),
  avatar_url        TEXT,
  reward_points     INTEGER NOT NULL DEFAULT 0,
  rating_avg        NUMERIC(2,1) DEFAULT 0,
  rating_count      INTEGER NOT NULL DEFAULT 0,
  role              VARCHAR(20) NOT NULL DEFAULT 'member', -- member | admin
  is_verified       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------- CATEGORIES ----------
CREATE TABLE categories (
  id                SERIAL PRIMARY KEY,
  name              VARCHAR(60) UNIQUE NOT NULL,
  slug              VARCHAR(60) UNIQUE NOT NULL
);

-- ---------- LISTINGS ----------
CREATE TABLE listings (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category_id       INTEGER NOT NULL REFERENCES categories(id),
  title             VARCHAR(140) NOT NULL,
  description       TEXT,
  price_fcfa        INTEGER NOT NULL CHECK (price_fcfa >= 0),
  condition         VARCHAR(30) NOT NULL, -- like_new | very_good | good | fair
  city              VARCHAR(80),
  troc_eligible     BOOLEAN NOT NULL DEFAULT FALSE,
  protection_active BOOLEAN NOT NULL DEFAULT FALSE,
  status            VARCHAR(20) NOT NULL DEFAULT 'active', -- active | sold | traded | removed
  featured          BOOLEAN NOT NULL DEFAULT FALSE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_listings_category ON listings(category_id);
CREATE INDEX idx_listings_seller ON listings(seller_id);
CREATE INDEX idx_listings_status ON listings(status);

CREATE TABLE listing_images (
  id                SERIAL PRIMARY KEY,
  listing_id        UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  url               TEXT NOT NULL,
  sort_order        INTEGER NOT NULL DEFAULT 0
);

-- ---------- CONVERSATIONS & MESSAGES ----------
CREATE TABLE conversations (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id        UUID REFERENCES listings(id) ON DELETE SET NULL,
  buyer_id          UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  seller_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (listing_id, buyer_id, seller_id)
);

CREATE TABLE messages (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id   UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body              TEXT NOT NULL,
  read_at           TIMESTAMPTZ,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_messages_conversation ON messages(conversation_id);

-- ---------- TROC (EXCHANGE) ----------
CREATE TABLE troc_offers (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  offering_user_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  offering_listing_id UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  target_listing_id UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  status            VARCHAR(20) NOT NULL DEFAULT 'pending', -- pending | accepted | declined | cancelled
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  resolved_at       TIMESTAMPTZ
);

-- ---------- TRANSACTIONS ----------
CREATE TABLE transactions (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id        UUID NOT NULL REFERENCES listings(id),
  buyer_id          UUID NOT NULL REFERENCES users(id),
  seller_id         UUID NOT NULL REFERENCES users(id),
  type              VARCHAR(20) NOT NULL DEFAULT 'sale', -- sale | troc
  amount_fcfa       INTEGER NOT NULL DEFAULT 0,
  protection_active BOOLEAN NOT NULL DEFAULT FALSE,
  bill_number       VARCHAR(30) UNIQUE NOT NULL,
  status            VARCHAR(20) NOT NULL DEFAULT 'pending', -- pending | escrow_held | completed | disputed | refunded
  escrow_released_at TIMESTAMPTZ,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_transactions_buyer ON transactions(buyer_id);
CREATE INDEX idx_transactions_seller ON transactions(seller_id);

-- ---------- REWARDS LEDGER ----------
CREATE TABLE reward_events (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  transaction_id    UUID REFERENCES transactions(id) ON DELETE SET NULL,
  points            INTEGER NOT NULL,
  reason            VARCHAR(80) NOT NULL, -- e.g. 'purchase', 'sale', 'troc_completed', 'game_win'
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------- REVIEWS / REPUTATION ----------
CREATE TABLE reviews (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_id    UUID NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
  reviewer_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reviewee_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating            SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment           TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------- GAMES / ENGAGEMENT ----------
CREATE TABLE game_sessions (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  game_key          VARCHAR(40) NOT NULL,
  score             INTEGER NOT NULL DEFAULT 0,
  points_awarded    INTEGER NOT NULL DEFAULT 0,
  played_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------- SEED: categories ----------
INSERT INTO categories (name, slug) VALUES
  ('Fashion', 'fashion'),
  ('Electronics', 'electronics'),
  ('Home & Living', 'home-living'),
  ('Books & Media', 'books-media'),
  ('Beauty', 'beauty'),
  ('Kids & Baby', 'kids-baby'),
  ('Sports', 'sports'),
  ('Vehicles', 'vehicles');
