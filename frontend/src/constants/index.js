/* ============================================================
   CEYLON TOURS — Application Constants
   Microservice Architecture — API Gateway + Service Endpoints
   ============================================================ */

// ── API Gateway ────────────────────────────────────────────
// Vite exposes env vars via import.meta.env (NOT process.env)
// Create a .env.local file in your project root and add:
//   VITE_API_GATEWAY_URL=http://localhost:8080
export const API_GATEWAY_URL =
  import.meta.env.VITE_API_GATEWAY_URL || 'http://localhost:8080';

// ── Microservice Base URLs ─────────────────────────────────
export const SERVICES = {
  DESTINATION_SERVICE: `${API_GATEWAY_URL}/api/destinations`,
  PACKAGE_SERVICE:     `${API_GATEWAY_URL}/api/packages`,
  BOOKING_SERVICE:     `${API_GATEWAY_URL}/api/bookings`,
  AI_SERVICE:          `${API_GATEWAY_URL}/api/ai`,
  AUTH_SERVICE:        `${API_GATEWAY_URL}/api/auth`,
  REVIEW_SERVICE:      `${API_GATEWAY_URL}/api/reviews`,
  MEDIA_SERVICE:       `${API_GATEWAY_URL}/api/media`,
  WEATHER_SERVICE:     `${API_GATEWAY_URL}/api/weather`,
};

// ── App Config ─────────────────────────────────────────────
export const APP_CONFIG = {
  APP_NAME:      'CeylonTours',
  APP_TAGLINE:   'AI-Powered Sri Lanka Travel',
  COMPANY_EMAIL: 'hello@ceylontours.lk',
  COMPANY_PHONE: '+94 11 234 5678',
  COMPANY_ADDR:  'No. 42, Galle Road, Colombo 03, Sri Lanka',
  SOCIAL: {
    FACEBOOK:  'https://facebook.com/ceylontours',
    INSTAGRAM: 'https://instagram.com/ceylontours',
    TWITTER:   'https://twitter.com/ceylontours',
    YOUTUBE:   'https://youtube.com/ceylontours',
  },
};

// ── Navigation ─────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Destinations', href: '/destinations' },
  { label: 'Packages',     href: '/packages'     },
  { label: 'AI Planner',   href: '/planner'      },
  { label: 'About',        href: '/about'        },
];

// ── Destination Categories ─────────────────────────────────
export const DESTINATION_CATEGORIES = [
  { id: 'beach',     label: 'Beach Paradise',     icon: '🏖️' },
  { id: 'adventure', label: 'Adventure',          icon: '🧗' },
  { id: 'wildlife',  label: 'Wildlife Safari',    icon: '🐘' },
  { id: 'culture',   label: 'Culture & Heritage', icon: '🏛️' },
  { id: 'wellness',  label: 'Wellness & Spa',     icon: '🧘' },
];

