// ============================================================
// CEYLON TOURS — Packages Page
// Route: /packages
// Service: package-service (via API Gateway)
// ============================================================

import { useState, useMemo } from 'react';
import { PageHeader, Badge, Button, StarRating, SectionLabel, EmptyState } from '../components/ui';
import { useIntersection } from '../hooks/useIntersection';

const PACKAGES = [
  {
    id:'p1', name:'Classic Sri Lanka',        tier:'budget',
    days:7,  price:799,  originalPrice:999,
    rating:4.8, reviewCount:1240, badge:'Best Seller',
    image:'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800&q=80',
    tagline:'The essential Sri Lanka experience',
    includes:['Sigiriya','Kandy','Ella','Mirissa'],
    features:['3-star hotels','Airport transfers','English guide','Breakfast daily'],
    highlight:'🏆',
  },
  {
    id:'p2', name:'Beach & Wildlife',          tier:'standard',
    days:10, price:1499, originalPrice:1799,
    rating:4.9, reviewCount:876, badge:'Most Popular',
    image:'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=80',
    tagline:'Safari, sun and turquoise shores',
    includes:['Yala Safari','Mirissa','Trincomalee','Arugam Bay'],
    features:['4-star hotels','Private vehicle','Expert naturalist','All meals'],
    highlight:'⭐',
  },
  {
    id:'p3', name:'Cultural Heritage Tour',    tier:'standard',
    days:8,  price:1199, originalPrice:null,
    rating:4.7, reviewCount:654, badge:'UNESCO Trail',
    image:'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&q=80',
    tagline:"Walk through 2,000 years of history",
    includes:['Sigiriya','Anuradhapura','Polonnaruwa','Kandy','Galle Fort'],
    features:['4-star heritage hotels','Cultural guide','Site passes included','Half-board'],
    highlight:'🏛️',
  },
  {
    id:'p4', name:'Luxury Escape',             tier:'luxury',
    days:12, price:3499, originalPrice:3999,
    rating:5.0, reviewCount:234, badge:'Premium',
    image:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    tagline:'Sri Lanka at its absolute finest',
    includes:['Private Sigiriya tour','Leopard safari','Whale watching','Spa retreat'],
    features:['5-star & boutique resorts','Private chauffeur','Personal butler','All inclusive'],
    highlight:'👑',
  },
  {
    id:'p5', name:'Adventure Seeker',          tier:'standard',
    days:9,  price:1299, originalPrice:1499,
    rating:4.8, reviewCount:789, badge:'Adrenaline',
    image:'https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=800&q=80',
    tagline:'Surf, hike, dive and soar',
    includes:["Ella hiking","Arugam Bay surfing","Trincomalee diving","White water rafting"],
    features:['Eco lodges & guesthouses','Adventure gear','Expert instructors','B&B'],
    highlight:'🧗',
  },
  {
    id:'p6', name:'Honeymoon Paradise',        tier:'luxury',
    days:10, price:2899, originalPrice:3299,
    rating:4.9, reviewCount:412, badge:'Romantic',
    image:'https://images.unsplash.com/photo-1558981852-426c173aef15?w=800&q=80',
    tagline:'Romance woven into every moment',
    includes:['Private beach','Infinity pool villa','Candlelit dinners','Couples spa'],
    features:['Boutique & luxury villas','Private transport','Romantic surprises','All meals'],
    highlight:'💑',
  },
];

const TIERS = [
  { id:'all',      label:'All Packages'  },
  { id:'budget',   label:'Budget'        },
  { id:'standard', label:'Standard'      },
  { id:'luxury',   label:'Luxury'        },
];

const TIER_COLORS = {
  budget:   { text:'#15803D', bg:'#F0FDF4', border:'#BBF7D0' },
  standard: { text:'var(--color-ocean-700)', bg:'var(--color-ocean-50)', border:'var(--color-ocean-200)' },
  luxury:   { text:'#92400E', bg:'#FFFBEB', border:'#FDE68A' },
};

