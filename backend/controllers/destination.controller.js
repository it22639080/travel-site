// ============================================================
// CEYLON TOURS — Destination Controller
// backend/controllers/destination.controller.js
// Uses static data from frontend — swap with DB queries later
// ============================================================

// ── Static destination data (from your frontend data file) ──
// In production you'd import a Destination mongoose model instead.
// For now we serve the same data your frontend already has.
const DESTINATIONS = [
  { id:'d1', slug:'sigiriya',       name:'Sigiriya',            region:'Central Province',  category:'culture',   price:299, duration:'1–2 days', rating:4.9, reviews:2847, badge:'UNESCO Heritage', bestTime:'Dec – Apr', weather:'Warm & dry',   image:'https://images.unsplash.com/photo-1586186438651-5ef4617e1985?w=800&q=85', gallery:['https://images.unsplash.com/photo-1586186438651-5ef4617e1985?w=1200&q=90','https://images.unsplash.com/photo-1583392254049-e54e77f69af0?w=1200&q=90','https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=90'], highlights:['Rock Fortress','Ancient Frescoes','Water Gardens','Sunrise Views'], tagline:'The Eighth Wonder of the World', description:'Rising 200 metres from the jungle, Sigiriya is Sri Lanka\'s most iconic landmark. Built by King Kashyapa in the 5th century, this extraordinary rock fortress rewards climbers with breathtaking 360-degree views.' },
  { id:'d2', slug:'mirissa',        name:'Mirissa',             region:'Southern Province', category:'beach',     price:199, duration:'3–5 days', rating:4.8, reviews:3210, badge:'Most Popular',    bestTime:'Nov – Apr', weather:'Sunny & warm', image:'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800&q=85', gallery:['https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1200&q=90','https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=90'], highlights:['Blue Whale Watching','Surfing','Coconut Tree Hill','Snorkelling'], tagline:'Where Whales Meet Turquoise Shores', description:'Mirissa is Sri Lanka\'s most celebrated beach — a perfect crescent bay of golden sand. Between November and April, blue whale watching tours depart before dawn with remarkable success rates.' },
  { id:'d3', slug:'yala',           name:'Yala National Park',  region:'Southern Province', category:'wildlife',  price:349, duration:'2–3 days', rating:4.9, reviews:1984, badge:'Leopard Capital',  bestTime:'Feb – Jul', weather:'Hot & humid',  image:'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=85', gallery:['https://images.unsplash.com/photo-1549366021-9f761d450615?w=1200&q=90','https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=1200&q=90'], highlights:['Leopard Safaris','Wild Elephants','Sloth Bears','Crocodiles'], tagline:"Sri Lanka's Premier Wildlife Sanctuary", description:'Yala boasts the world\'s highest density of wild leopards. A typical safari day includes herds of elephants, sloth bears and 215 species of birds across 979 square kilometres of diverse ecosystems.' },
  { id:'d4', slug:'ella',           name:'Ella',                region:'Uva Province',      category:'adventure', price:249, duration:'3–4 days', rating:4.8, reviews:4120, badge:'Trending',         bestTime:'Jan – Mar', weather:'Cool & misty', image:'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=800&q=85', gallery:['https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=1200&q=90','https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=1200&q=90'], highlights:['Nine Arch Bridge','Little Adam\'s Peak','Tea Factory','Ravana Falls'], tagline:'Mist, Mountains & Tea Country', description:'At 1,000 metres above sea level, Ella is surrounded by emerald tea plantations and dramatic mountain ridges. The Nine Arch Bridge — an elegant colonial viaduct — is Sri Lanka\'s most photographed sight.' },
  { id:'d5', slug:'kandy',          name:'Kandy',               region:'Central Province',  category:'culture',   price:179, duration:'2–3 days', rating:4.7, reviews:3540, badge:'UNESCO Heritage',  bestTime:'Jan – Apr', weather:'Warm & pleasant', image:'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&q=85', gallery:['https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=1200&q=90'], highlights:['Temple of the Tooth','Peradeniya Gardens','Kandyan Dance','Kandy Lake'], tagline:'Last Royal Capital of Sri Lanka', description:'Sri Lanka\'s cultural heartland set in forested mountains around a serene lake. The Sacred Temple of the Tooth Relic is a UNESCO World Heritage Site and centre of Buddhist worship.' },
  { id:'d6', slug:'galle',          name:'Galle Fort',          region:'Southern Province', category:'culture',   price:159, duration:'1–2 days', rating:4.8, reviews:3870, badge:'UNESCO Heritage',  bestTime:'Nov – Apr', weather:'Sunny & breezy', image:'https://images.unsplash.com/photo-1597655601841-214a4cfe8b2c?w=800&q=85', gallery:['https://images.unsplash.com/photo-1597655601841-214a4cfe8b2c?w=1200&q=90'], highlights:['Fort Ramparts Walk','Dutch Reformed Church','Boutique Shopping','Lighthouse'], tagline:'400 Years of Dutch Colonial History', description:'One of South Asia\'s best-preserved colonial fortresses. The cobbled streets are lined with whitewashed colonial buildings now converted into boutique hotels, galleries and restaurants.' },
  { id:'d7', slug:'trincomalee',    name:'Trincomalee',         region:'Eastern Province',  category:'beach',     price:239, duration:'4–6 days', rating:4.6, reviews:1560, badge:'Best for Diving',  bestTime:'Apr – Sep', weather:'Warm & clear', image:'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=800&q=85', gallery:['https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=1200&q=90'], highlights:['Pigeon Island Diving','Whale Watching','Fort Frederick','Marble Beach'], tagline:'Crystal-Clear Diving Paradise', description:'Trincomalee\'s Pigeon Island National Park offers some of the finest snorkelling in the Indian Ocean with blacktip reef sharks, sea turtles and remarkable coral diversity.' },
  { id:'d8', slug:'nuwara-eliya',   name:'Nuwara Eliya',        region:'Central Province',  category:'wellness',  price:199, duration:'2–3 days', rating:4.6, reviews:2670, badge:'Hidden Gem',       bestTime:'Dec – Mar', weather:'Cool & fresh', image:'https://images.unsplash.com/photo-1558981852-426c173aef15?w=800&q=85', gallery:['https://images.unsplash.com/photo-1558981852-426c173aef15?w=1200&q=90'], highlights:['Pedro Tea Estate','Gregory Lake','Strawberry Farms','Train Journey'], tagline:'Little England in the Sri Lankan Highlands', description:'At 1,868 metres, Nuwara Eliya feels like England transplanted to the tropics. Surrounded by sea-green tea estates producing some of the world\'s finest Ceylon tea.' },
  { id:'d9', slug:'arugam-bay',     name:'Arugam Bay',          region:'Eastern Province',  category:'adventure', price:209, duration:'4–7 days', rating:4.7, reviews:2340, badge:'Surf Capital',      bestTime:'Apr – Oct', weather:'Sunny & windy', image:'https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=800&q=85', gallery:['https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=1200&q=90'], highlights:['World-class Surfing','Lagoon Tours','Leopard Safaris','Yoga Retreats'], tagline:"Asia's Premier Surf Destination", description:'Arugam Bay\'s main break produces long, perfect right-hand waves between April and October. Beyond surfing, the lagoon hosts extraordinary bird life and nearby Kumana safari is exceptional.' },
  { id:'d10',slug:'horton-plains',  name:'Horton Plains',       region:'Central Province',  category:'adventure', price:189, duration:'1 day',    rating:4.8, reviews:2110, badge:'Scenic Trek',      bestTime:'Jan – Mar', weather:'Cold & misty',  image:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=85', gallery:['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=90'], highlights:["World's End Cliff","Baker's Falls",'Cloud Forest','Sambar Deer'], tagline:'Walk to the Edge of the World', description:'A vast, windswept plateau at 2,100 metres where the path leads to World\'s End — an 880-metre cliff with views stretching to the south coast on clear mornings.' },
  { id:'d11',slug:'unawatuna',      name:'Unawatuna',           region:'Southern Province', category:'beach',     price:219, duration:'3–5 days', rating:4.7, reviews:2980, badge:'Family Favourite',  bestTime:'Nov – Apr', weather:'Hot & sunny',  image:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=85', gallery:['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=90'], highlights:['Snorkelling Reef','Beach Restaurants','Jungle Beach','Sunset Views'], tagline:'Crescent Bay of Crystal Blue Waters', description:'A near-perfect horseshoe bay where the ocean is calm and the coral reef just offshore makes for excellent snorkelling. One of the most family-friendly beaches in Asia.' },
  { id:'d12',slug:'wilpattu',       name:'Wilpattu National Park',region:'North Western Province',category:'wildlife', price:289, duration:'2–3 days', rating:4.7, reviews:980, badge:'Off the Beaten Path',bestTime:'Feb – Oct', weather:'Hot & dry', image:'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=85', gallery:['https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=1200&q=90'], highlights:['Leopard Sightings','Natural Lakes','Sloth Bears','Rare Birds'], tagline:"Sri Lanka's Largest Wildlife Sanctuary", description:'Wilpattu\'s network of natural lakes called \'villus\' attract wildlife in remarkable concentrations. Less visited than Yala, safaris here feel genuinely wild and untouched.' },
];

// ── GET /api/destinations ─────────────────────────────────────
exports.getAll = (req, res) => {
  try {
    let data = [...DESTINATIONS];

    if (req.query.category && req.query.category !== 'all') {
      data = data.filter(d => d.category === req.query.category);
    }

    if (req.query.search) {
      const q = req.query.search.toLowerCase();
      data = data.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q)
      );
    }

    if (req.query.sort === 'price_asc')  data.sort((a, b) => a.price - b.price);
    if (req.query.sort === 'price_desc') data.sort((a, b) => b.price - a.price);
    if (req.query.sort === 'rating')     data.sort((a, b) => b.rating - a.rating);

    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /api/destinations/featured ──────────────────────────
exports.getFeatured = (req, res) => {
  const featured = [...DESTINATIONS]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);
  res.json({ success: true, data: featured });
};

// ── GET /api/destinations/:slug ──────────────────────────────
exports.getOne = (req, res) => {
  const dest = DESTINATIONS.find(d => d.slug === req.params.slug);
  if (!dest) {
    return res.status(404).json({ success: false, message: 'Destination not found' });
  }
  res.json({ success: true, data: dest });
};