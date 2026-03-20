// ── Formatting ────────────────────────────────────────────────────────────────
export const formatCurrency = (amount, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)

export const formatDate = (date, opts = {}) =>
  new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', ...opts }).format(new Date(date))

// ── Strings ───────────────────────────────────────────────────────────────────
export const slugify = str =>
  str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-')

export const truncate = (str, maxLen = 120) =>
  str.length > maxLen ? `${str.slice(0, maxLen)}…` : str

// ── Classnames (like clsx but tiny) ──────────────────────────────────────────
export const cx = (...classes) => classes.filter(Boolean).join(' ')

// ── Async ─────────────────────────────────────────────────────────────────────
export const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

// ── Constants ─────────────────────────────────────────────────────────────────
export const INTEREST_TAGS = [
  'Beach', 'Adventure', 'Wildlife', 'Culture', 'Food', 'Hiking',
]

export const HOTEL_TIERS = [
  { value: 'budget',  label: 'Budget ($30–$60/night)' },
  { value: 'mid',     label: 'Mid-range ($60–$150/night)' },
  { value: 'luxury',  label: 'Luxury ($150+/night)' },
]

export const DESTINATION_CATEGORIES = [
  { id: 'beach',     label: 'Beach Paradise',    icon: '🌊' },
  { id: 'adventure', label: 'Adventure Travel',  icon: '🧗' },
  { id: 'wildlife',  label: 'Wildlife Safari',   icon: '🐘' },
  { id: 'culture',   label: 'Cultural Heritage', icon: '🏛️' },
]
