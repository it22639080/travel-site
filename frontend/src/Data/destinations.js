// ============================================================
// CEYLON TOURS — Destinations Data
// src/data/destinations.js
// Single source of truth — all destination data lives here.
// Components import from this file, never hardcode data.
// ============================================================

export const DESTINATIONS = [
  {
    id: 'd1',
    slug: 'sigiriya',
    name: 'Sigiriya',
    region: 'Central Province',
    category: 'culture',
    tagline: 'The Eighth Wonder of the World',
    price: 299,
    duration: '1–2 days',
    rating: 4.9,
    reviews: 2847,
    badge: 'UNESCO Heritage',
    bestTime: 'Dec – Apr',
    weather: 'Warm & dry',
    image: 'https://images.unsplash.com/photo-1586186438651-5ef4617e1985?w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1586186438651-5ef4617e1985?w=1200&q=90',
      'https://images.unsplash.com/photo-1583392254049-e54e77f69af0?w=1200&q=90',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=90',
      'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=1200&q=90',
    ],
    highlights: ['Rock Fortress Summit', 'Ancient Frescoes', 'Mirror Wall', 'Water Gardens', 'Sunrise Views'],
    description: `Rising 200 metres from the surrounding jungle, Sigiriya is Sri Lanka's most iconic landmark and arguably the country's greatest single experience. Built by King Kashyapa in the 5th century, this extraordinary rock fortress was once home to a royal palace perched on its summit.

The climb to the top takes you past ancient frescoes of celestial maidens, a famous mirror wall where courtiers once wrote poetry, and the iconic lion paws gateway carved from the rock itself. The summit rewards you with breathtaking 360-degree views across the jungle plains.

At the base, beautifully landscaped water gardens — one of the world's oldest landscaped gardens — demonstrate the remarkable engineering skill of the ancient Sinhalese civilisation.`,
    includes: ['Guided climb', 'Entrance fees', 'Hotel pickup', 'Packed breakfast'],
    nearby: ['Dambulla Cave Temple', 'Polonnaruwa', 'Minneriya Safari'],
    lat: 7.9570, lng: 80.7603,
  },
  {
    id: 'd2',
    slug: 'mirissa',
    name: 'Mirissa',
    region: 'Southern Province',
    category: 'beach',
    tagline: 'Where Whales Meet Turquoise Shores',
    price: 199,
    duration: '3–5 days',
    rating: 4.8,
    reviews: 3210,
    badge: 'Most Popular',
    bestTime: 'Nov – Apr',
    weather: 'Sunny & warm',
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1200&q=90',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=90',
      'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=1200&q=90',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=90',
    ],
    highlights: ['Blue Whale Watching', 'Surfing', 'Coconut Tree Hill', 'Night Life', 'Snorkelling'],
    description: `Mirissa is Sri Lanka's most celebrated beach destination — a perfect crescent bay of golden sand backed by swaying palms. But what truly sets it apart is being one of the best places on Earth to spot blue whales, the largest creatures ever to have lived.

Between November and April, blue whale watching boats depart before dawn and the success rate of sightings is remarkably high. Spinner dolphins, sperm whales and whale sharks are also frequently spotted on the same trip.

Back on shore, the atmosphere is relaxed and vibrant. Colourful beach bars line the sand, surf lessons are available every morning, and the sunsets from Coconut Tree Hill are among the most photographed in the country. The fresh seafood — grilled right on the beach — is simply unforgettable.`,
    includes: ['Whale watching boat', 'Hotel on beach', 'Airport transfer', 'Surfing lesson'],
    nearby: ['Galle Fort', 'Unawatuna Beach', 'Weligama Surf'],
    lat: 5.9481, lng: 80.4696,
  },
  {
    id: 'd3',
    slug: 'yala',
    name: 'Yala National Park',
    region: 'Southern Province',
    category: 'wildlife',
    tagline: "Sri Lanka's Premier Wildlife Sanctuary",
    price: 349,
    duration: '2–3 days',
    rating: 4.9,
    reviews: 1984,
    badge: 'Leopard Capital',
    bestTime: 'Feb – Jul',
    weather: 'Hot & humid',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1549366021-9f761d450615?w=1200&q=90',
      'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=1200&q=90',
      'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200&q=90',
      'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=1200&q=90',
    ],
    highlights: ['Leopard Safaris', 'Wild Elephants', 'Sloth Bears', 'Crocodiles', 'Peacocks'],
    description: `Yala National Park is one of the most visited and celebrated national parks in Asia, covering 979 square kilometres of diverse ecosystems — from dense jungle and rocky outcrops to open grasslands and coastal lagoons.

Most famously, Yala boasts the world's highest density of wild leopards. Spotting these magnificent creatures lounging on boulders or prowling through the undergrowth is one of the most thrilling wildlife experiences on the planet. Sightings are remarkably frequent, especially in the morning and evening hours.

Beyond leopards, a typical safari day might include herds of elephants at the watering hole, sloth bears digging for termites, mugger crocodiles basking on riverbanks, and an astonishing 215 species of birds. Accommodation ranges from comfortable eco-lodges just outside the park gates to exclusive tented camps within the buffer zone.`,
    includes: ['Two full-day safaris', 'Expert naturalist guide', 'Eco-lodge stay', 'All meals'],
    nearby: ['Bundala Bird Sanctuary', 'Kataragama Temple', 'Tissamaharama'],
    lat: 6.3728, lng: 81.5216,
  },
  {
    id: 'd4',
    slug: 'ella',
    name: 'Ella',
    region: 'Uva Province',
    category: 'adventure',
    tagline: 'Mist, Mountains & Tea Country',
    price: 249,
    duration: '3–4 days',
    rating: 4.8,
    reviews: 4120,
    badge: 'Trending',
    bestTime: 'Jan – Mar',
    weather: 'Cool & misty',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=1200&q=90',
      'https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=1200&q=90',
      'https://images.unsplash.com/photo-1558981852-426c173aef15?w=1200&q=90',
      'https://images.unsplash.com/photo-1582972236019-ea4af5ffe587?w=1200&q=90',
    ],
    highlights: ['Nine Arch Bridge', "Little Adam's Peak", 'Tea Factory Tours', 'Ella Rock Hike', 'Ravana Falls'],
    description: `Tucked into the misty highlands at 1,000 metres above sea level, Ella is a small town with an outsized reputation. Surrounded by emerald tea plantations, dramatic mountain ridges and cascading waterfalls, it has become the favourite destination of travellers seeking Sri Lanka's cooler, greener side.

The Nine Arch Bridge is Ella's defining image — an elegant colonial-era viaduct built without steel, spanning a deep jungle valley. Watching the blue train chug across it through the morning mist is a moment that stays with you for life. The iconic photo is taken from a narrow jungle path just minutes from the town centre.

Hiking is the main activity. Little Adam's Peak offers an easy two-hour walk with panoramic views, while the more challenging Ella Rock rewards serious hikers with a summit that feels like the top of the world. Tea factory tours offer fascinating insight into how the world's favourite drink is made, and tastings are always included.`,
    includes: ["Train tickets Kandy–Ella", 'Boutique guesthouse', 'Guided hike', 'Tea factory visit'],
    nearby: ['Nuwara Eliya', "Horton Plains", 'Bandarawela'],
    lat: 6.8667, lng: 81.0466,
  },
  {
    id: 'd5',
    slug: 'kandy',
    name: 'Kandy',
    region: 'Central Province',
    category: 'culture',
    tagline: 'Last Royal Capital of Sri Lanka',
    price: 179,
    duration: '2–3 days',
    rating: 4.7,
    reviews: 3540,
    badge: 'UNESCO Heritage',
    bestTime: 'Jan – Apr',
    weather: 'Warm & pleasant',
    image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=1200&q=90',
      'https://images.unsplash.com/photo-1583392254049-e54e77f69af0?w=1200&q=90',
      'https://images.unsplash.com/photo-1597655601841-214a4cfe8b2c?w=1200&q=90',
      'https://images.unsplash.com/photo-1586186438651-5ef4617e1985?w=1200&q=90',
    ],
    highlights: ['Temple of the Tooth', 'Peradeniya Gardens', 'Kandyan Dance Show', 'Kandy Lake', 'Gem Museum'],
    description: `Kandy is Sri Lanka's cultural heartland — the last royal capital of the ancient Sinhalese kings, set in a bowl of forested mountains around a serene lake. It feels like a different world from the coastal resorts: cooler, more traditional and deeply spiritual.

The city's centrepiece is the Sacred Temple of the Tooth Relic (Sri Dalada Maligawa), a UNESCO World Heritage Site that houses what is believed to be a tooth of the Buddha. Twice daily puja ceremonies fill the air with the sound of drums and the scent of incense. The nightly Kandyan cultural dance performance, featuring elaborately costumed dancers and fire twirlers, is one of Sri Lanka's most memorable evenings.

The Royal Botanic Gardens at Peradeniya, just three kilometres away, are among the finest in Asia — 147 acres of orchids, spice trees, a famous avenue of Royal Palms, and the remarkable Double Coconut tree that produces the world's largest seed.`,
    includes: ['Temple entrance', 'Cultural show tickets', 'Botanical gardens', '4-star hotel'],
    nearby: ['Pinnawala Elephant Orphanage', 'Sigiriya (day trip)', 'Ella train journey'],
    lat: 7.2906, lng: 80.6337,
  },
  {
    id: 'd6',
    slug: 'galle',
    name: 'Galle Fort',
    region: 'Southern Province',
    category: 'culture',
    tagline: '400 Years of Dutch Colonial History',
    price: 159,
    duration: '1–2 days',
    rating: 4.8,
    reviews: 3870,
    badge: 'UNESCO Heritage',
    bestTime: 'Nov – Apr',
    weather: 'Sunny & breezy',
    image: 'https://images.unsplash.com/photo-1597655601841-214a4cfe8b2c?w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1597655601841-214a4cfe8b2c?w=1200&q=90',
      'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1200&q=90',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=90',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=90',
    ],
    highlights: ['Fort Ramparts Walk', 'Dutch Reformed Church', 'Boutique Shopping', 'Lighthouse', 'Sunset Views'],
    description: `Galle Fort is one of South Asia's best-preserved colonial-era fortresses — a living, breathing historic town contained within massive Dutch-built ramparts where the Indian Ocean crashes dramatically below.

Founded by the Portuguese in 1588 and later developed by the Dutch in 1663, the fort's cobbled streets are lined with whitewashed colonial buildings, many of which have been lovingly converted into boutique hotels, art galleries, jewellery shops and some of Sri Lanka's finest restaurants. Walking the ramparts at sunset, watching the ocean change colour as the light fades, is one of those travel experiences that cannot be photographed adequately.

Within the fort's walls you'll find 400 years of layered history: a Dutch Reformed Church from 1755 still holding services, a working lighthouse that has guided ships for centuries, a National Maritime Museum, and street after street of exquisitely restored colonial architecture that makes Galle feel completely unlike anywhere else in Sri Lanka.`,
    includes: ['Fort walking tour', 'Boutique hotel inside fort', 'Cooking class', 'Sunset boat trip'],
    nearby: ['Unawatuna Beach', 'Mirissa (45 min)', 'Hikkaduwa Reef'],
    lat: 6.0322, lng: 80.2170,
  },
  {
    id: 'd7',
    slug: 'trincomalee',
    name: 'Trincomalee',
    region: 'Eastern Province',
    category: 'beach',
    tagline: 'Crystal-Clear Diving Paradise',
    price: 239,
    duration: '4–6 days',
    rating: 4.6,
    reviews: 1560,
    badge: 'Best for Diving',
    bestTime: 'Apr – Sep',
    weather: 'Warm & clear',
    image: 'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=1200&q=90',
      'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1200&q=90',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=90',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=90',
    ],
    highlights: ['Pigeon Island Diving', 'Whale Watching', 'Fort Frederick', 'Marble Beach', 'Hot Springs'],
    description: `Trincomalee on Sri Lanka's east coast is the country's best-kept beach secret. While the south coast gets all the attention, Trincomalee has some of the most pristine, uncrowded beaches in Asia — and some of the finest snorkelling and diving in the Indian Ocean.

Pigeon Island National Park, just a short boat ride from Nilaveli Beach, is one of Sri Lanka's two marine national parks. Its coral reefs are home to blacktip reef sharks, sea turtles, moray eels, and an extraordinary diversity of tropical fish. The visibility is often exceptional — 20 to 30 metres on a calm day.

Trincomalee's deep natural harbour — one of the finest in the world — has drawn traders, colonisers and navies for three thousand years. Fort Frederick, built in 1623, still overlooks the harbour and houses a famous Hindu temple dedicated to Lord Shiva. The whale watching season here runs from May to August, with blue whales appearing regularly.`,
    includes: ['Pigeon Island snorkel trip', 'Beachfront resort', 'Fort Frederick tour', 'Whale watching'],
    nearby: ['Nilaveli Beach', 'Marble Beach', 'Kanniya Hot Springs'],
    lat: 8.5874, lng: 81.2152,
  },
  {
    id: 'd8',
    slug: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    region: 'Central Province',
    category: 'wellness',
    tagline: 'Little England in the Sri Lankan Highlands',
    price: 199,
    duration: '2–3 days',
    rating: 4.6,
    reviews: 2670,
    badge: 'Hidden Gem',
    bestTime: 'Dec – Mar',
    weather: 'Cool & fresh',
    image: 'https://images.unsplash.com/photo-1558981852-426c173aef15?w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1558981852-426c173aef15?w=1200&q=90',
      'https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=1200&q=90',
      'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=1200&q=90',
      'https://images.unsplash.com/photo-1582972236019-ea4af5ffe587?w=1200&q=90',
    ],
    highlights: ['Pedro Tea Estate', 'Gregory Lake', 'Strawberry Farms', 'Hakgala Botanical Gardens', 'Train Journey'],
    description: `At 1,868 metres above sea level, Nuwara Eliya is the highest city in Sri Lanka and feels remarkably like a piece of England transplanted to tropical Asia. The British built it as a hill station retreat, and their legacy lives on in the tudor-style bungalows, English flower gardens, a horse racing track and a colonial-era golf club.

The surrounding landscape is dominated by sea-green tea estates that produce some of the world's finest Ceylon tea. Factory tours at Pedro and Mackwoods Tea Estates let you follow the journey from freshly picked leaf to finished product, with generous tastings throughout. The highland air is crisp and cool — temperatures often drop to single figures at night.

The train journey from Ella to Nuwara Eliya is regularly cited as one of the most beautiful rail routes in the world, passing through tunnels of cloud forest, across spectacular viaducts and through tunnel after tunnel hewn through the mountain rock.`,
    includes: ['Tea factory tour & tasting', 'Heritage hotel stay', 'Train journey', 'Botanical garden visit'],
    nearby: ["Horton Plains & World's End", 'Ella (1.5 hrs)', 'Knuckles Range'],
    lat: 6.9497, lng: 80.7891,
  },
  {
    id: 'd9',
    slug: 'arugam-bay',
    name: 'Arugam Bay',
    region: 'Eastern Province',
    category: 'adventure',
    tagline: "Asia's Premier Surf Destination",
    price: 209,
    duration: '4–7 days',
    rating: 4.7,
    reviews: 2340,
    badge: 'Surf Capital',
    bestTime: 'Apr – Oct',
    weather: 'Sunny & windy',
    image: 'https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=1200&q=90',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=90',
      'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=1200&q=90',
      'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1200&q=90',
    ],
    highlights: ['World-class surfing', 'Lagoon tours', 'Leopard safaris', 'Yoga retreats', 'Seafood beach bars'],
    description: `Arugam Bay is a crescent-shaped beach on Sri Lanka's wild east coast that has quietly become one of Asia's most beloved surf destinations. Its main break — known simply as The Point — consistently produces long, perfect right-hand breaks that attract surfers from around the world between April and October.

But Arugam Bay is more than just waves. The lagoon at the south end hosts extraordinary bird life, including painted storks and spoonbills. Leopard safaris at nearby Kumana National Park are among the most atmospheric in the country. Yoga retreats, beachside seafood restaurants, and a laid-back traveller vibe make it easy to stay far longer than planned.

The surrounding coastline hides several lesser-known breaks accessible only by tuk-tuk along red dirt roads through elephant country. And at Whiskey Point, ten minutes north, beginners get their own gentler wave while watching pro surfers carve up the main break in the distance.`,
    includes: ['Surf lessons', 'Lagoon boat tour', 'Beachfront guesthouse', 'Safari day trip'],
    nearby: ['Kumana National Park', 'Pottuvil Lagoon', 'Panama village'],
    lat: 6.8399, lng: 81.8358,
  },
  {
    id: 'd10',
    slug: 'horton-plains',
    name: "Horton Plains",
    region: 'Central Province',
    category: 'adventure',
    tagline: "Walk to the Edge of the World",
    price: 189,
    duration: '1 day',
    rating: 4.8,
    reviews: 2110,
    badge: 'Scenic Trek',
    bestTime: 'Jan – Mar',
    weather: 'Cold & misty',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=90',
      'https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=1200&q=90',
      'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=1200&q=90',
      'https://images.unsplash.com/photo-1582972236019-ea4af5ffe587?w=1200&q=90',
    ],
    highlights: ["World's End Cliff", "Baker's Falls", 'Cloud Forest', 'Sambar Deer', 'Leopard Sightings'],
    description: `Horton Plains National Park sits at 2,100 metres on Sri Lanka's central plateau — a vast, windswept grassland scattered with stunted cloud forest trees draped in moss and ferns. The air is thin and cold, the silence is absolute, and the scenery is completely unlike anywhere else on the island.

The 9-kilometre circular trail leads to World's End, a dramatic escarpment where the plateau simply drops away 880 metres in a near-vertical cliff to the southern lowlands far below. On clear mornings the view stretches all the way to the south coast — the Indian Ocean glittering on the horizon 50 kilometres away. The mist usually rolls in by mid-morning, so an early start is essential.

Along the way, Baker's Falls tumbles 20 metres through a grove of tree ferns into a perfectly circular pool, and Sambar deer graze fearlessly beside the path. The park is also known for elusive leopards, and there have been sightings along the trail in recent years.`,
    includes: ['Park entrance', 'Guided hike', 'Early morning transport', 'Packed breakfast'],
    nearby: ['Nuwara Eliya (1.5 hrs)', 'Ella (1 hr)', 'Adam\'s Peak'],
    lat: 6.8017, lng: 80.8027,
  },
  {
    id: 'd11',
    slug: 'unawatuna',
    name: 'Unawatuna',
    region: 'Southern Province',
    category: 'beach',
    tagline: 'Crescent Bay of Crystal Blue Waters',
    price: 219,
    duration: '3–5 days',
    rating: 4.7,
    reviews: 2980,
    badge: 'Family Favourite',
    bestTime: 'Nov – Apr',
    weather: 'Hot & sunny',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=90',
      'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1200&q=90',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=90',
      'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=1200&q=90',
    ],
    highlights: ['Snorkelling Reef', 'Beach Restaurants', 'Jungle Beach', 'Rumassala Hill', 'Sunset Views'],
    description: `Just three kilometres east of Galle Fort lies Unawatuna — a near-perfect horseshoe bay where the ocean is calm, the water is warm and the coral reef just offshore makes for excellent snorkelling. It's one of the most family-friendly beaches in Sri Lanka and consistently ranked among the best beaches in Asia.

The bay's natural protection from the open sea means the water is usually gentle, making it ideal for swimming even for non-surfers. Colourful parrotfish, turtles and reef sharks are regularly spotted by snorkellers just metres from shore.

The beach itself is lined with palm trees and a cheerful strip of restaurants and beach bars serving fresh grilled fish, rice and curry, and the inevitable coconut fresh from the tree. After dark the vibe shifts to laid-back beach parties, with bonfires and live music until the small hours.`,
    includes: ['Beachfront villa', 'Snorkel gear', 'Day trip to Galle', 'Seafood dinner'],
    nearby: ['Galle Fort', 'Jungle Beach', 'Japanese Peace Pagoda'],
    lat: 6.0105, lng: 80.2491,
  },
  {
    id: 'd12',
    slug: 'wilpattu',
    name: 'Wilpattu National Park',
    region: 'North Western Province',
    category: 'wildlife',
    tagline: "Sri Lanka's Largest Wildlife Sanctuary",
    price: 289,
    duration: '2–3 days',
    rating: 4.7,
    reviews: 980,
    badge: 'Off the Beaten Path',
    bestTime: 'Feb – Oct',
    weather: 'Hot & dry',
    image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=1200&q=90',
      'https://images.unsplash.com/photo-1549366021-9f761d450615?w=1200&q=90',
      'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=1200&q=90',
      'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200&q=90',
    ],
    highlights: ['Leopard Sightings', 'Natural Lakes (Villus)', 'Sloth Bears', 'Crocodiles', 'Rare Birds'],
    description: `Wilpattu is Sri Lanka's largest national park and, despite its size, one of its least visited — making a safari here feel like a genuinely wild, untouched experience that Yala can no longer offer in the same way.

The park's defining feature is its extraordinary network of natural lakes called 'villus' — seasonal pools and lakes formed in shallow depressions that attract wildlife in remarkable concentrations. Leopards are regularly spotted around the villus, and the park's dense, tangled forest provides cover that makes encounters feel particularly wild and real.

Unlike Yala's open scrubland, Wilpattu's thick jungle canopy creates a different kind of safari experience — more intimate, more mysterious, and often more rewarding for serious wildlife enthusiasts. Sloth bears are particularly commonly sighted here, and the bird life is extraordinary.`,
    includes: ['Two jeep safaris', 'Tented camp inside buffer zone', 'Naturalist guide', 'All meals'],
    nearby: ['Mannar Bird Sanctuary', 'Kalpitiya Dolphins', 'Anuradhapura ruins'],
    lat: 8.4007, lng: 80.0153,
  },
];

// ── Helper functions ──────────────────────────────────────

/** Get one destination by its URL slug */
export function getDestination(slug) {
  return DESTINATIONS.find(d => d.slug === slug) || null;
}

/** Filter destinations by category */
export function filterByCategory(category) {
  if (category === 'all') return DESTINATIONS;
  return DESTINATIONS.filter(d => d.category === category);
}

/** Get destinations for a specific region */
export function getByRegion(region) {
  return DESTINATIONS.filter(d => d.region === region);
}

/** Get all unique categories */
export const CATEGORIES = [
  { id: 'all',       label: 'All Destinations' },
  { id: 'beach',     label: '🏖️ Beach'          },
  { id: 'culture',   label: '🏛️ Culture'         },
  { id: 'wildlife',  label: '🐘 Wildlife'        },
  { id: 'adventure', label: '🧗 Adventure'       },
  { id: 'wellness',  label: '🧘 Wellness'        },
];

/** Badge colour for each category */
export const CATEGORY_COLORS = {
  beach:     '#0369A1',
  culture:   '#B45309',
  wildlife:  '#15803D',
  adventure: '#C2410C',
  wellness:  '#7C3AED',
};