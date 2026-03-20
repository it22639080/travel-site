// ============================================================
// CEYLON TOURS — Shared UI Components
// src/components/ui/index.jsx
// Used across: all pages
// ============================================================

import { useState } from 'react';

/* ── Button ──────────────────────────────────────────────── */
export function Button({
  children, variant = 'primary', size = 'md',
  onClick, href, type = 'button', disabled, fullWidth, icon, loading,
}) {
  const [hov, setHov] = useState(false);

  const sizes = {
    sm: { padding: '8px 18px',  fontSize: 13 },
    md: { padding: '12px 28px', fontSize: 14 },
    lg: { padding: '15px 36px', fontSize: 15 },
  };

  const variants = {
    primary: {
      background: hov ? 'var(--color-ocean-700)' : 'var(--color-ocean-600)',
      color: '#fff', border: '1.5px solid var(--color-ocean-600)',
      boxShadow: hov ? '0 8px 24px rgba(26,107,181,0.35)' : 'var(--shadow-blue)',
      transform: hov ? 'translateY(-1px)' : 'none',
    },
    secondary: {
      background: hov ? 'var(--color-slate-100)' : '#fff',
      color: 'var(--color-slate-700)',
      border: '1.5px solid var(--color-border)',
    },
    ghost: {
      background: hov ? 'var(--color-ocean-50)' : 'transparent',
      color: 'var(--color-ocean-600)',
      border: '1.5px solid var(--color-ocean-200)',
    },
    danger: {
      background: hov ? '#B91C1C' : '#DC2626',
      color: '#fff', border: '1.5px solid #DC2626',
    },
    white: {
      background: hov ? 'var(--color-slate-100)' : '#fff',
      color: 'var(--color-ocean-700)',
      border: '1.5px solid transparent',
      boxShadow: hov ? '0 8px 24px rgba(255,255,255,0.3)' : '0 4px 16px rgba(255,255,255,0.2)',
      transform: hov ? 'translateY(-1px)' : 'none',
    },
  };

  const style = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    gap: 8, borderRadius: 'var(--radius-full)',
    fontWeight: 600, letterSpacing: '0.02em',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    textDecoration: 'none', fontFamily: 'var(--font-body)',
    width: fullWidth ? '100%' : undefined,
    transition: 'all var(--duration-base) var(--ease-out)',
    ...sizes[size],
    ...(variants[variant] || variants.primary),
  };

  const content = (
    <>
      {loading && <span style={{ fontSize: 14, animation: 'spin 1s linear infinite' }}>⟳</span>}
      {icon && !loading && <span style={{ fontSize: 16 }}>{icon}</span>}
      {children}
    </>
  );

  if (href) return <a href={href} style={style} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>{content}</a>;
  return <button type={type} style={style} onClick={onClick} disabled={disabled} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>{content}</button>;
}

/* ── Badge ───────────────────────────────────────────────── */
export function Badge({ children, color = 'blue', size = 'sm' }) {
  const colors = {
    blue:   { bg: 'var(--color-ocean-50)',   text: 'var(--color-ocean-700)',  border: 'var(--color-ocean-200)'  },
    green:  { bg: '#F0FDF4',                 text: '#15803D',                 border: '#BBF7D0'                 },
    amber:  { bg: '#FFFBEB',                 text: '#B45309',                 border: '#FDE68A'                 },
    red:    { bg: '#FEF2F2',                 text: '#B91C1C',                 border: '#FECACA'                 },
    purple: { bg: '#F5F3FF',                 text: '#6D28D9',                 border: '#DDD6FE'                 },
    teal:   { bg: '#F0FDFA',                 text: '#0D9488',                 border: '#99F6E4'                 },
    gray:   { bg: 'var(--color-slate-100)',  text: 'var(--color-slate-600)',  border: 'var(--color-slate-200)'  },
  };
  const c = colors[color] || colors.blue;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: size === 'sm' ? '3px 10px' : '5px 14px',
      background: c.bg, color: c.text,
      border: `1px solid ${c.border}`,
      borderRadius: 'var(--radius-full)',
      fontSize: size === 'sm' ? 11 : 13,
      fontWeight: 600, letterSpacing: '0.04em',
      whiteSpace: 'nowrap',
    }}>{children}</span>
  );
}

/* ── Card ────────────────────────────────────────────────── */
export function Card({ children, padding = '24px', hover = false, onClick, style: extraStyle }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => hover && setHov(true)}
      onMouseLeave={() => hover && setHov(false)}
      style={{
        background: '#fff',
        border: '1px solid var(--color-border)',
        borderRadius: 20,
        padding,
        boxShadow: hov ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        transform: hov ? 'translateY(-4px)' : 'none',
        transition: 'all var(--duration-base) var(--ease-out)',
        cursor: onClick ? 'pointer' : 'default',
        ...extraStyle,
      }}
    >{children}</div>
  );
}