/* ── Package Card ── */
function PackageCard({ pkg, featured, index }) {
  const [hov, setHov] = useState(false);
  const { ref, isVisible } = useIntersection();
  const tierC = TIER_COLORS[pkg.tier] || TIER_COLORS.standard;

  return (
    <div ref={ref} style={{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(32px)',
      transition: `all 0.65s cubic-bezier(0.16,1,0.3,1) ${(index % 3) * 80}ms`,
    }}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background: '#fff', borderRadius: 22,
          border: featured ? '2px solid var(--color-ocean-400)' : '1px solid var(--color-border)',
          overflow: 'hidden', position: 'relative',
          boxShadow: hov ? 'var(--shadow-xl)' : featured ? 'var(--shadow-blue)' : 'var(--shadow-sm)',
          transform: hov ? 'translateY(-6px)' : 'translateY(0)',
          transition: 'all 0.35s var(--ease-out)',
        }}
      >
        {featured && (
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, zIndex: 2,
            background: 'linear-gradient(90deg, var(--color-ocean-600), var(--color-teal-500))',
            textAlign: 'center', padding: '7px',
            fontSize: 12, fontWeight: 700, color: '#fff', letterSpacing: '0.08em',
          }}>⭐ MOST POPULAR CHOICE</div>
        )}

        {/* Image */}
        <div style={{ position: 'relative', height: 200, overflow: 'hidden', marginTop: featured ? 34 : 0 }}>
          <img src={pkg.image} alt={pkg.name} style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transform: hov ? 'scale(1.07)' : 'scale(1)',
            transition: 'transform 0.6s var(--ease-out)',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(15,23,42,0.7) 0%, transparent 50%)',
          }} />
          <div style={{
            position: 'absolute', top: 14, left: 14, display: 'flex', gap: 6, alignItems: 'center',
          }}>
            <span style={{
              fontSize: 28, width: 46, height: 46, borderRadius: 12,
              background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{pkg.highlight}</span>
          </div>
          <div style={{ position: 'absolute', top: 14, right: 14 }}>
            <span style={{
              padding: '4px 12px', borderRadius: 'var(--radius-full)',
              background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '0.05em',
            }}>{pkg.badge}</span>
          </div>
          {/* Days badge */}
          <div style={{
            position: 'absolute', bottom: 14, left: 14,
            padding: '5px 14px', borderRadius: 'var(--radius-full)',
            background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
            color: '#fff', fontSize: 12, fontWeight: 600,
          }}>📅 {pkg.days} Days</div>
        </div>

        {/* Body */}
        <div style={{ padding: '22px 24px' }}>
          {/* Tier badge */}
          <span style={{
            display: 'inline-block', padding: '3px 12px',
            borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            background: tierC.bg, color: tierC.text, border: `1px solid ${tierC.border}`,
            marginBottom: 10,
          }}>{pkg.tier}</span>

          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 22, fontWeight: 700,
            color: 'var(--color-slate-800)', marginBottom: 5,
          }}>{pkg.name}</h3>
          <p style={{ fontSize: 13, color: 'var(--color-slate-500)', fontStyle: 'italic', marginBottom: 16 }}>
            {pkg.tagline}
          </p>

          {/* Destinations */}
          <div style={{ marginBottom: 16 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-slate-400)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Destinations</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {pkg.includes.map(d => (
                <span key={d} style={{
                  padding: '3px 10px', borderRadius: 'var(--radius-full)',
                  background: 'var(--color-slate-100)', border: '1px solid var(--color-border)',
                  fontSize: 12, color: 'var(--color-slate-600)', fontWeight: 500,
                }}>📍 {d}</span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-slate-400)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Includes</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 8px' }}>
              {pkg.features.map(f => (
                <span key={f} style={{
                  fontSize: 12, color: 'var(--color-slate-600)',
                  display: 'flex', alignItems: 'center', gap: 5,
                }}>
                  <span style={{ color: '#15803D', fontSize: 11, fontWeight: 700 }}>✓</span> {f}
                </span>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            borderTop: '1px solid var(--color-border)', paddingTop: 18, gap: 12, flexWrap: 'wrap',
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <StarRating value={Math.round(pkg.rating)} size={12} />
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-slate-700)' }}>{pkg.rating}</span>
                <span style={{ fontSize: 12, color: 'var(--color-slate-400)' }}>({pkg.reviewCount})</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                {pkg.originalPrice && (
                  <span style={{ fontSize: 13, color: 'var(--color-slate-400)', textDecoration: 'line-through' }}>
                    ${pkg.originalPrice}
                  </span>
                )}
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 26, fontWeight: 700, color: 'var(--color-ocean-700)',
                }}>${pkg.price}</span>
                <span style={{ fontSize: 12, color: 'var(--color-slate-400)' }}>/ person</span>
              </div>
            </div>
            <Button href={`/booking/${pkg.id}`} variant={featured ? 'primary' : 'ghost'}>
              Book Now →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function PackagesPage() {
  const [tier, setTier]     = useState('all');
  const [maxDays, setMaxDays] = useState(14);

  const filtered = useMemo(() => {
    let list = tier === 'all' ? PACKAGES : PACKAGES.filter(p => p.tier === tier);
    list = list.filter(p => p.days <= maxDays);
    return list;
  }, [tier, maxDays]);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg-soft)', fontFamily: 'var(--font-body)' }}>

      <PageHeader
        breadcrumb={[{ label:'Home', href:'/' }, { label:'Packages' }]}
        title={<>Curated Travel<br /><em>Packages</em></>}
        sub="Hand-crafted itineraries for every budget and travel style — from budget adventures to luxury escapes."
        badge={<Badge color="teal">✨ AI Personalisation Available</Badge>}
      />

      {/* Filter bar */}
      <div style={{
        background: '#fff', borderBottom: '1px solid var(--color-border)',
        padding: '0 40px', position: 'sticky', top: 72, zIndex: 50,
      }}>
        <div style={{
          maxWidth: 1240, margin: '0 auto',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
          padding: '12px 0',
        }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {TIERS.map(t => (
              <button key={t.id} onClick={() => setTier(t.id)}
                style={{
                  padding: '7px 18px', borderRadius: 'var(--radius-full)',
                  border: tier === t.id ? '1.5px solid var(--color-ocean-600)' : '1.5px solid var(--color-border)',
                  background: tier === t.id ? 'var(--color-ocean-600)' : '#fff',
                  color: tier === t.id ? '#fff' : 'var(--color-slate-600)',
                  fontSize: 13, fontWeight: 500, cursor: 'pointer',
                  transition: 'all var(--duration-fast)',
                }}>
                {t.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 13, color: 'var(--color-slate-500)' }}>Max {maxDays} days</span>
            <input type="range" min={3} max={21} value={maxDays}
              onChange={e => setMaxDays(+e.target.value)}
              style={{ width: 120, accentColor: 'var(--color-ocean-600)' }} />
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '48px 40px' }}>
        <p style={{ fontSize: 14, color: 'var(--color-slate-500)', marginBottom: 32 }}>
          Showing <strong style={{ color: 'var(--color-slate-800)' }}>{filtered.length}</strong> package{filtered.length !== 1 ? 's' : ''}
        </p>

        {filtered.length === 0 ? (
          <EmptyState icon="📦" title="No packages found"
            sub="Try changing your filters."
            action={<Button onClick={() => { setTier('all'); setMaxDays(21); }}>Reset filters</Button>} />
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
            gap: 28,
          }}>
            {filtered.map((p, i) => (
              <PackageCard key={p.id} pkg={p} featured={p.badge === 'Most Popular'} index={i} />
            ))}
          </div>
        )}

        {/* Custom banner */}
        <div style={{
          marginTop: 56,
          background: 'linear-gradient(135deg, var(--color-ocean-800), #0D9488)',
          borderRadius: 24, padding: '44px 48px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 24,
        }}>
          <div>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>
              ✨ AI POWERED
            </p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 700, color: '#fff', marginBottom: 10 }}>
              None of these fit perfectly?
            </h3>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.65)', maxWidth: 480 }}>
              Let our AI build a completely custom package around your exact dates, budget and interests — in seconds.
            </p>
          </div>
          <Button href="/planner" variant="white" size="lg" icon="✨">
            Build Custom Package
          </Button>
        </div>
      </div>
    </div>
  );
}