// ── Static Destinations (fallback while API loads) ─────────
export const FEATURED_DESTINATIONS = [
  {
    id: 'd1', slug: 'sigiriya',
    name: 'Sigiriya',
    region: 'Central Province',
    category: 'culture',
    tagline: 'The Eighth Wonder of the World',
    price: 299,
    duration: '1–2 days',
    rating: 4.9,
    reviewCount: 2847,
    image: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800&q=85',
    highlights: ['Rock Fortress', 'Frescoes', 'Water Gardens'],
    badge: 'UNESCO Heritage',
  },
  {
    id: 'd2', slug: 'mirissa',
    name: 'Mirissa',
    region: 'Southern Province',
    category: 'beach',
    tagline: 'Where Whales Meet Turquoise Shores',
    price: 199,
    duration: '3–5 days',
    rating: 4.8,
    reviewCount: 3210,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=85',
    highlights: ['Whale Watching', 'Surfing', 'Night Life'],
    badge: 'Most Popular',
  },
  {
    id: 'd3', slug: 'yala',
    name: 'Yala National Park',
    region: 'Southern Province',
    category: 'wildlife',
    tagline: "Sri Lanka's Premier Wildlife Sanctuary",
    price: 349,
    duration: '2–3 days',
    rating: 4.9,
    reviewCount: 1984,
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=85',
    highlights: ['Leopard Safaris', 'Elephants', 'Sloth Bears'],
    badge: 'Wildlife Haven',
  },
  {
    id: 'd4', slug: 'ella',
    name: 'Ella',
    region: 'Uva Province',
    category: 'adventure',
    tagline: 'Mist, Mountains & Tea Country',
    price: 249,
    duration: '3–4 days',
    rating: 4.8,
    reviewCount: 4120,
    image: 'https://images.unsplash.com/photo-1582972236019-ea4af5ffe587?w=800&q=85',
    highlights: ['Nine Arch Bridge', 'Hiking', 'Tea Estates'],
    badge: 'Trending',
  },
  {
    id: 'd5', slug: 'kandy',
    name: 'Kandy',
    region: 'Central Province',
    category: 'culture',
    tagline: 'The Last Royal Capital of Sri Lanka',
    price: 179,
    duration: '2–3 days',
    rating: 4.7,
    reviewCount: 3540,
    image: 'https://images.unsplash.com/photo-1582972236019-ea4af5ffe587?w=800&q=85',
    highlights: ['Temple of Tooth', 'Peradeniya Garden', 'Cultural Shows'],
    badge: 'UNESCO Heritage',
  },
  {
    id: 'd6', slug: 'unawatuna',
    name: 'Unawatuna',
    region: 'Southern Province',
    category: 'beach',
    tagline: 'Crescent Bay of Crystal Blue Waters',
    price: 219,
    duration: '3–5 days',
    rating: 4.7,
    reviewCount: 2980,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=85',
    highlights: ['Snorkelling', 'Beach Restaurants', 'Sunset Views'],
    badge: 'Hidden Gem',
  },
];

// ── Stats ──────────────────────────────────────────────────
export const COMPANY_STATS = [
  { value: '12,400+', label: 'Happy Travellers', icon: '😊' },
  { value: '200+',    label: 'Destinations',      icon: '📍' },
  { value: '4.9',     label: 'Average Rating',    icon: '⭐' },
  { value: '6 Years', label: 'In Business',       icon: '🏆' },
];

// ── Reviews ────────────────────────────────────────────────
export const FEATURED_REVIEWS = [
  {
    id: 'r1', name: 'Sarah Mitchell',
    country: 'United Kingdom', flag: '🇬🇧',
    stars: 5, trip: 'Beach & Culture · 10 days',
    avatar: 'SM',
    text: 'The AI planner created a perfect itinerary mixing beaches, ancient temples and wildlife. From Sigiriya at sunrise to whale watching in Mirissa — every detail was flawless. Sri Lanka far exceeded every expectation.',
  },
  {
    id: 'r2', name: 'Klaus Hartmann',
    country: 'Germany', flag: '🇩🇪',
    stars: 5, trip: 'Wildlife Safari · 7 days',
    avatar: 'KH',
    text: 'Yala National Park delivered a leopard sighting on day one. Ceylon Tours organised everything to the finest detail. The seamless booking experience and knowledgeable guides made this the best holiday of my life.',
  },
  {
    id: 'r3', name: 'Yuki Tanaka',
    country: 'Japan', flag: '🇯🇵',
    stars: 5, trip: 'Mountain Adventure · 8 days',
    avatar: 'YT',
    text: "Ella's Nine Arch Bridge in the mist, the Kandy cultural shows, the train journey through tea country — the AI planner understood exactly what I wanted. Truly personalised and utterly beautiful.",
  },
];

// ── SL Symbols (used decoratively) ────────────────────────
export const SL_SYMBOLS = {
  LOTUS:    '🪷',
  ELEPHANT: '🐘',
  LION:     '🦁',
  WHALE:    '🐋',
  TEA:      '🍵',
  PALM:     '🌴',
  TEMPLE:   '⛩️',
  SUNRISE:  '🌅',
  WAVE:     '🌊',
  LEOPARD:  '🐆',
};