/* ── Input ───────────────────────────────────────────────── */
export function Input({ label, error, hint, icon, type = 'text', ...props }) {
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && (
        <label style={{
          fontSize: 13, fontWeight: 600,
          color: 'var(--color-slate-700)', letterSpacing: '0.02em',
        }}>{label}</label>
      )}
      <div style={{ position: 'relative' }}>
        {icon && (
          <span style={{
            position: 'absolute', left: 14, top: '50%',
            transform: 'translateY(-50%)', fontSize: 16,
            color: focus ? 'var(--color-ocean-500)' : 'var(--color-slate-400)',
            transition: 'color var(--duration-fast)',
            pointerEvents: 'none',
          }}>{icon}</span>
        )}
        <input
          type={type}
          {...props}
          onFocus={(e) => { setFocus(true); props.onFocus?.(e); }}
          onBlur={(e)  => { setFocus(false); props.onBlur?.(e); }}
          style={{
            width: '100%', padding: icon ? '11px 14px 11px 42px' : '11px 14px',
            border: `1.5px solid ${error ? '#FCA5A5' : focus ? 'var(--color-ocean-400)' : 'var(--color-border)'}`,
            borderRadius: 10, fontSize: 14,
            color: 'var(--color-slate-800)',
            background: '#fff', outline: 'none',
            boxShadow: focus ? '0 0 0 3px rgba(59,130,246,0.12)' : 'none',
            transition: 'all var(--duration-fast)',
            fontFamily: 'var(--font-body)',
            boxSizing: 'border-box',
            ...props.style,
          }}
        />
      </div>
      {error && <span style={{ fontSize: 12, color: '#DC2626' }}>{error}</span>}
      {hint  && !error && <span style={{ fontSize: 12, color: 'var(--color-slate-400)' }}>{hint}</span>}
    </div>
  );
}

/* ── Select ──────────────────────────────────────────────── */
export function Select({ label, options = [], error, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-slate-700)' }}>{label}</label>
      )}
      <select
        {...props}
        style={{
          width: '100%', padding: '11px 14px',
          border: `1.5px solid ${error ? '#FCA5A5' : 'var(--color-border)'}`,
          borderRadius: 10, fontSize: 14,
          color: 'var(--color-slate-800)', background: '#fff',
          outline: 'none', fontFamily: 'var(--font-body)',
          cursor: 'pointer', boxSizing: 'border-box',
          ...props.style,
        }}
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {error && <span style={{ fontSize: 12, color: '#DC2626' }}>{error}</span>}
    </div>
  );
}

/* ── StarRating ──────────────────────────────────────────── */
export function StarRating({ value = 5, max = 5, size = 16 }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} style={{
          fontSize: size,
          color: i < value ? '#FBBF24' : 'var(--color-slate-200)',
        }}>★</span>
      ))}
    </div>
  );
}

/* ── PageHeader ──────────────────────────────────────────── */
export function PageHeader({ breadcrumb, title, sub, badge, children }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, var(--color-ocean-800) 0%, var(--color-ocean-700) 60%, #0D9488 100%)',
      padding: '100px 40px 60px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Mesh */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.15,
        backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(96,165,250,0.5) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(45,212,191,0.4) 0%, transparent 50%)',
        pointerEvents: 'none',
      }} />
      {/* Grid texture */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        pointerEvents: 'none',
      }} />
      <div style={{ maxWidth: 1240, margin: '0 auto', position: 'relative' }}>
        {breadcrumb && (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 20 }}>
            {breadcrumb.map((b, i) => (
              <span key={b.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {i > 0 && <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>›</span>}
                <a href={b.href || '#'} style={{
                  fontSize: 13, color: i === breadcrumb.length - 1 ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.5)',
                  textDecoration: 'none', fontWeight: i === breadcrumb.length - 1 ? 500 : 400,
                }}>{b.label}</a>
              </span>
            ))}
          </div>
        )}
        {badge && <div style={{ marginBottom: 14 }}>{badge}</div>}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 700, lineHeight: 1.1,
          color: '#fff', letterSpacing: '-0.02em',
          marginBottom: sub ? 16 : 0,
        }}>{title}</h1>
        {sub && <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.65)', maxWidth: 560, lineHeight: 1.7 }}>{sub}</p>}
        {children}
      </div>
    </div>
  );
}

/* ── Spinner ─────────────────────────────────────────────── */
export function Spinner({ size = 32, color = 'var(--color-ocean-500)' }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      border: `3px solid var(--color-slate-200)`,
      borderTopColor: color,
      animation: 'spin 0.8s linear infinite',
    }} />
  );
}

/* ── EmptyState ──────────────────────────────────────────── */
export function EmptyState({ icon = '🔍', title, sub, action }) {
  return (
    <div style={{
      textAlign: 'center', padding: '60px 24px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
    }}>
      <span style={{ fontSize: 48 }}>{icon}</span>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--color-slate-700)' }}>{title}</h3>
      {sub && <p style={{ fontSize: 14, color: 'var(--color-slate-500)', maxWidth: 360 }}>{sub}</p>}
      {action}
    </div>
  );
}

/* ── SectionLabel ────────────────────────────────────────── */
export function SectionLabel({ children }) {
  return (
    <p style={{
      fontSize: 11, fontWeight: 700, letterSpacing: '0.14em',
      textTransform: 'uppercase', color: 'var(--color-ocean-500)',
      display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10,
    }}>
      <span style={{ width: 20, height: 1.5, background: 'currentColor', display: 'inline-block' }} />
      {children}
      <span style={{ width: 20, height: 1.5, background: 'currentColor', display: 'inline-block' }} />
    </p>
  );
}