// ============================================================
// CEYLON TOURS — Gallery Page
// src/pages/GalleryPage.jsx
// Route: #/gallery
// Features: Pinterest masonry grid, category filter,
//           fullscreen lightbox, keyboard navigation
// ============================================================

import { useState, useEffect, useRef } from 'react';
import { DESTINATIONS } from '../Data/destinations';

// Collect every gallery photo from every destination
const ALL_PHOTOS = DESTINATIONS.flatMap(dest =>
  dest.gallery.map((url, i) => ({
    id:       `${dest.slug}-${i}`,
    url,
    caption:  dest.name,
    region:   dest.region,
    category: dest.category,
    slug:     dest.slug,
    // Vary heights for masonry effect
    tall:     (dest.slug.length + i) % 3 === 0,
  }))
);

const FILTERS = [
  { id: 'all',       label: 'All Photos'    },
  { id: 'beach',     label: '🏖️ Beach'       },
  { id: 'culture',   label: '🏛️ Culture'     },
  { id: 'wildlife',  label: '🐘 Wildlife'    },
  { id: 'adventure', label: '🧗 Adventure'   },
  { id: 'wellness',  label: '🧘 Wellness'    },
];

export default function GalleryPage() {
  const [filter,   setFilter]   = useState('all');
  const [lightbox, setLightbox] = useState(null); // null or index
  const [hovIdx,   setHovIdx]   = useState(null);

  const visible = filter === 'all'
    ? ALL_PHOTOS
    : ALL_PHOTOS.filter(p => p.category === filter);

  // Open lightbox
  const openLb = (i) => {
    setLightbox(i);
    document.body.style.overflow = 'hidden';
  };

  // Close lightbox
  const closeLb = () => {
    setLightbox(null);
    document.body.style.overflow = 'auto';
  };

  // Keyboard navigation
  useEffect(() => {
    if (lightbox === null) return;
    const handler = (e) => {
      if (e.key === 'Escape')      closeLb();
      if (e.key === 'ArrowRight')  setLightbox(i => (i + 1) % visible.length);
      if (e.key === 'ArrowLeft')   setLightbox(i => (i - 1 + visible.length) % visible.length);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, visible.length]);

  // Clean up on unmount
  useEffect(() => {
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#04101E',
      fontFamily: 'Jost, sans-serif',
    }}>

      {/* ── Header ── */}
      <div style={{
        padding: '100px 48px 64px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Orbs */}
        <div style={{
          position: 'absolute', top: -100, left: '20%',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(56,189,248,0.1), transparent 70%)',
          filter: 'blur(60px)', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', top: -60, right: '15%',
          width: 350, height: 350, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(110,231,183,0.08), transparent 70%)',
          filter: 'blur(50px)', pointerEvents: 'none',
        }} />

        {/* Breadcrumb */}
        <div style={{
          display: 'flex', gap: 8, alignItems: 'center',
          justifyContent: 'center', marginBottom: 24,
        }}>
          <a href="#/" style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>Home</a>
          <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: 12 }}>›</span>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>Gallery</span>
        </div>

        <p style={{
          fontSize: 10, fontWeight: 600, letterSpacing: '0.22em',
          textTransform: 'uppercase', color: '#6EE7B7',
          display: 'flex', alignItems: 'center', gap: 10,
          justifyContent: 'center', marginBottom: 18,
        }}>
          <span style={{ width: 28, height: 1, background: 'currentColor', display: 'block' }} />
          Real Photography
          <span style={{ width: 28, height: 1, background: 'currentColor', display: 'block' }} />
        </p>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(36px,5.5vw,68px)',
          fontWeight: 600,
          color: '#fff',
          letterSpacing: '-0.02em',
          lineHeight: 1.08,
          marginBottom: 14,
        }}>
          Sri Lanka Through<br />
          <em style={{ fontWeight: 300, fontStyle: 'italic', color: '#38BDF8' }}>the Lens</em>
        </h1>
        <p style={{
          fontSize: 16, fontWeight: 300,
          color: 'rgba(255,255,255,0.5)',
          maxWidth: 420, margin: '0 auto',
          lineHeight: 1.8,
        }}>
          {ALL_PHOTOS.length} photographs from across the Pearl of the Indian Ocean —
          click any to explore fullscreen.
        </p>
      </div>

      {/* ── Filter bar ── */}
      <div style={{
        background: 'rgba(255,255,255,0.04)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        padding: '12px 48px',
        display: 'flex',
        gap: 8,
        justifyContent: 'center',
        flexWrap: 'wrap',
        position: 'sticky',
        top: 72,
        zIndex: 50,
        backdropFilter: 'blur(20px)',
      }}>
        {FILTERS.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            style={{
              padding: '8px 20px',
              borderRadius: 50,
              border: '1px solid',
              borderColor: filter === f.id ? '#38BDF8' : 'rgba(255,255,255,0.12)',
              background: filter === f.id ? 'rgba(56,189,248,0.15)' : 'transparent',
              color: filter === f.id ? '#38BDF8' : 'rgba(255,255,255,0.5)',
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'Jost, sans-serif',
              transition: 'all 0.2s',
            }}
          >
            {f.label}
          </button>
        ))}
        <span style={{
          fontSize: 12,
          color: 'rgba(255,255,255,0.25)',
          display: 'flex',
          alignItems: 'center',
          marginLeft: 8,
        }}>
          {visible.length} photos
        </span>
      </div>

      {/* ── Masonry Grid ── */}
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '40px 48px 80px',
        columns: '4 260px',
        gap: 12,
      }}>
        {visible.map((photo, i) => (
          <div
            key={photo.id}
            onClick={() => openLb(i)}
            onMouseEnter={() => setHovIdx(i)}
            onMouseLeave={() => setHovIdx(null)}
            style={{
              breakInside: 'avoid',
              marginBottom: 12,
              cursor: 'pointer',
              borderRadius: 10,
              overflow: 'hidden',
              position: 'relative',
              display: 'block',
              border: hovIdx === i
                ? '1px solid rgba(56,189,248,0.4)'
                : '1px solid rgba(255,255,255,0.04)',
              transform: hovIdx === i ? 'scale(1.015)' : 'scale(1)',
              boxShadow: hovIdx === i
                ? '0 20px 50px rgba(0,0,0,0.5)'
                : '0 4px 16px rgba(0,0,0,0.3)',
              transition: 'all 0.35s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <img
              src={photo.url}
              alt={photo.caption}
              loading="lazy"
              style={{
                width: '100%',
                display: 'block',
                transform: hovIdx === i ? 'scale(1.06)' : 'scale(1)',
                transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)',
              }}
            />

            {/* Gradient overlay on hover */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(4,16,30,0.9) 0%, transparent 50%)',
              opacity: hovIdx === i ? 1 : 0,
              transition: 'opacity 0.35s',
            }} />

            {/* Caption */}
            <div style={{
              position: 'absolute',
              bottom: 0, left: 0, right: 0,
              padding: '18px 14px 14px',
              opacity: hovIdx === i ? 1 : 0,
              transform: hovIdx === i ? 'translateY(0)' : 'translateY(8px)',
              transition: 'all 0.35s cubic-bezier(0.16,1,0.3,1)',
            }}>
              <p style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 16, fontWeight: 600, color: '#fff',
                marginBottom: 2,
              }}>
                {photo.caption}
              </p>
              <p style={{
                fontFamily: 'Jost, sans-serif',
                fontSize: 10, fontWeight: 500,
                letterSpacing: '0.1em', textTransform: 'uppercase',
                color: '#6EE7B7',
              }}>
                {photo.region}
              </p>
            </div>

            {/* Expand icon */}
            <div style={{
              position: 'absolute',
              top: 12, right: 12,
              width: 32, height: 32,
              borderRadius: 8,
              background: 'rgba(4,16,30,0.7)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14,
              opacity: hovIdx === i ? 1 : 0,
              transform: hovIdx === i ? 'scale(1)' : 'scale(0.7)',
              transition: 'all 0.3s',
            }}>
              ⛶
            </div>
          </div>
        ))}
      </div>

      {/* ── Lightbox ── */}
      {lightbox !== null && (
        <div
          onClick={closeLb}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'rgba(2,8,16,0.98)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          {/* Main image */}
          <img
            src={visible[lightbox].url}
            alt={visible[lightbox].caption}
            onClick={e => e.stopPropagation()}
            style={{
              maxWidth: '86vw',
              maxHeight: '84vh',
              objectFit: 'contain',
              borderRadius: 6,
              boxShadow: '0 40px 120px rgba(0,0,0,0.8)',
              display: 'block',
            }}
          />

          {/* Prev button */}
          <button
            onClick={e => { e.stopPropagation(); setLightbox(i => (i - 1 + visible.length) % visible.length); }}
            style={{
              position: 'fixed', left: 20, top: '50%',
              transform: 'translateY(-50%)',
              width: 52, height: 52, borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(8px)',
              color: '#fff', fontSize: 28, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
          >
            ‹
          </button>

          {/* Next button */}
          <button
            onClick={e => { e.stopPropagation(); setLightbox(i => (i + 1) % visible.length); }}
            style={{
              position: 'fixed', right: 20, top: '50%',
              transform: 'translateY(-50%)',
              width: 52, height: 52, borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(8px)',
              color: '#fff', fontSize: 28, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
          >
            ›
          </button>

          {/* Bottom bar */}
          <div style={{
            position: 'fixed', bottom: 0, left: 0, right: 0,
            background: 'rgba(2,8,16,0.9)',
            backdropFilter: 'blur(16px)',
            borderTop: '1px solid rgba(255,255,255,0.07)',
            padding: '16px 48px',
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
          }}
            onClick={e => e.stopPropagation()}
          >
            <div>
              <p style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 2,
              }}>
                {visible[lightbox].caption}
              </p>
              <p style={{
                fontFamily: 'Jost, sans-serif',
                fontSize: 11, color: 'rgba(255,255,255,0.4)',
                letterSpacing: '0.08em',
              }}>
                📍 {visible[lightbox].region} · Photo {lightbox + 1} of {visible.length}
              </p>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <a
                href={`#/destination/${visible[lightbox].slug}`}
                onClick={closeLb}
                style={{
                  padding: '8px 20px', borderRadius: 50,
                  background: 'rgba(56,189,248,0.15)',
                  border: '1px solid rgba(56,189,248,0.3)',
                  color: '#38BDF8', fontSize: 12, fontWeight: 600,
                  textDecoration: 'none', fontFamily: 'Jost, sans-serif',
                  letterSpacing: '0.06em',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(56,189,248,0.25)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(56,189,248,0.15)'}
              >
                View Destination →
              </a>
              <button
                onClick={closeLb}
                style={{
                  padding: '8px 20px', borderRadius: 50,
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff', fontSize: 12, fontWeight: 500,
                  cursor: 'pointer', fontFamily: 'Jost, sans-serif',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
              >
                ✕ Close <span style={{ opacity: 0.4, fontSize: 10 }}>(Esc)</span>
              </button>
            </div>
          </div>

          {/* Thumbnail strip */}
          <div style={{
            position: 'fixed', top: 16,
            left: '50%', transform: 'translateX(-50%)',
            display: 'flex', gap: 6, padding: '8px 12px',
            background: 'rgba(2,8,16,0.8)', backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 50, maxWidth: '70vw', overflowX: 'auto',
          }}
            onClick={e => e.stopPropagation()}
          >
            {visible.slice(Math.max(0, lightbox - 3), lightbox + 4).map((p, idx) => {
              const actualIdx = Math.max(0, lightbox - 3) + idx;
              return (
                <img
                  key={p.id}
                  src={p.url}
                  alt=""
                  onClick={() => setLightbox(actualIdx)}
                  style={{
                    width: 40, height: 28, objectFit: 'cover',
                    borderRadius: 4, flexShrink: 0, cursor: 'pointer',
                    opacity: actualIdx === lightbox ? 1 : 0.4,
                    outline: actualIdx === lightbox ? '2px solid #38BDF8' : 'none',
                    outlineOffset: 1,
                    transition: 'all 0.2s',
                  }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Responsive */}
      <style>{`
        @media (max-width: 600px) {
          div[style*="columns: 4 260px"] { columns: 2 160px !important; padding: 24px 12px 60px !important; }
          div[style*="padding: 100px 48px"] { padding: 80px 20px 40px !important; }
          div[style*="padding: 12px 48px"] { padding: 12px 16px !important; justify-content: flex-start !important; }
        }
      `}</style>
    </div>
  );
}