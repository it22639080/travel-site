// ============================================================
// CEYLON TOURS — Auth Pages (Login + Register)
// src/pages/AuthPages.jsx
//
// Design: Cinematic split-panel — full-height Sri Lanka photography
// on the right, elegant dark-glass form on the left.
// Staggered entrance animations, floating particles, parallax orbs.
// Fully connected to backend POST /api/auth/login and /register
// ============================================================

import { useState, useEffect, useRef } from 'react';

/* ── Google Fonts ── */
if (!document.getElementById('auth-fonts')) {
  const l = document.createElement('link');
  l.id   = 'auth-fonts';
  l.rel  = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400;500;600&display=swap';
  document.head.appendChild(l);
}

/* ── API base URL — reads from .env (VITE_API_URL) ── */
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/* ── Sri Lanka photo slideshow for the right panel ── */
const SL_SLIDES = [
  {
    img:     'https://images.unsplash.com/photo-1586186438651-5ef4617e1985?w=1200&q=90',
    place:   'Sigiriya Rock Fortress',
    region:  'Central Province',
    quote:   'Rise above the clouds.',
  },
  {
    img:     'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1200&q=90',
    place:   'Mirissa Beach',
    region:  'Southern Province',
    quote:   'Where the ocean whispers.',
  },
  {
    img:     'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=1200&q=90',
    place:   'Ella Nine Arch Bridge',
    region:  'Uva Province',
    quote:   'Lost in the mist of time.',
  },
  {
    img:     'https://images.unsplash.com/photo-1549366021-9f761d450615?w=1200&q=90',
    place:   'Yala National Park',
    region:  'Southern Province',
    quote:   'Wild and free.',
  },
];

