// ============================================================
// CEYLON TOURS — DestinationCard Component
// src/components/ui/DestinationCard.jsx
// Reusable card used on homepage + destinations page.
// Props: destination (object), size ('normal' | 'large')
// ============================================================

import { useState } from 'react';
import { CATEGORY_COLORS } from '../../data/destinations';

export default function DestinationCard({ destination, size = 'normal' }) {
  const [hov, setHov] = useState(false);
  const { name, slug, tagline, price, rating, reviews, badge, image, category, duration } = destination;
  const accentColor = CATEGORY_COLORS[category] || '#0E4D8A';

  const goToDetail = () => { window.location.hash = `#/destination/${slug}`; };

  return (
    <div
      onClick={goToDetail}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position: 'relative',
        height: size === 'large' ? 460 : 320,
        borderRadius: 16,
        overflow: 'hidden',
        cursor: 'pointer',
        transform: hov ? 'translateY(-6px) scale(1.01)' : 'none',
        boxShadow: hov
          ? '0 28px 64px rgba(0,0,0,0.28)'
          : '0 6px 20px rgba(0,0,0,0.1)',
        transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      {/* ── Background photo ── */}
      <img
        src={image}
        alt={name}
        loading="lazy"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: hov ? 'scale(1.1)' : 'scale(1)',
          transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1)',
        }}
      />

      {/* ── Dark gradient overlay ── */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: hov
          ? 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)'
          : 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.05) 55%, transparent 100%)',
        transition: 'background 0.4s ease',
      }} />

      {/* ── Colour wash on hover ── */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `linear-gradient(135deg, ${accentColor}25 0%, transparent 60%)`,
        opacity: hov ? 1 : 0,
        transition: 'opacity 0.5s ease',
      }} />

      {/* ── Badge (top left) ── */}
      <div style={{ position: 'absolute', top: 14, left: 14 }}>
        <span style={{
          fontFamily: 'Jost, sans-serif',
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          padding: '4px 12px',
          borderRadius: 50,
          background: accentColor,
          color: '#fff',
        }}>
          {badge}
        </span>
      </div>

      {/* ── Rating card (top right, appears on hover) ── */}
      <div style={{
        position: 'absolute',
        top: 14,
        right: 14,
        background: 'rgba(255,255,255,0.12)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.22)',
        borderRadius: 10,
        padding: '8px 12px',
        textAlign: 'center',
        opacity: hov ? 1 : 0,
        transform: hov ? 'translateY(0) scale(1)' : 'translateY(-8px) scale(0.9)',
        transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)',
      }}>
        <div style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 18,
          fontWeight: 600,
          color: '#FCD34D',
          lineHeight: 1,
        }}>★ {rating}</div>
        <div style={{
          fontFamily: 'Jost, sans-serif',
          fontSize: 10,
          color: 'rgba(255,255,255,0.6)',
          marginTop: 2,
        }}>
          {reviews.toLocaleString()} reviews
        </div>
      </div>

      {/* ── Bottom content ── */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '22px 20px',
      }}>
        {/* Description — slides up on hover */}
        <p style={{
          fontFamily: 'Jost, sans-serif',
          fontSize: 12,
          color: 'rgba(255,255,255,0.65)',
          fontStyle: 'italic',
          marginBottom: 6,
          lineHeight: 1.5,
          opacity: hov ? 1 : 0,
          transform: hov ? 'translateY(0)' : 'translateY(10px)',
          transition: 'all 0.3s ease 0.05s',
        }}>
          {tagline}
        </p>

        {/* Category label */}
        <p style={{
          fontFamily: 'Jost, sans-serif',
          fontSize: 10,
          color: 'rgba(255,255,255,0.5)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          marginBottom: 5,
        }}>
          {category} · {duration}
        </p>

        {/* Destination name */}
        <h3 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: size === 'large' ? 30 : 22,
          fontWeight: 600,
          color: '#fff',
          letterSpacing: '-0.01em',
          lineHeight: 1.05,
          marginBottom: 12,
        }}>
          {name}
        </h3>

        {/* Price + CTA row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div>
            <span style={{
              fontFamily: 'Jost, sans-serif',
              fontSize: 11,
              color: 'rgba(255,255,255,0.5)',
            }}>from </span>
            <span style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 26,
              fontWeight: 600,
              color: '#fff',
            }}>
              ${price}
            </span>
          </div>
          <span style={{
            fontFamily: 'Jost, sans-serif',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '8px 18px',
            borderRadius: 50,
            color: '#fff',
            background: hov ? accentColor : 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.18)',
            transition: 'background 0.3s ease',
          }}>
            Explore →
          </span>
        </div>
      </div>
    </div>
  );
}