// ============================================================
// CEYLON TOURS — Database Seed Script
// backend/scripts/seed.js
//
// Run with: node scripts/seed.js
// This populates your MongoDB with sample packages and an admin user.
// ============================================================

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

// Import models
const User    = require('../models/User');
const Package = require('../models/Package');
console.log('🔍 ENV PATH:', require('path').join(__dirname, '../.env'));
console.log('🔍 MONGODB_URI:', process.env.MONGODB_URI);

// ── Seed data ─────────────────────────────────────────────────
const PACKAGES = [
  {
    name:     'Classic Sri Lanka',
    slug:     'classic-sri-lanka',
    tier:     'budget',
    days:     7,
    price:    799,
    tagline:  'The essential Sri Lanka experience',
    image:    'https://images.unsplash.com/photo-1586186438651-5ef4617e1985?w=800&q=85',
    badge:    'Best Seller',
    highlight:'🏆',
    destinations: ['sigiriya', 'kandy', 'ella', 'mirissa'],
    features: ['3-star hotels', 'Airport transfers', 'English guide', 'Breakfast daily'],
    rating:       4.8,
    reviewCount:  1240,
    isActive:     true,
    isFeatured:   true,
  },
  {
    name:     'Beach & Wildlife',
    slug:     'beach-wildlife',
    tier:     'standard',
    days:     10,
    price:    1499,
    originalPrice: 1799,
    tagline:  'Safari, sun and turquoise shores',
    image:    'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=85',
    badge:    'Most Popular',
    highlight:'⭐',
    destinations: ['yala', 'mirissa', 'trincomalee', 'arugam-bay'],
    features: ['4-star hotels', 'Private vehicle', 'Expert naturalist', 'All meals'],
    rating:       4.9,
    reviewCount:  876,
    isActive:     true,
    isFeatured:   true,
  },
  {
    name:     'Cultural Heritage Tour',
    slug:     'cultural-heritage',
    tier:     'standard',
    days:     8,
    price:    1199,
    tagline:  "Walk through 2,000 years of history",
    image:    'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&q=85',
    badge:    'UNESCO Trail',
    highlight:'🏛️',
    destinations: ['sigiriya', 'kandy', 'galle', 'unawatuna'],
    features: ['4-star heritage hotels', 'Cultural guide', 'Site passes', 'Half-board'],
    rating:       4.7,
    reviewCount:  654,
    isActive:     true,
    isFeatured:   false,
  },
  {
    name:     'Luxury Escape',
    slug:     'luxury-escape',
    tier:     'luxury',
    days:     12,
    price:    3499,
    originalPrice: 3999,
    tagline:  'Sri Lanka at its absolute finest',
    image:    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=85',
    badge:    'Premium',
    highlight:'👑',
    destinations: ['sigiriya', 'yala', 'mirissa', 'galle'],
    features: ['5-star & boutique resorts', 'Private chauffeur', 'Personal butler', 'All inclusive'],
    rating:       5.0,
    reviewCount:  234,
    isActive:     true,
    isFeatured:   true,
  },
  {
    name:     'Adventure Seeker',
    slug:     'adventure-seeker',
    tier:     'standard',
    days:     9,
    price:    1299,
    originalPrice: 1499,
    tagline:  'Surf, hike, dive and soar',
    image:    'https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=800&q=85',
    badge:    'Adrenaline',
    highlight:'🧗',
    destinations: ['ella', 'arugam-bay', 'trincomalee', 'horton-plains'],
    features: ['Eco lodges', 'Adventure gear', 'Expert instructors', 'B&B'],
    rating:       4.8,
    reviewCount:  789,
    isActive:     true,
    isFeatured:   false,
  },
  {
    name:     'Honeymoon Paradise',
    slug:     'honeymoon-paradise',
    tier:     'luxury',
    days:     10,
    price:    2899,
    originalPrice: 3299,
    tagline:  'Romance woven into every moment',
    image:    'https://images.unsplash.com/photo-1558981852-426c173aef15?w=800&q=85',
    badge:    'Romantic',
    highlight:'💑',
    destinations: ['galle', 'unawatuna', 'mirissa', 'nuwara-eliya'],
    features: ['Boutique villas', 'Private transport', 'Romantic surprises', 'All meals'],
    rating:       4.9,
    reviewCount:  412,
    isActive:     true,
    isFeatured:   true,
  },
];

const ADMIN_USER = {
  name:     'Admin User',
  email:    'admin@ceylontours.lk',
  password: 'Admin@1234',
  role:     'admin',
  country:  'Sri Lanka',
};

// ── Run seed ──────────────────────────────────────────────────
const seed = async () => {
  try {
    console.log('🌱 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected\n');

    // Clear existing data
    console.log('🗑️  Clearing existing packages and admin users...');
    await Package.deleteMany({});
    await User.deleteOne({ email: ADMIN_USER.email });

    // Seed packages
    console.log('📦 Seeding packages...');
    const packages = await Package.insertMany(PACKAGES);
    console.log(`✅ ${packages.length} packages created`);

    // Seed admin user
    console.log('👤 Creating admin user...');
    const admin = await User.create(ADMIN_USER);
    console.log(`✅ Admin created: ${admin.email}`);

    console.log('\n🎉 Seed complete!');
    console.log('─────────────────────────────');
    console.log('Admin login:');
    console.log(`  Email:    ${ADMIN_USER.email}`);
    console.log(`  Password: ${ADMIN_USER.password}`);
    console.log('─────────────────────────────');
    console.log('\n⚠️  Change the admin password after first login!\n');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seed();