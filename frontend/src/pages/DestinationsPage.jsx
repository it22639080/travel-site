// ============================================================
// CEYLON TOURS — Destinations List Page
// src/pages/DestinationsPage.jsx
// Route: #/destinations
// Features: search, category filter tabs, masonry grid, sort
// ============================================================

import { useState, useMemo } from 'react';
import { DESTINATIONS, CATEGORIES, CATEGORY_COLORS } from '../Data/destinations';
import DestinationCard from '../components/ui/DestinationCard';

const SORT_OPTIONS = [
  { value: 'popular',    label: 'Most Popular'   },
  { value: 'price_asc',  label: 'Price: Low–High' },
  { value: 'price_desc', label: 'Price: High–Low' },
  { value: 'rating',     label: 'Top Rated'      },
];

export default function DestinationsPage() {
  const [category,   setCategory]   = useState('all');
  const [sort,       setSort]       = useState('popular');
  const [search,     setSearch]     = useState('');
  const [searchInput,setSearchInput]= useState('');

  const visible = useMemo(() => {
    let list = category === 'all'
      ? [...DESTINATIONS]
      : DESTINATIONS.filter(d => d.category === category);

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q)
      );
    }

    if (sort === 'price_asc')  list.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating')     list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [category, sort, search]);

  const handleSearch = () => setSearch(searchInput);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#F8FAFC',
      fontFamily: 'Jost, sans-serif',
    }}>

      {/* ── Page Header ── */}
      <div style={{
        background: 'linear-gradient(135deg, #04101E 0%, #083D70 50%, #0D9488 100%)',
        padding: '100px 48px 64px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Mesh decoration */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage:
            'radial-gradient(ellipse 70% 60% at 20% 50%, rgba(56,189,248,0.18), transparent 60%),' +
            'radial-gradient(ellipse 50% 50% at 85% 30%, rgba(110,231,183,0.14), transparent 60%)',
        }} />
        {/* Grid texture */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),' +
            'linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />

        <div style={{ maxWidth: 1240, margin: '0 auto', position: 'relative' }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 20 }}>
            <a href="#/" style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', textDecoration: 'none' }}>Home</a>
            <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: 12 }}>›</span>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>Destinations</span>
          </div>

          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(36px,5vw,64px)',
            fontWeight: 600,
            color: '#fff',
            letterSpacing: '-0.02em',
            lineHeight: 1.08,
            marginBottom: 14,
          }}>
            Explore Sri Lanka
          </h1>
          <p style={{
            fontSize: 16,
            fontWeight: 300,
            color: 'rgba(255,255,255,0.58)',
            maxWidth: 500,
            lineHeight: 1.75,
            marginBottom: 36,
          }}>
            200+ handpicked destinations across the Pearl of the Indian Ocean —
            from ancient rock fortresses to pristine whale-watching bays.
          </p>

          {/* Search bar */}
          <div style={{ display: 'flex', gap: 10, maxWidth: 560, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, position: 'relative', minWidth: 220 }}>
              <span style={{
                position: 'absolute', left: 14, top: '50%',
                transform: 'translateY(-50%)', fontSize: 16,
                pointerEvents: 'none',
              }}>🔍</span>
              <input
                type="text"
                placeholder="Search destinations, regions..."
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
                style={{
                  width: '100%',
                  padding: '13px 16px 13px 44px',
                  borderRadius: 10,
                  border: '1.5px solid rgba(255,255,255,0.22)',
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                  color: '#fff',
                  fontSize: 14,
                  outline: 'none',
                  fontFamily: 'Jost, sans-serif',
                  boxSizing: 'border-box',
                }}
              />
            </div>
            <button
              onClick={handleSearch}
              style={{
                padding: '13px 28px',
                borderRadius: 10,
                border: 'none',
                background: '#fff',
                color: '#083D70',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'Jost, sans-serif',
                letterSpacing: '0.04em',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#EFF6FF'}
              onMouseLeave={e => e.currentTarget.style.background = '#fff'}
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* ── Sticky Filter Bar ── */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid #E2E8F0',
        position: 'sticky',
        top: 72,
        zIndex: 50,
        padding: '0 48px',
      }}>
        <div style={{
          maxWidth: 1240,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          padding: '10px 0',
        }}>
          {/* Category pills */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                style={{
                  padding: '7px 18px',
                  borderRadius: 50,
                  border: '1.5px solid',
                  borderColor: category === cat.id ? '#083D70' : '#E2E8F0',
                  background: category === cat.id ? '#083D70' : 'transparent',
                  color: category === cat.id ? '#fff' : '#64748B',
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: 'pointer',
                  fontFamily: 'Jost, sans-serif',
                  transition: 'all 0.2s',
                  boxShadow: category === cat.id ? '0 4px 16px rgba(8,61,112,0.25)' : 'none',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort + result count */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 13, color: '#94A3B8', whiteSpace: 'nowrap' }}>
              {visible.length} destination{visible.length !== 1 ? 's' : ''}
            </span>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              style={{
                padding: '7px 12px',
                borderRadius: 8,
                border: '1.5px solid #E2E8F0',
                background: '#fff',
                fontSize: 13,
                color: '#475569',
                cursor: 'pointer',
                outline: 'none',
                fontFamily: 'Jost, sans-serif',
              }}
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            {search && (
              <button
                onClick={() => { setSearch(''); setSearchInput(''); }}
                style={{
                  fontSize: 12,
                  color: '#0E4D8A',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'Jost, sans-serif',
                  whiteSpace: 'nowrap',
                }}
              >
                ✕ Clear search
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Grid ── */}
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '48px 48px 80px' }}>
        {visible.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '80px 24px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
          }}>
            <span style={{ fontSize: 48 }}>🔍</span>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, color: '#1E293B' }}>
              No destinations found
            </h3>
            <p style={{ fontSize: 14, color: '#64748B' }}>
              Try adjusting your search or filters.
            </p>
            <button
              onClick={() => { setCategory('all'); setSearch(''); setSearchInput(''); }}
              style={{
                padding: '10px 24px', borderRadius: 50,
                background: '#083D70', color: '#fff', border: 'none',
                fontSize: 14, fontWeight: 600, cursor: 'pointer',
                fontFamily: 'Jost, sans-serif',
              }}
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 24,
          }}>
            {visible.map(d => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile responsive fix */}
      <style>{`
        @media (max-width: 600px) {
          div[style*="padding: 100px 48px"] { padding: 80px 20px 48px !important; }
          div[style*="padding: 0 48px"]     { padding: 0 16px !important; }
          div[style*="padding: 48px 48px"]  { padding: 32px 16px 60px !important; }
        }
      `}</style>
    </div>
  );
}