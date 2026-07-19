export const categories = [
  'Fashion', 'Electronics', 'Home & Living', 'Books & Media', 'Beauty', 'Kids & Baby', 'Sports', 'Vehicles'
];

export const listings = [
  { id: 1, title: 'Leather Weekender Bag', price: 28000, category: 'Fashion', condition: 'Like new', city: 'Yaoundé', seller: 'Aïcha K.', pseudonym: false, image: 'bag', trocEligible: true, featured: true },
  { id: 2, title: 'iPhone 12, 128GB', price: 145000, category: 'Electronics', condition: 'Good', city: 'Douala', seller: 'anon_ray22', pseudonym: true, image: 'phone', trocEligible: false, featured: true },
  { id: 3, title: 'Oak Dining Table (6-seat)', price: 95000, category: 'Home & Living', condition: 'Good', city: 'Yaoundé', seller: 'Marielle T.', pseudonym: false, image: 'table', trocEligible: true, featured: false },
  { id: 4, title: 'Nike Air Force 1, size 42', price: 18000, category: 'Fashion', condition: 'Very good', city: 'Bafoussam', seller: 'sneakhead_cm', pseudonym: true, image: 'shoes', trocEligible: true, featured: true },
  { id: 5, title: 'Complete French Lit. Bookset', price: 12000, category: 'Books & Media', condition: 'Good', city: 'Yaoundé', seller: 'Serge M.', pseudonym: false, image: 'books', trocEligible: true, featured: false },
  { id: 6, title: 'Baby Stroller, 3-in-1', price: 42000, category: 'Kids & Baby', condition: 'Like new', city: 'Douala', seller: 'anon_maman2', pseudonym: true, image: 'stroller', trocEligible: false, featured: false },
  { id: 7, title: 'Canon EOS 200D Camera', price: 165000, category: 'Electronics', condition: 'Good', city: 'Yaoundé', seller: 'Franck D.', pseudonym: false, image: 'camera', trocEligible: false, featured: true },
  { id: 8, title: 'Vintage Denim Jacket', price: 9500, category: 'Fashion', condition: 'Very good', city: 'Bamenda', seller: 'thrift_queen', pseudonym: true, image: 'jacket', trocEligible: true, featured: false },
];

export const testimonials = [
  { name: 'Serge, 24', role: 'Student, Yaoundé', text: "I furnished my entire studio through Marketi — half the price of retail, and every seller had a real bill to show for it." },
  { name: 'Marielle, 31', role: 'Civil servant', text: "Between two admin postings, money gets tight. Marketi let me sell what I wasn't using and pick up what I actually needed." },
  { name: 'Aïcha, 22', role: 'Fashion enthusiast', text: "The TROC feature is genius. I traded three pieces I never wore for one jacket I actually love — no cash, no stress." },
];

export const currentUser = {
  name: 'Davila Z.',
  handle: 'davila_z',
  usePseudonym: false,
  city: 'Yaoundé',
  rewardPoints: 1240,
  memberSince: 'Jul 2026',
  listingsCount: 5,
  tradesCount: 12,
  rating: 4.8,
};

export const conversations = [
  { id: 1, withUser: 'Aïcha K.', listing: 'Leather Weekender Bag', lastMessage: 'Is the bag still available?', time: '10:24', unread: true },
  { id: 2, withUser: 'sneakhead_cm', listing: 'Nike Air Force 1', lastMessage: 'Can you do 15,000?', time: 'Yesterday', unread: false },
  { id: 3, withUser: 'Marielle T.', listing: 'Oak Dining Table', lastMessage: 'Deal! See you Saturday.', time: 'Mon', unread: false },
];

export const messagesThread = [
  { from: 'them', text: 'Hi! Is the bag still available?', time: '10:20' },
  { from: 'me', text: 'Yes, still available! Barely used, all straps intact.', time: '10:22' },
  { from: 'them', text: 'Perfect, would you consider a TROC swap for a pair of sneakers?', time: '10:24' },
];
