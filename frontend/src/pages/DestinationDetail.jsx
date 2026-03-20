// ============================================================
// CEYLON TOURS — Destination Detail Page
// src/pages/DestinationDetail.jsx
// Route: #/destination/:slug
// Features: hero image, photo gallery strip, description,
//           highlights, nearby, booking sidebar, related cards
// ============================================================

import { useState, useEffect } from 'react';
import { getDestination, DESTINATIONS, CATEGORY_COLORS } from '../Data/destinations';
import DestinationCard from '../components/ui/DestinationCard';

export default function DestinationDetail() {
  // Hash format:  #/destination/sigiriya
  // After replace: /destination/sigiriya
  // Split gives:  ['', 'destination', 'sigiriya']
  const hash  = window.location.hash.replace('#', ''); // "/destination/sigiriya"
  const parts = hash.split('/');                        // ['','destination','sigiriya']
  const slug  = parts[2] || '';                        // 'sigiriya'
  const dest  = getDestination(slug);
  const [photo, setPhoto]       = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [lbIdx, setLbIdx]       = useState(0);

  // Related destinations — same category, different slug
  const related = dest
    ? DESTINATIONS.filter(d => d.category === dest.category && d.slug !== dest.slug).slice(0, 3)
    : [];

  // Keyboard nav for lightbox
  useEffect(() => {
    if (!lightbox) return;
    const handler = e => {
      if (e.key === 'Escape')     { setLightbox(false); document.body.style.overflow = 'auto'; }
      if (e.key === 'ArrowRight') setLbIdx(i => (i + 1) % dest.gallery.length);
      if (e.key === 'ArrowLeft')  setLbIdx(i => (i - 1 + dest.gallery.length) % dest.gallery.length);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, dest]);

  const openLightbox = (i) => {
    setLbIdx(i);
    setLightbox(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightbox(false);
    document.body.style.overflow = 'auto';
  };

  // 404 state
  if (!dest) {
    return (
      <div style={{
        minHeight: '80vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 16,
        fontFamily: 'Jost, sans-serif',
      }}>
        <span style={{ fontSize: 56 }}>🗺️</span>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 32, color: '#1E293B' }}>
          Destination not found
        </h2>
        <p style={{ color: '#64748B' }}>We couldn't find a destination with slug: <code>{slug}</code></p>
        <a href="#/destinations" style={{
          padding: '12px 28px', borderRadius: 50,
          background: '#083D70', color: '#fff',
          textDecoration: 'none', fontWeight: 600, fontSize: 14,
        }}>
          ← Back to Destinations
        </a>
      </div>
    );
  }

  const accentColor = CATEGORY_COLORS[dest.category] || '#083D70';

  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: 'Jost, sans-serif' }}>

      {/* ── Hero Image ── */}
      <div style={{ position: 'relative', height: 560, overflow: 'hidden' }}>
        <img
          src={dest.gallery[photo]}
          alt={dest.name}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transition: 'opacity 0.5s ease',
          }}
        />
        {/* Gradient */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(4,16,30,0.85) 0%, rgba(4,16,30,0.1) 50%, transparent 100%)',
        }} />
        {/* Accent colour wash */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(135deg, ${accentColor}20 0%, transparent 60%)`,
        }} />

        {/* Back button */}
        <a href="#/destinations" style={{
          position: 'absolute', top: 24, left: 24,
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: 50, padding: '8px 18px',
          color: '#fff', textDecoration: 'none',
          fontSize: 13, fontWeight: 500,
          transition: 'background 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
        >
          ← All Destinations
        </a>

        {/* Hero text */}
        <div style={{ position: 'absolute', bottom: 44, left: 48, right: 48 }}>
          {/* Category + region */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
            <span style={{
              fontSize: 10, fontWeight: 700, letterSpacing: '0.12em',
              textTransform: 'uppercase', padding: '4px 14px', borderRadius: 50,
              background: accentColor, color: '#fff',
            }}>
              {dest.badge}
            </span>
            <span style={{
              fontSize: 12, color: 'rgba(255,255,255,0.65)',
              display: 'flex', alignItems: 'center', gap: 5,
            }}>
              📍 {dest.region}
            </span>
          </div>
          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(40px,6vw,70px)',
            fontWeight: 600, color: '#fff',
            letterSpacing: '-0.02em', lineHeight: 1.05,
            marginBottom: 8,
          }}>
            {dest.name}
          </h1>
          <p style={{
            fontSize: 17, fontWeight: 300, fontStyle: 'italic',
            color: 'rgba(255,255,255,0.7)',
          }}>
            {dest.tagline}
          </p>
        </div>
      </div>

      {/* ── Photo Thumbnail Strip ── */}
      <div style={{
        background: '#F8FAFC',
        borderBottom: '1px solid #E2E8F0',
        padding: '12px 48px',
        display: 'flex',
        gap: 10,
        alignItems: 'center',
        overflowX: 'auto',
      }}>
        {dest.gallery.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`${dest.name} photo ${i + 1}`}
            onClick={() => setPhoto(i)}
            style={{
              width: 84, height: 58, objectFit: 'cover',
              borderRadius: 8, cursor: 'pointer', flexShrink: 0,
              opacity: photo === i ? 1 : 0.5,
              outline: photo === i ? `2.5px solid ${accentColor}` : '2.5px solid transparent',
              outlineOffset: 2,
              transform: photo === i ? 'scale(1.04)' : 'scale(1)',
              transition: 'all 0.25s cubic-bezier(0.16,1,0.3,1)',
            }}
          />
        ))}
        <button
          onClick={() => openLightbox(photo)}
          style={{
            flexShrink: 0, padding: '0 18px', height: 58,
            borderRadius: 8, border: '1.5px solid #CBD5E1',
            background: '#fff', cursor: 'pointer',
            fontSize: 12, fontWeight: 600, color: accentColor,
            whiteSpace: 'nowrap', fontFamily: 'Jost, sans-serif',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#EFF6FF'; e.currentTarget.style.borderColor = accentColor; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#CBD5E1'; }}
        >
          View all {dest.gallery.length} photos →
        </button>
      </div>

      {/* ── Main content + sidebar ── */}
      <div style={{
        maxWidth: 1240, margin: '0 auto',
        padding: '60px 48px 80px',
        display: 'grid',
        gridTemplateColumns: '1fr 360px',
        gap: 64,
        alignItems: 'flex-start',
      }} className="detail-grid">

        {/* LEFT — content */}
        <div>
          {/* Quick facts row */}
          <div style={{
            display: 'flex', gap: 20, flexWrap: 'wrap',
            padding: '18px 22px', borderRadius: 14,
            background: '#F8FAFC', border: '1px solid #E2E8F0',
            marginBottom: 40,
          }}>
            {[
              { icon: '💰', label: 'From', value: `$${dest.price} / person` },
              { icon: '⏱', label: 'Duration', value: dest.duration },
              { icon: '🌤', label: 'Weather', value: dest.weather },
              { icon: '📅', label: 'Best time', value: dest.bestTime },
              { icon: '⭐', label: 'Rating', value: `${dest.rating} (${dest.reviews.toLocaleString()} reviews)` },
            ].map(f => (
              <div key={f.label} style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 140 }}>
                <span style={{ fontSize: 18 }}>{f.icon}</span>
                <div>
                  <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#94A3B8', marginBottom: 1 }}>
                    {f.label}
                  </p>
                  <p style={{ fontSize: 13, fontWeight: 500, color: '#1E293B' }}>{f.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Description */}
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 30, fontWeight: 600, color: '#0A1628',
            letterSpacing: '-0.01em', marginBottom: 20,
          }}>
            About {dest.name}
          </h2>
          {dest.description.split('\n\n').map((para, i) => (
            <p key={i} style={{
              fontSize: 15, fontWeight: 300, color: '#475569',
              lineHeight: 1.85, marginBottom: 18,
            }}>
              {para.trim()}
            </p>
          ))}

          {/* Highlights */}
          <h3 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 24, fontWeight: 600, color: '#0A1628',
            marginBottom: 16, marginTop: 36,
          }}>
            Highlights
          </h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 40 }}>
            {dest.highlights.map(h => (
              <span key={h} style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '8px 18px', borderRadius: 50,
                background: `${accentColor}12`,
                border: `1px solid ${accentColor}30`,
                fontSize: 13, fontWeight: 500,
                color: accentColor,
              }}>
                ✓ {h}
              </span>
            ))}
          </div>

          {/* What's included */}
          <h3 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 24, fontWeight: 600, color: '#0A1628',
            marginBottom: 16,
          }}>
            What's included
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 40 }}>
            {dest.includes.map(item => (
              <div key={item} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 16px', borderRadius: 10,
                background: '#F8FAFC', border: '1px solid #E2E8F0',
              }}>
                <span style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: '#F0FDF4', border: '1px solid #BBF7D0',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, color: '#15803D', fontWeight: 700, flexShrink: 0,
                }}>✓</span>
                <span style={{ fontSize: 14, color: '#334155' }}>{item}</span>
              </div>
            ))}
          </div>

          {/* Nearby */}
          <h3 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 24, fontWeight: 600, color: '#0A1628',
            marginBottom: 14,
          }}>
            Nearby attractions
          </h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {dest.nearby.map(n => (
              <span key={n} style={{
                padding: '6px 16px', borderRadius: 50,
                background: '#F1F5F9', border: '1px solid #CBD5E1',
                fontSize: 13, color: '#475569',
              }}>
                📍 {n}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT — Booking sidebar */}
        <div style={{
          background: '#fff',
          border: '1px solid #E2E8F0',
          borderRadius: 20,
          padding: '28px 26px',
          boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
          position: 'sticky',
          top: 100,
        }}>
          {/* Price */}
          <div style={{ marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid #E2E8F0' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
              <span style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 40, fontWeight: 600, color: accentColor, lineHeight: 1,
              }}>
                ${dest.price}
              </span>
              <span style={{ fontSize: 14, color: '#94A3B8' }}>/ person</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ color: '#FBBF24', fontSize: 14, letterSpacing: 1 }}>★★★★★</span>
              <span style={{ fontSize: 13, color: '#64748B' }}>
                {dest.rating} · {dest.reviews.toLocaleString()} reviews
              </span>
            </div>
          </div>

          {/* Quick info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
            {[
              { icon: '⏱', label: 'Duration', value: dest.duration },
              { icon: '🌤', label: 'Weather',  value: dest.weather  },
              { icon: '📅', label: 'Best time',value: dest.bestTime },
            ].map(row => (
              <div key={row.label} style={{
                display: 'flex', justifyContent: 'space-between',
                fontSize: 13, padding: '8px 0',
                borderBottom: '1px solid #F1F5F9',
              }}>
                <span style={{ color: '#94A3B8' }}>{row.icon} {row.label}</span>
                <span style={{ fontWeight: 500, color: '#1E293B' }}>{row.value}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <a href="#/booking" style={{
            display: 'block',
            width: '100%', padding: '15px',
            background: `linear-gradient(135deg, ${accentColor}, #0D9488)`,
            color: '#fff',
            borderRadius: 12,
            textAlign: 'center',
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: 15,
            letterSpacing: '0.02em',
            boxSizing: 'border-box',
            marginBottom: 10,
            boxShadow: `0 8px 24px ${accentColor}40`,
            transition: 'all 0.25s',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 14px 36px ${accentColor}50`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = `0 8px 24px ${accentColor}40`; }}
          >
            Book This Destination
          </a>

          <a href="#/planner" style={{
            display: 'block',
            width: '100%', padding: '13px',
            background: 'transparent',
            color: accentColor,
            border: `1.5px solid ${accentColor}40`,
            borderRadius: 12,
            textAlign: 'center',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: 14,
            boxSizing: 'border-box',
            marginBottom: 20,
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = `${accentColor}08`; e.currentTarget.style.borderColor = accentColor; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = `${accentColor}40`; }}
          >
            ✨ Add to AI Trip Planner
          </a>

          {/* Trust badges */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {['🔒 Secure Booking', '📋 Free Cancellation', '🌟 Best Price', '🎧 24/7 Support'].map(t => (
              <div key={t} style={{
                fontSize: 11, fontWeight: 500, color: '#64748B',
                padding: '8px 10px', borderRadius: 8,
                background: '#F8FAFC', border: '1px solid #E2E8F0',
                textAlign: 'center',
              }}>
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Related Destinations ── */}
      {related.length > 0 && (
        <div style={{
          background: '#F8FAFC',
          borderTop: '1px solid #E2E8F0',
          padding: '72px 48px',
        }}>
          <div style={{ maxWidth: 1240, margin: '0 auto' }}>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 36, fontWeight: 600, color: '#0A1628',
              marginBottom: 36,
            }}>
              More {dest.category.charAt(0).toUpperCase() + dest.category.slice(1)} Destinations
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 24,
            }}>
              {related.map(d => <DestinationCard key={d.id} destination={d} />)}
            </div>
          </div>
        </div>
      )}

      {/* ── Lightbox ── */}
      {lightbox && (
        <div
          onClick={closeLightbox}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'rgba(0,0,0,0.97)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <img
            src={dest.gallery[lbIdx]}
            alt={dest.name}
            onClick={e => e.stopPropagation()}
            style={{
              maxWidth: '88vw', maxHeight: '86vh',
              borderRadius: 6, objectFit: 'contain',
              boxShadow: '0 32px 100px rgba(0,0,0,0.7)',
            }}
          />
          {/* Prev */}
          <button
            onClick={e => { e.stopPropagation(); setLbIdx(i => (i - 1 + dest.gallery.length) % dest.gallery.length); }}
            style={{
              position: 'fixed', left: 20, top: '50%', transform: 'translateY(-50%)',
              width: 50, height: 50, borderRadius: '50%', border: 'none',
              background: 'rgba(255,255,255,0.1)', color: '#fff',
              fontSize: 26, cursor: 'pointer', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          >‹</button>
          {/* Next */}
          <button
            onClick={e => { e.stopPropagation(); setLbIdx(i => (i + 1) % dest.gallery.length); }}
            style={{
              position: 'fixed', right: 20, top: '50%', transform: 'translateY(-50%)',
              width: 50, height: 50, borderRadius: '50%', border: 'none',
              background: 'rgba(255,255,255,0.1)', color: '#fff',
              fontSize: 26, cursor: 'pointer', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          >›</button>
          {/* Caption + counter + close */}
          <div style={{
            position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
            textAlign: 'center',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
          }}>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>
              {dest.name} · Photo {lbIdx + 1} of {dest.gallery.length}
            </p>
            <button
              onClick={closeLightbox}
              style={{
                background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff', padding: '7px 22px', borderRadius: 50,
                cursor: 'pointer', fontSize: 12, fontFamily: 'Jost, sans-serif',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
            >
              ✕ Close  <span style={{ opacity: 0.5, fontSize: 10 }}>(Esc)</span>
            </button>
          </div>
        </div>
      )}

      {/* Responsive */}
      <style>{`
        @media (max-width: 860px) {
          .detail-grid { grid-template-columns: 1fr !important; }
          .detail-grid > :nth-child(2) { position: static !important; }
        }
        @media (max-width: 600px) {
          div[style*="padding: 60px 48px"] { padding: 32px 16px 60px !important; }
          div[style*="padding: 12px 48px"] { padding: 12px 16px !important; }
        }
      `}</style>
    </div>
  );
}