/* ── Floating particle canvas ── */
function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const c   = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    const pts = Array.from({ length: 40 }, () => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.1),
      o: Math.random() * 0.4 + 0.08,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      pts.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(186,230,253,${p.o})`;
        ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.y < -4) { p.y = c.height + 4; p.x = Math.random() * c.width; }
        if (p.x < -4) p.x = c.width + 4;
        if (p.x > c.width + 4) p.x = -4;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return (
    <canvas ref={ref} style={{
      position: 'absolute', inset: 0, width: '100%', height: '100%',
      pointerEvents: 'none', zIndex: 2,
    }} />
  );
}

/* ── Right panel — Sri Lanka photo slideshow ── */
function PhotoPanel() {
  const [idx, setIdx]   = useState(0);
  const [prev, setPrev] = useState(null);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setPrev(idx);
      setFade(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % SL_SLIDES.length);
        setFade(true);
        setPrev(null);
      }, 600);
    }, 5500);
    return () => clearInterval(t);
  }, [idx]);

  const slide = SL_SLIDES[idx];

  return (
    <div style={{ position: 'relative', height: '100%', overflow: 'hidden', background: '#04101E' }}>
      {/* Background image */}
      {SL_SLIDES.map((s, i) => (
        <div key={i} style={{
          position: 'absolute', inset: 0,
          opacity: i === idx ? (fade ? 1 : 0) : (i === prev ? 0 : 0),
          transition: 'opacity 1s ease',
          animation: i === idx && fade ? 'kenBurnsAuth 12s ease-in-out forwards' : 'none',
        }}>
          <img src={s.img} alt={s.place} style={{
            width: '100%', height: '100%', objectFit: 'cover',
          }} />
        </div>
      ))}

      {/* Overlays */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(to right, rgba(4,16,30,0.55) 0%, rgba(4,16,30,0.1) 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(to top, rgba(4,16,30,0.85) 0%, transparent 50%)',
      }} />

      {/* Top logo watermark */}
      <div style={{
        position: 'absolute', top: 32, right: 32, zIndex: 3,
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="16" height="16" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="13" fill="#1A6BB5"/>
            <path d="M14 6C10 6 7 9 7 13C7 18 14 22 14 22C14 22 21 18 21 13C21 9 18 6 14 6Z" fill="white" opacity="0.9"/>
            <circle cx="14" cy="13" r="3" fill="#1A6BB5"/>
          </svg>
        </div>
        <span style={{
          fontFamily: 'Cormorant Garamond, serif', fontSize: 16, fontWeight: 600,
          color: 'rgba(255,255,255,0.9)',
        }}>CeylonTours</span>
      </div>

      {/* Bottom caption */}
      <div style={{
        position: 'absolute', bottom: 40, left: 36, right: 36, zIndex: 3,
      }}>
        <p style={{
          fontFamily: 'Cormorant Garamond, serif', fontSize: 28,
          fontStyle: 'italic', fontWeight: 300, color: '#fff',
          lineHeight: 1.2, marginBottom: 14,
          textShadow: '0 2px 20px rgba(0,0,0,0.5)',
        }}>"{slide.quote}"</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%', background: '#38BDF8',
            animation: 'dotPulseAuth 2s ease-in-out infinite',
            display: 'inline-block', flexShrink: 0,
          }} />
          <span style={{
            fontFamily: 'Jost, sans-serif', fontSize: 12, fontWeight: 500,
            color: 'rgba(255,255,255,0.75)', letterSpacing: '0.06em',
          }}>{slide.place}</span>
          <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10 }}>·</span>
          <span style={{
            fontFamily: 'Jost, sans-serif', fontSize: 11,
            color: 'rgba(255,255,255,0.45)',
          }}>{slide.region}</span>
        </div>
      </div>

      {/* Slide dots */}
      <div style={{
        position: 'absolute', bottom: 40, right: 36, zIndex: 3,
        display: 'flex', flexDirection: 'column', gap: 6,
      }}>
        {SL_SLIDES.map((_, i) => (
          <div key={i} style={{
            width: 3, height: i === idx ? 22 : 10,
            borderRadius: 2, background: i === idx ? '#38BDF8' : 'rgba(255,255,255,0.25)',
            transition: 'all 0.4s ease',
          }} />
        ))}
      </div>

      <style>{`
        @keyframes kenBurnsAuth { from{transform:scale(1)} to{transform:scale(1.07)} }
        @keyframes dotPulseAuth { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.3;transform:scale(.5)} }
      `}</style>
    </div>
  );
}

/* ── Input field component ── */
function AuthInput({ label, type = 'text', value, onChange, placeholder, error, icon, autoComplete }) {
  const [focused, setFocused] = useState(false);
  const [showPw,  setShowPw]  = useState(false);
  const isPassword = type === 'password';

  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{
        display: 'block', fontFamily: 'Jost, sans-serif',
        fontSize: 11, fontWeight: 500, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)',
        marginBottom: 8,
      }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        {/* Left icon */}
        {icon && (
          <span style={{
            position: 'absolute', left: 14, top: '50%',
            transform: 'translateY(-50%)', fontSize: 15,
            pointerEvents: 'none', opacity: 0.5,
          }}>{icon}</span>
        )}
        <input
          type={isPassword && showPw ? 'text' : type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: '100%',
            padding: icon ? '13px 44px 13px 42px' : '13px 44px 13px 16px',
            background: focused
              ? 'rgba(255,255,255,0.08)'
              : 'rgba(255,255,255,0.04)',
            border: `1px solid ${
              error   ? 'rgba(248,113,113,0.6)' :
              focused ? 'rgba(56,189,248,0.5)' :
                        'rgba(255,255,255,0.1)'
            }`,
            borderRadius: 10,
            color: '#fff',
            fontSize: 14,
            fontFamily: 'Jost, sans-serif',
            fontWeight: 300,
            outline: 'none',
            boxSizing: 'border-box',
            transition: 'all 0.25s ease',
            boxShadow: focused ? '0 0 0 3px rgba(56,189,248,0.1)' : 'none',
          }}
        />
        {/* Show/hide password toggle */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPw(v => !v)}
            style={{
              position: 'absolute', right: 13, top: '50%',
              transform: 'translateY(-50%)',
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 14, opacity: 0.4, padding: 2,
              color: '#fff', transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={e => e.currentTarget.style.opacity = '0.4'}
          >
            {showPw ? '🙈' : '👁️'}
          </button>
        )}
      </div>
      {error && (
        <p style={{
          fontFamily: 'Jost, sans-serif', fontSize: 11,
          color: 'rgba(248,113,113,0.9)', marginTop: 5,
          display: 'flex', alignItems: 'center', gap: 4,
        }}>
          ⚠ {error}
        </p>
      )}
    </div>
  );
}

/* ── Submit button ── */
function AuthButton({ loading, children }) {
  return (
    <button
      type="submit"
      disabled={loading}
      style={{
        width: '100%',
        padding: '14px',
        background: loading
          ? 'rgba(56,189,248,0.3)'
          : 'linear-gradient(135deg, #1A6BB5 0%, #0D9488 100%)',
        border: 'none',
        borderRadius: 10,
        color: '#fff',
        fontSize: 13,
        fontFamily: 'Jost, sans-serif',
        fontWeight: 600,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        cursor: loading ? 'not-allowed' : 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        boxShadow: loading ? 'none' : '0 8px 24px rgba(26,107,181,0.4)',
      }}
      onMouseEnter={e => {
        if (!loading) {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 14px 36px rgba(26,107,181,0.5)';
        }
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = loading ? 'none' : '0 8px 24px rgba(26,107,181,0.4)';
      }}
    >
      {loading ? (
        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <span style={{
            width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)',
            borderTopColor: '#fff', borderRadius: '50%',
            animation: 'spinAuth 0.7s linear infinite', display: 'inline-block',
          }} />
          Please wait...
        </span>
      ) : children}
    </button>
  );
}

/* ── Left panel wrapper — glass dark form panel ── */
function FormPanel({ children, animate }) {
  return (
    <div style={{
      position: 'relative',
      background: 'linear-gradient(145deg, #04101E 0%, #061826 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '48px 52px',
      overflowY: 'auto',
      overflowX: 'hidden',
    }}>
      <ParticleCanvas />

      {/* Ambient orbs */}
      <div style={{
        position: 'absolute', top: -120, left: -80,
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(56,189,248,0.07), transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
        animation: 'orbFloat1Auth 9s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', bottom: -100, right: -60,
        width: 350, height: 350, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(13,148,136,0.07), transparent 70%)',
        filter: 'blur(50px)', pointerEvents: 'none',
        animation: 'orbFloat2Auth 12s ease-in-out infinite',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 3,
        opacity: animate ? 1 : 0,
        transform: animate ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)',
      }}>
        {children}
      </div>

      <style>{`
        @keyframes orbFloat1Auth { 0%,100%{transform:translate(0,0)} 50%{transform:translate(20px,-15px)} }
        @keyframes orbFloat2Auth { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-15px,20px)} }
        @keyframes spinAuth { to{transform:rotate(360deg)} }
        @keyframes checkAnim { 0%{transform:scale(0) rotate(-45deg);opacity:0} 60%{transform:scale(1.2) rotate(-45deg)} 100%{transform:scale(1) rotate(0);opacity:1} }
        @media(max-width:768px) {
          .auth-split { grid-template-columns: 1fr !important; }
          .auth-photo  { display: none !important; }
        }
      `}</style>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   LOGIN PAGE
══════════════════════════════════════════════════════════ */
export function LoginPage() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [errors,   setErrors]   = useState({});
  const [loading,  setLoading]  = useState(false);
  const [apiError, setApiError] = useState('');
  const [animate,  setAnimate]  = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 80);
    return () => clearTimeout(t);
  }, []);

  const validate = () => {
    const e = {};
    if (!email)                         e.email    = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email  = 'Enter a valid email address';
    if (!password)                      e.password = 'Password is required';
    else if (password.length < 8)       e.password = 'Password must be at least 8 characters';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setApiError('');
    setLoading(true);

    try {
      const res  = await fetch(`${API}/api/auth/login`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email: email.toLowerCase().trim(), password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setApiError(data.message || 'Login failed. Please try again.');
        return;
      }

      // Save token + user to localStorage
      localStorage.setItem('ct_token', data.token);
      localStorage.setItem('ct_user',  JSON.stringify(data.user));

      // Redirect to dashboard
      window.location.hash = '#/dashboard';

    } catch (err) {
      setApiError('Cannot connect to server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }} className="auth-split">

      {/* LEFT — form */}
      <FormPanel animate={animate}>

        {/* Back link */}
        <a href="#/" style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          fontFamily: 'Jost, sans-serif', fontSize: 12,
          color: 'rgba(255,255,255,0.35)', textDecoration: 'none',
          marginBottom: 40, transition: 'color 0.2s',
          opacity: animate ? 1 : 0,
          transition: 'all 0.5s ease',
        }}
          onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}
        >
          ← Back to home
        </a>

        {/* Eyebrow */}
        <p style={{
          fontFamily: 'Jost, sans-serif', fontSize: 10, fontWeight: 600,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: '#38BDF8', marginBottom: 12,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ width: 20, height: 1, background: 'currentColor', display: 'inline-block' }} />
          Welcome back
        </p>

        {/* Heading */}
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(32px, 4vw, 46px)',
          fontWeight: 600, color: '#fff',
          letterSpacing: '-0.02em', lineHeight: 1.1,
          marginBottom: 8,
        }}>
          Sign in to<br />
          <em style={{
            fontStyle: 'italic', fontWeight: 300,
            background: 'linear-gradient(90deg, #BAE6FD, #38BDF8)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>your adventure</em>
        </h1>

        <p style={{
          fontFamily: 'Jost, sans-serif', fontSize: 13, fontWeight: 300,
          color: 'rgba(255,255,255,0.45)', marginBottom: 36, lineHeight: 1.7,
        }}>
          Access your bookings, saved trips and personalised AI itineraries.
        </p>

        {/* API error */}
        {apiError && (
          <div style={{
            background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)',
            borderRadius: 10, padding: '12px 16px', marginBottom: 20,
            display: 'flex', gap: 10, alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: 14, flexShrink: 0 }}>⚠️</span>
            <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 13, color: 'rgba(248,113,113,0.9)', lineHeight: 1.5 }}>
              {apiError}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <AuthInput
            label="Email address"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
            error={errors.email}
            icon="✉️"
            autoComplete="email"
          />
          <AuthInput
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="Min. 8 characters"
            error={errors.password}
            icon="🔒"
            autoComplete="current-password"
          />

          {/* Forgot password */}
          <div style={{ textAlign: 'right', marginTop: -10, marginBottom: 24 }}>
            <a href="#/forgot-password" style={{
              fontFamily: 'Jost, sans-serif', fontSize: 12,
              color: '#38BDF8', textDecoration: 'none', opacity: 0.8,
              transition: 'opacity 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = '1'}
              onMouseLeave={e => e.currentTarget.style.opacity = '0.8'}
            >
              Forgot password?
            </a>
          </div>

          <AuthButton loading={loading}>
            Sign In  →
          </AuthButton>
        </form>

        {/* Divider */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0',
        }}>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
          <span style={{ fontFamily: 'Jost, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.25)' }}>
            or continue with
          </span>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
        </div>

        {/* Social login buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 28 }}>
          {[
            { icon: '🔵', label: 'Google'   },
            { icon: '📘', label: 'Facebook' },
          ].map(s => (
            <button key={s.label} type="button" style={{
              padding: '11px', borderRadius: 10,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.6)',
              fontFamily: 'Jost, sans-serif', fontSize: 13,
              cursor: 'pointer', display: 'flex',
              alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
            >
              <span style={{ fontSize: 14 }}>{s.icon}</span> {s.label}
            </button>
          ))}
        </div>

        {/* Switch to register */}
        <p style={{
          fontFamily: 'Jost, sans-serif', fontSize: 13, fontWeight: 300,
          color: 'rgba(255,255,255,0.35)', textAlign: 'center',
        }}>
          Don't have an account?{' '}
          <a href="#/register" style={{
            color: '#38BDF8', textDecoration: 'none', fontWeight: 500,
            transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Create one free →
          </a>
        </p>

        {/* Trust strip */}
        <div style={{
          marginTop: 32, paddingTop: 20,
          borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
        }}>
          {['🔒 Secure login', '🌴 12,400+ travellers', '⭐ 4.9 rated'].map(t => (
            <span key={t} style={{
              fontFamily: 'Jost, sans-serif', fontSize: 11, fontWeight: 400,
              color: 'rgba(255,255,255,0.25)',
            }}>{t}</span>
          ))}
        </div>
      </FormPanel>

      {/* RIGHT — photo */}
      <div className="auth-photo" style={{ height: '100vh', position: 'sticky', top: 0 }}>
        <PhotoPanel />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   REGISTER PAGE
══════════════════════════════════════════════════════════ */
export function RegisterPage() {
  const [step,      setStep]      = useState(1); // 1=details, 2=password, 3=success
  const [name,      setName]      = useState('');
  const [email,     setEmail]     = useState('');
  const [country,   setCountry]   = useState('');
  const [password,  setPassword]  = useState('');
  const [confirm,   setConfirm]   = useState('');
  const [agree,     setAgree]     = useState(false);
  const [errors,    setErrors]    = useState({});
  const [loading,   setLoading]   = useState(false);
  const [apiError,  setApiError]  = useState('');
  const [animate,   setAnimate]   = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Password strength
  const strength = (() => {
    if (!password) return 0;
    let s = 0;
    if (password.length >= 8)          s++;
    if (/[A-Z]/.test(password))        s++;
    if (/[0-9]/.test(password))        s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  })();
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength];
  const strengthColor = ['', '#F87171', '#FBBF24', '#34D399', '#38BDF8'][strength];

  const validateStep1 = () => {
    const e = {};
    if (!name.trim() || name.trim().length < 2) e.name  = 'Enter your full name';
    if (!email)                                  e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email))        e.email = 'Enter a valid email';
    return e;
  };

  const validateStep2 = () => {
    const e = {};
    if (!password)               e.password = 'Password is required';
    else if (password.length < 8) e.password = 'Minimum 8 characters';
    if (password !== confirm)    e.confirm  = 'Passwords do not match';
    if (!agree)                  e.agree    = 'You must agree to the terms';
    return e;
  };

  const handleStep1 = (e) => {
    e.preventDefault();
    const errs = validateStep1();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStep(2);
  };

  const handleStep2 = async (e) => {
    e.preventDefault();
    const errs = validateStep2();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setApiError('');
    setLoading(true);

    try {
      const res  = await fetch(`${API}/api/auth/register`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          name:     name.trim(),
          email:    email.toLowerCase().trim(),
          password,
          country:  country || '',
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setApiError(data.message || 'Registration failed. Please try again.');
        return;
      }

      // Save token + user
      localStorage.setItem('ct_token', data.token);
      localStorage.setItem('ct_user',  JSON.stringify(data.user));

      setStep(3);

    } catch (err) {
      setApiError('Cannot connect to server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }} className="auth-split">

      {/* LEFT — form */}
      <FormPanel animate={animate}>

        {/* Back link */}
        <a href="#/" style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          fontFamily: 'Jost, sans-serif', fontSize: 12,
          color: 'rgba(255,255,255,0.35)', textDecoration: 'none',
          marginBottom: 36, transition: 'color 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}
        >
          ← Back to home
        </a>

        {/* ── Step 3: Success ── */}
        {step === 3 ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'linear-gradient(135deg, #0D9488, #38BDF8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 24px', fontSize: 32,
              animation: 'checkAnim 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
              boxShadow: '0 12px 40px rgba(13,148,136,0.4)',
            }}>
              🎉
            </div>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif', fontSize: 34,
              fontWeight: 600, color: '#fff', marginBottom: 12, letterSpacing: '-0.01em',
            }}>
              Welcome to CeylonTours!
            </h2>
            <p style={{
              fontFamily: 'Jost, sans-serif', fontSize: 14, fontWeight: 300,
              color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: 32,
            }}>
              Your account is ready. Start planning your dream Sri Lanka adventure with our AI planner.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a href="#/planner" style={{
                display: 'block', padding: '14px',
                background: 'linear-gradient(135deg, #1A6BB5, #0D9488)',
                color: '#fff', borderRadius: 10, textDecoration: 'none',
                fontFamily: 'Jost, sans-serif', fontSize: 13, fontWeight: 600,
                letterSpacing: '0.08em', textAlign: 'center',
                boxShadow: '0 8px 24px rgba(26,107,181,0.4)',
              }}>
                ✨  Plan My Trip With AI
              </a>
              <a href="#/dashboard" style={{
                display: 'block', padding: '13px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.6)', borderRadius: 10, textDecoration: 'none',
                fontFamily: 'Jost, sans-serif', fontSize: 13, textAlign: 'center',
              }}>
                Go to Dashboard
              </a>
            </div>
          </div>
        ) : (
          <>
            {/* Eyebrow */}
            <p style={{
              fontFamily: 'Jost, sans-serif', fontSize: 10, fontWeight: 600,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: '#6EE7B7', marginBottom: 12,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ width: 20, height: 1, background: 'currentColor', display: 'inline-block' }} />
              Create account
            </p>

            <h1 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(30px, 4vw, 44px)',
              fontWeight: 600, color: '#fff',
              letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 8,
            }}>
              Start your Sri Lanka<br />
              <em style={{
                fontStyle: 'italic', fontWeight: 300,
                background: 'linear-gradient(90deg, #A7F3D0, #6EE7B7)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>journey today</em>
            </h1>

            <p style={{
              fontFamily: 'Jost, sans-serif', fontSize: 13, fontWeight: 300,
              color: 'rgba(255,255,255,0.4)', marginBottom: 28, lineHeight: 1.7,
            }}>
              Free account · No credit card required · AI trip planner included
            </p>

            {/* Step indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
              {[1, 2].map(s => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: '50%',
                    background: s < step  ? '#0D9488' :
                                s === step ? 'rgba(56,189,248,0.2)' :
                                             'rgba(255,255,255,0.06)',
                    border: s === step ? '1.5px solid #38BDF8' : '1.5px solid transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontFamily: 'Jost, sans-serif', fontWeight: 600,
                    color: s < step  ? '#fff' :
                           s === step ? '#38BDF8' :
                                        'rgba(255,255,255,0.25)',
                    transition: 'all 0.35s ease',
                  }}>
                    {s < step ? '✓' : s}
                  </div>
                  <span style={{
                    fontFamily: 'Jost, sans-serif', fontSize: 11,
                    color: s === step ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.25)',
                  }}>
                    {s === 1 ? 'Your details' : 'Set password'}
                  </span>
                  {s < 2 && (
                    <div style={{
                      width: 24, height: 1,
                      background: step > s ? '#0D9488' : 'rgba(255,255,255,0.1)',
                      transition: 'background 0.35s ease',
                    }} />
                  )}
                </div>
              ))}
            </div>

            {/* API error */}
            {apiError && (
              <div style={{
                background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)',
                borderRadius: 10, padding: '12px 16px', marginBottom: 16,
                display: 'flex', gap: 10,
              }}>
                <span style={{ fontSize: 14, flexShrink: 0 }}>⚠️</span>
                <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 13, color: 'rgba(248,113,113,0.9)', lineHeight: 1.5 }}>
                  {apiError}
                </p>
              </div>
            )}

            {/* STEP 1 */}
            {step === 1 && (
              <form onSubmit={handleStep1} noValidate>
                <AuthInput label="Full name"    type="text"  value={name}    onChange={setName}    placeholder="e.g. John Smith"     error={errors.name}  icon="👤" autoComplete="name" />
                <AuthInput label="Email address" type="email" value={email}   onChange={setEmail}   placeholder="you@example.com"     error={errors.email} icon="✉️" autoComplete="email" />
                <AuthInput label="Country (optional)" type="text" value={country} onChange={setCountry} placeholder="e.g. United Kingdom" icon="🌍" autoComplete="country" />
                <AuthButton loading={false}>Continue →</AuthButton>
              </form>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <form onSubmit={handleStep2} noValidate>
                <AuthInput label="Password"        type="password" value={password} onChange={setPassword} placeholder="Min. 8 characters" error={errors.password} icon="🔒" autoComplete="new-password" />

                {/* Password strength meter */}
                {password && (
                  <div style={{ marginTop: -12, marginBottom: 18 }}>
                    <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                      {[1,2,3,4].map(i => (
                        <div key={i} style={{
                          flex: 1, height: 3, borderRadius: 2,
                          background: i <= strength ? strengthColor : 'rgba(255,255,255,0.08)',
                          transition: 'background 0.3s ease',
                        }} />
                      ))}
                    </div>
                    <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 11, color: strengthColor }}>
                      {strengthLabel} password
                    </p>
                  </div>
                )}

                <AuthInput label="Confirm password" type="password" value={confirm}  onChange={setConfirm}  placeholder="Repeat your password" error={errors.confirm} icon="🔒" autoComplete="new-password" />

                {/* Terms */}
                <label style={{
                  display: 'flex', alignItems: 'flex-start', gap: 10,
                  marginBottom: 24, cursor: 'pointer',
                }}>
                  <div
                    onClick={() => setAgree(v => !v)}
                    style={{
                      width: 18, height: 18, borderRadius: 5, flexShrink: 0,
                      border: `1.5px solid ${errors.agree ? 'rgba(248,113,113,0.6)' : 'rgba(255,255,255,0.2)'}`,
                      background: agree ? '#0D9488' : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginTop: 1, transition: 'all 0.2s',
                      cursor: 'pointer',
                    }}
                  >
                    {agree && <span style={{ color: '#fff', fontSize: 11, fontWeight: 700 }}>✓</span>}
                  </div>
                  <span style={{ fontFamily: 'Jost, sans-serif', fontSize: 12, fontWeight: 300, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>
                    I agree to the{' '}
                    <a href="#/terms" style={{ color: '#38BDF8', textDecoration: 'none' }}>Terms of Service</a>
                    {' '}and{' '}
                    <a href="#/privacy" style={{ color: '#38BDF8', textDecoration: 'none' }}>Privacy Policy</a>
                  </span>
                </label>
                {errors.agree && <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 11, color: 'rgba(248,113,113,0.9)', marginTop: -18, marginBottom: 14 }}>⚠ {errors.agree}</p>}

                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="button" onClick={() => { setStep(1); setApiError(''); }} style={{
                    flex: '0 0 auto', padding: '14px 20px', borderRadius: 10,
                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                    color: 'rgba(255,255,255,0.5)', fontFamily: 'Jost, sans-serif',
                    fontSize: 13, cursor: 'pointer', transition: 'all 0.2s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                  >
                    ← Back
                  </button>
                  <div style={{ flex: 1 }}>
                    <AuthButton loading={loading}>Create Account</AuthButton>
                  </div>
                </div>
              </form>
            )}

            {/* Switch to login */}
            <p style={{
              fontFamily: 'Jost, sans-serif', fontSize: 13, fontWeight: 300,
              color: 'rgba(255,255,255,0.35)', textAlign: 'center', marginTop: 24,
            }}>
              Already have an account?{' '}
              <a href="#/login" style={{ color: '#6EE7B7', textDecoration: 'none', fontWeight: 500 }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                Sign in →
              </a>
            </p>
          </>
        )}
      </FormPanel>

      {/* RIGHT — photo */}
      <div className="auth-photo" style={{ height: '100vh', position: 'sticky', top: 0 }}>
        <PhotoPanel />
      </div>
    </div>
  );
}