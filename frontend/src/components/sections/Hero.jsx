// ============================================================
// CEYLON TOURS — Hero v3  (src/components/sections/Hero.jsx)
// Design: Luxury editorial split-panel — full cinematic immersion
// ============================================================

import { useState, useEffect, useRef, useCallback } from 'react';

/* ── Google Fonts ── */
if (!document.getElementById('hero-fonts')) {
  const l = document.createElement('link');
  l.id = 'hero-fonts'; l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Jost:wght@200;300;400;500&display=swap';
  document.head.appendChild(l);
}

/* ── Slides — real Sri Lanka photography ── */
const SLIDES = [
  {
    id: 0,
    img: 'https://images.unsplash.com/photo-1586186438651-5ef4617e1985?w=1800&q=90',
    place: 'Sigiriya',
    region: 'Central Province',
    label: 'UNESCO World Heritage',
    word: 'Ancient',
    lines: ['Discover the', 'Eighth Wonder'],
    color: '#D4A853',
  },
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1800&q=90',
    place: 'Mirissa',
    region: 'Southern Province',
    label: 'Whale Watching Capital',
    word: 'Pristine',
    lines: ['Turquoise Seas &', 'Golden Shores'],
    color: '#4FACDE',
  },
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=1800&q=90',
    place: 'Ella',
    region: 'Uva Province',
    label: 'Tea Country Magic',
    word: 'Mystical',
    lines: ['Mist, Mountains', '& Tea Gardens'],
    color: '#6BBF8E',
  },
  {
    id: 3,
    img: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=1800&q=90',
    place: 'Yala',
    region: 'Southern Province',
    label: 'Leopard Safari Capital',
    word: 'Wild',
    lines: ['Safari at the', 'Edge of Wild'],
    color: '#E8A455',
  },
  {
    id: 4,
    img: 'https://images.unsplash.com/photo-1583392254049-e54e77f69af0?w=1800&q=90',
    place: 'Kandy',
    region: 'Central Province',
    label: 'Last Royal Capital',
    word: 'Sacred',
    lines: ['2,000 Years of', 'Living History'],
    color: '#C47EBE',
  },
];

/* ── Floating particles config ── */
const PARTICLE_COUNT = 55;

export default function Hero() {
  const [idx, setIdx]         = useState(0);
  const [nextIdx, setNextIdx] = useState(null);
  const [phase, setPhase]     = useState('idle'); // 'idle' | 'exit' | 'enter'
  const [textIn, setTextIn]   = useState(false);
  const [booted, setBooted]   = useState(false);
  const [mouseX, setMouseX]   = useState(0.5);
  const [mouseY, setMouseY]   = useState(0.5);

  const canvasRef  = useRef(null);
  const rafRef     = useRef(null);
  const timerRef   = useRef(null);
  const transRef   = useRef(false);

  const slide = SLIDES[idx];
  const next  = nextIdx !== null ? SLIDES[nextIdx] : null;

  /* Boot */
  useEffect(() => {
    setTimeout(() => { setBooted(true); setTimeout(() => setTextIn(true), 200); }, 100);
  }, []);

  /* Canvas particles */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const pts = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(Math.random() * 0.4 + 0.1),
      o: Math.random() * 0.55 + 0.08,
      hue: Math.random() > 0.6 ? 210 : Math.random() > 0.5 ? 180 : 45,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},75%,75%,${p.o})`;
        ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.y < -5) { p.y = canvas.height + 5; p.x = Math.random() * canvas.width; }
        if (p.x < -5) p.x = canvas.width + 5;
        if (p.x > canvas.width + 5) p.x = -5;
      });
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener('resize', resize); };
  }, []);

  /* Mouse parallax */
  useEffect(() => {
    const h = e => { setMouseX(e.clientX / window.innerWidth); setMouseY(e.clientY / window.innerHeight); };
    window.addEventListener('mousemove', h, { passive: true });
    return () => window.removeEventListener('mousemove', h);
  }, []);

  /* Slide transition */
  const goTo = useCallback((to) => {
    if (transRef.current || to === idx) return;
    transRef.current = true;
    clearInterval(timerRef.current);

    setTextIn(false);
    setNextIdx(to);
    setPhase('exit');

    setTimeout(() => {
      setIdx(to);
      setNextIdx(null);
      setPhase('enter');
      setTimeout(() => {
        setPhase('idle');
        setTextIn(true);
        transRef.current = false;
      }, 900);
    }, 700);
  }, [idx]);

  /* Auto advance */
  useEffect(() => {
    timerRef.current = setInterval(() => goTo((idx + 1) % SLIDES.length), 6500);
    return () => clearInterval(timerRef.current);
  }, [idx, goTo]);

  const px = (mouseX - 0.5) * 22;
  const py = (mouseY - 0.5) * 14;
  const accentColor = slide.color;

  return (
    <section style={S.section}>

      {/* ══ BACKGROUND IMAGE LAYER ══ */}
      <div style={S.bgWrap}>
        {/* Outgoing slide */}
        {phase === 'exit' && next && (
          <div key={`out-${idx}`} style={{
            ...S.bgSlide,
            opacity: 0,
            transform: 'scale(1.06)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}>
            <img src={slide.img} alt="" style={{
              ...S.bgImg,
              transform: `translate(${px}px,${py}px) scale(1.1)`,
            }} />
          </div>
        )}

        {/* Active slide */}
        <div key={`in-${idx}`} style={{
          ...S.bgSlide,
          opacity: phase === 'enter' ? 0 : 1,
          transition: phase === 'enter' ? 'opacity 0.9s ease' : 'none',
          animation: phase === 'idle' ? 'kenBurns 8s ease-in-out forwards' : 'none',
        }}>
          <img src={slide.img} alt={slide.place} style={{
            ...S.bgImg,
            transform: `translate(${px}px,${py}px) scale(1.1)`,
            transition: 'transform 0.15s linear',
          }} />
        </div>
      </div>

      {/* ══ OVERLAYS ══ */}
      <div style={S.overlayDark} />
      <div style={{
        ...S.overlayAccent,
        background: `radial-gradient(ellipse 55% 70% at 0% 50%, ${accentColor}22 0%, transparent 70%)`,
        transition: 'background 1.2s ease',
      }} />
      <div style={S.overlayRight} />
      <div style={S.overlayBottom} />

      {/* ══ NOISE TEXTURE ══ */}
      <div style={S.noise} />

      {/* ══ PARTICLE CANVAS ══ */}
      <canvas ref={canvasRef} style={S.canvas} aria-hidden />

      {/* ══ DECORATIVE LINES ══ */}
      <div style={S.lineLeft} />
      <div style={{ ...S.lineLeft, left: 56, opacity: 0.04 }} />

      {/* ══ MAIN CONTENT ══ */}
      <div style={S.content}>

        {/* ── Left panel ── */}
        <div style={S.leftPanel}>

          {/* Award badge */}
          <div style={{
            ...S.badge,
            opacity: textIn ? 1 : 0,
            transform: textIn ? 'translateX(0)' : 'translateX(-30px)',
            transition: 'all 0.75s cubic-bezier(0.16,1,0.3,1) 0ms',
          }}>
            <span style={{ ...S.badgeDot, background: accentColor, boxShadow: `0 0 8px ${accentColor}80`, transition: 'all 0.8s' }} />
            <span style={S.badgeText}>Pearl of the Indian Ocean</span>
            <span style={{ ...S.badgeSep }} />
            <span style={{ ...S.badgePlace, color: accentColor, transition: 'color 0.8s' }}>{slide.label}</span>
          </div>

          {/* Big headline */}
          <div style={S.headlineWrap}>
            {slide.lines.map((line, li) => (
              <div key={`${idx}-${li}`} style={{ overflow: 'hidden', display: 'block' }}>
                <h1 style={{
                  ...S.headline,
                  opacity: textIn ? 1 : 0,
                  transform: textIn ? 'translateY(0)' : 'translateY(105%)',
                  transition: `opacity 0.85s cubic-bezier(0.16,1,0.3,1) ${80 + li * 110}ms, transform 0.85s cubic-bezier(0.16,1,0.3,1) ${80 + li * 110}ms`,
                }}>
                  {line}
                </h1>
              </div>
            ))}
            {/* Accent italic line */}
            <div style={{ overflow: 'hidden' }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, Georgia, serif',
                fontSize: 'clamp(44px, 7vw, 82px)',
                fontWeight: 300,
                fontStyle: 'italic',
                lineHeight: 1.05,
                letterSpacing: '-0.01em',
                color: accentColor,
                transition: 'color 0.9s ease',
                opacity: textIn ? 1 : 0,
                transform: textIn ? 'translateY(0)' : 'translateY(105%)',
                transitionProperty: 'opacity, transform, color',
                transitionDuration: '0.85s, 0.85s, 0.9s',
                transitionDelay: '300ms, 300ms, 0ms',
                transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
              }}>
                of Sri Lanka
              </div>
            </div>
          </div>

          {/* Divider line */}
          <div style={{
            ...S.divider,
            width: textIn ? 72 : 0,
            background: accentColor,
            boxShadow: `0 0 12px ${accentColor}60`,
            transition: 'width 0.9s cubic-bezier(0.16,1,0.3,1) 500ms, background 0.9s ease, box-shadow 0.9s ease',
          }} />

          {/* Sub */}
          <p style={{
            ...S.sub,
            opacity: textIn ? 1 : 0,
            transform: textIn ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1) 560ms',
          }}>
            AI-crafted itineraries personalised to your budget, interests and travel style.
            Experience paradise — planned perfectly.
          </p>

          {/* CTA row */}
          <div style={{
            ...S.ctaRow,
            opacity: textIn ? 1 : 0,
            transform: textIn ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1) 680ms',
          }}>
            <CtaBtn href="#/planner" accent={accentColor} primary>
              ✦ Plan My Trip With AI
            </CtaBtn>
            <CtaBtn href="#/destinations">
              Explore Destinations →
            </CtaBtn>
          </div>

          {/* Trust strip */}
          <div style={{
            ...S.trust,
            opacity: textIn ? 1 : 0,
            transition: 'opacity 0.8s ease 800ms',
          }}>
            <div style={S.avatarStack}>
              {['S','K','Y','A','P'].map((a, i) => (
                <div key={a} style={{
                  ...S.avatar,
                  background: `linear-gradient(135deg, ${['#1A6BB5','#0D9488','#7C3AED','#D97706','#DC2626'][i]}, ${['#0D9488','#1A6BB5','#DB2777','#059669','#7C3AED'][i]})`,
                  zIndex: 5 - i,
                }}>{a}</div>
              ))}
            </div>
            <div style={S.trustText}>
              <div style={S.stars}>★★★★★</div>
              <div style={S.trustLabel}><strong>12,400+</strong> travellers from 60+ countries</div>
            </div>
          </div>
        </div>

        {/* ── Right panel — vertical photo strip ── */}
        <div style={{
          ...S.rightPanel,
          opacity: booted ? 1 : 0,
          transform: booted ? 'translateX(0)' : 'translateX(80px)',
          transition: 'all 1s cubic-bezier(0.16,1,0.3,1) 400ms',
        }}>
          {/* Featured photo card */}
          <div style={S.photoCard}>
            <img src={slide.img} alt={slide.place} style={{
              ...S.photoCardImg,
              transition: 'opacity 0.9s ease',
            }} />
            <div style={S.photoCardOverlay} />
            {/* Location pill */}
            <div style={S.photoCardBadge}>
              <span style={{ ...S.locDot, background: accentColor, transition: 'background 0.8s' }} />
              <span style={S.locText}>{slide.place}</span>
              <span style={S.locRegion}>{slide.region}</span>
            </div>
            {/* Corner accent */}
            <div style={{ ...S.cornerAccent, borderColor: accentColor, transition: 'border-color 0.8s' }} />
          </div>

          {/* Thumb strip */}
          <div style={S.thumbStrip}>
            {SLIDES.map((s, i) => (
              <button key={s.id} onClick={() => goTo(i)}
                style={{
                  ...S.thumb,
                  opacity: i === idx ? 1 : 0.45,
                  transform: i === idx ? 'scale(1.05)' : 'scale(1)',
                  outline: i === idx ? `2px solid ${accentColor}` : '2px solid transparent',
                  outlineOffset: 2,
                  transition: 'all 0.35s cubic-bezier(0.16,1,0.3,1)',
                }}
                aria-label={`Go to ${s.place}`}
              >
                <img src={s.img} alt={s.place} style={S.thumbImg} />
                {i === idx && (
                  <div style={{ ...S.thumbActive, background: accentColor, transition: 'background 0.8s' }} />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ══ BOTTOM BAR — stats ══ */}
      <div style={{
        ...S.statsBar,
        opacity: booted ? 1 : 0,
        transform: booted ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.9s cubic-bezier(0.16,1,0.3,1) 900ms',
      }}>
        {[
          { n: '200+',    l: 'Destinations' },
          { n: '12,400+', l: 'Travellers'   },
          { n: '4.9 ★',   l: 'Rating'       },
          { n: '48+',     l: 'Packages'     },
        ].map((s, i) => (
          <div key={s.l} style={{
            ...S.statItem,
            borderRight: i < 3 ? '1px solid rgba(255,255,255,0.08)' : 'none',
          }}>
            <strong style={S.statNum}>{s.n}</strong>
            <span style={S.statLabel}>{s.l}</span>
          </div>
        ))}
      </div>

      {/* ══ SLIDE COUNTER ══ */}
      <div style={{
        ...S.counter,
        opacity: booted ? 1 : 0,
        transition: 'opacity 0.6s ease 1s',
      }}>
        <span style={{ ...S.counterCurrent, color: accentColor, transition: 'color 0.8s' }}>
          {String(idx + 1).padStart(2, '0')}
        </span>
        <div style={S.counterTrack}>
          <div style={{
            ...S.counterFill,
            width: `${((idx + 1) / SLIDES.length) * 100}%`,
            background: accentColor,
            transition: 'width 0.5s ease, background 0.8s ease',
          }} />
        </div>
        <span style={S.counterTotal}>{String(SLIDES.length).padStart(2, '0')}</span>
      </div>

      {/* ══ SCROLL CUE ══ */}
      <div style={{
        ...S.scrollCue,
        opacity: booted ? 0.6 : 0,
        transition: 'opacity 0.6s ease 1.2s',
      }}>
        <div style={S.scrollLine} />
        <span style={S.scrollLabel}>scroll</span>
      </div>

      {/* ══ WAVE ══ */}
      <div style={S.wave} aria-hidden>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" style={{ display:'block', width:'100%', height:80 }}>
          <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80Z" fill="white" />
        </svg>
      </div>

      {/* ══ CSS ══ */}
      <style>{`
        @keyframes kenBurns {
          0%   { transform: scale(1.0);  }
          100% { transform: scale(1.08); }
        }
        @keyframes scrollBob {
          0%,100% { transform: translateY(0) scaleY(1); opacity:1; }
          80%      { transform: translateY(22px) scaleY(0.5); opacity:0; }
        }
        @media (max-width: 900px) {
          .hero-right  { display: none !important; }
          .hero-content { padding: 0 24px !important; }
          .hero-stats { display: none !important; }
          .hero-counter { display: none !important; }
        }
        @media (max-width: 600px) {
          .hero-badge { display: none !important; }
        }
      `}</style>
    </section>
  );
}

/* ── CTA Button ── */
function CtaBtn({ href, children, primary, accent }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: primary ? '15px 36px' : '14px 28px',
        fontFamily: 'Jost, sans-serif',
        fontSize: 13, fontWeight: 500, letterSpacing: '0.12em',
        textTransform: 'uppercase', textDecoration: 'none',
        borderRadius: 2,
        background: primary
          ? (hov ? 'rgba(255,255,255,0.95)' : '#fff')
          : 'transparent',
        color: primary ? '#0A1628' : '#fff',
        border: primary ? 'none' : '1px solid rgba(255,255,255,0.35)',
        boxShadow: primary
          ? (hov ? `0 12px 40px ${accent}50, 0 4px 16px rgba(0,0,0,0.2)` : '0 4px 20px rgba(255,255,255,0.15)')
          : 'none',
        transform: hov ? 'translateY(-2px)' : 'translateY(0)',
        backdropFilter: primary ? 'none' : 'blur(8px)',
        transition: 'all 0.25s cubic-bezier(0.16,1,0.3,1)',
        whiteSpace: 'nowrap',
      }}
    >{children}</a>
  );
}

/* ── Styles object ── */
const S = {
  section: {
    position: 'relative',
    height: '100vh',
    minHeight: 680,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    background: '#04101E',
  },
  bgWrap: {
    position: 'absolute', inset: 0, zIndex: 0,
  },
  bgSlide: {
    position: 'absolute', inset: '-5%',
    width: '110%', height: '110%',
  },
  bgImg: {
    width: '100%', height: '100%',
    objectFit: 'cover', objectPosition: 'center',
    willChange: 'transform',
  },
  overlayDark: {
    position: 'absolute', inset: 0, zIndex: 1,
    background: 'linear-gradient(105deg, rgba(4,16,30,0.88) 0%, rgba(4,16,30,0.55) 45%, rgba(4,16,30,0.35) 100%)',
  },
  overlayAccent: {
    position: 'absolute', inset: 0, zIndex: 2,
    pointerEvents: 'none',
  },
  overlayRight: {
    position: 'absolute', inset: 0, zIndex: 1,
    background: 'linear-gradient(to left, rgba(4,16,30,0.6) 0%, transparent 50%)',
  },
  overlayBottom: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: 220, zIndex: 2,
    background: 'linear-gradient(to top, rgba(4,16,30,0.7) 0%, transparent 100%)',
  },
  noise: {
    position: 'absolute', inset: 0, zIndex: 3,
    opacity: 0.025, pointerEvents: 'none',
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'repeat',
    backgroundSize: '128px 128px',
  },
  canvas: {
    position: 'absolute', inset: 0, zIndex: 4,
    width: '100%', height: '100%', pointerEvents: 'none',
  },
  lineLeft: {
    position: 'absolute', left: 36, top: '15%', bottom: '15%',
    width: 1, zIndex: 5,
    background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.07) 30%, rgba(255,255,255,0.07) 70%, transparent)',
    pointerEvents: 'none',
  },
  content: {
    position: 'relative', zIndex: 10,
    flex: 1,
    display: 'grid',
    gridTemplateColumns: '1fr 420px',
    gap: 0,
    alignItems: 'center',
    maxWidth: 1360,
    width: '100%',
    margin: '0 auto',
    padding: '80px 64px 120px',
  },
  leftPanel: {
    display: 'flex', flexDirection: 'column',
    gap: 0,
  },
  badge: {
    display: 'inline-flex', alignItems: 'center', gap: 10,
    marginBottom: 28,
  },
  badgeDot: {
    width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
    animation: 'none',
  },
  badgeText: {
    fontFamily: 'Jost, sans-serif',
    fontSize: 10, fontWeight: 500, letterSpacing: '0.2em',
    textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)',
  },
  badgeSep: {
    width: 1, height: 12, background: 'rgba(255,255,255,0.2)',
    display: 'inline-block',
  },
  badgePlace: {
    fontFamily: 'Jost, sans-serif',
    fontSize: 10, fontWeight: 500, letterSpacing: '0.2em',
    textTransform: 'uppercase',
  },
  headlineWrap: { marginBottom: 20 },
  headline: {
    fontFamily: 'Cormorant Garamond, Georgia, serif',
    fontSize: 'clamp(46px, 7vw, 84px)',
    fontWeight: 600,
    lineHeight: 1.04,
    letterSpacing: '-0.025em',
    color: '#fff',
    display: 'block',
    willChange: 'transform, opacity',
  },
  divider: {
    height: 2, borderRadius: 2,
    marginBottom: 24,
  },
  sub: {
    fontFamily: 'Jost, sans-serif',
    fontSize: 'clamp(13px, 1.5vw, 16px)',
    fontWeight: 300,
    color: 'rgba(255,255,255,0.55)',
    lineHeight: 1.85,
    maxWidth: 440,
    marginBottom: 36,
  },
  ctaRow: {
    display: 'flex', gap: 12, flexWrap: 'wrap',
    marginBottom: 40,
  },
  trust: {
    display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap',
  },
  avatarStack: { display: 'flex' },
  avatar: {
    width: 34, height: 34, borderRadius: '50%',
    color: '#fff', fontSize: 11, fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: '2px solid rgba(255,255,255,0.4)',
    marginRight: -9, fontFamily: 'Jost, sans-serif',
    transition: 'transform 0.2s',
  },
  trustText: {
    display: 'flex', flexDirection: 'column',
    fontFamily: 'Jost, sans-serif',
    fontSize: 12, color: 'rgba(255,255,255,0.6)',
    marginLeft: 10, gap: 2,
  },
  stars: { color: '#FBBF24', fontSize: 11, letterSpacing: 2 },
  trustLabel: { color: 'rgba(255,255,255,0.6)' },

  /* Right panel */
  rightPanel: {
    display: 'flex', flexDirection: 'column', gap: 14,
    alignItems: 'flex-end',
  },
  photoCard: {
    position: 'relative',
    width: 340, height: 420,
    borderRadius: 4,
    overflow: 'hidden',
    boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
  },
  photoCardImg: {
    width: '100%', height: '100%', objectFit: 'cover',
  },
  photoCardOverlay: {
    position: 'absolute', inset: 0,
    background: 'linear-gradient(to top, rgba(4,16,30,0.8) 0%, transparent 50%)',
  },
  photoCardBadge: {
    position: 'absolute', bottom: 18, left: 18, right: 18,
    display: 'flex', alignItems: 'center', gap: 8,
    fontFamily: 'Jost, sans-serif',
  },
  locDot: {
    width: 7, height: 7, borderRadius: '50%', flexShrink: 0,
    animation: 'dotPulse 2.5s ease-in-out infinite',
  },
  locText: {
    fontSize: 15, fontWeight: 500, color: '#fff', letterSpacing: '0.03em',
  },
  locRegion: {
    fontSize: 11, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.08em',
  },
  cornerAccent: {
    position: 'absolute', top: 14, right: 14,
    width: 28, height: 28,
    border: '1.5px solid',
    borderBottom: 'none', borderLeft: 'none',
    borderRadius: '0 4px 0 0',
    opacity: 0.7,
  },
  thumbStrip: {
    display: 'flex', gap: 10,
  },
  thumb: {
    width: 62, height: 42,
    borderRadius: 3,
    overflow: 'hidden',
    cursor: 'pointer',
    background: 'none', border: 'none', padding: 0,
    position: 'relative', flexShrink: 0,
  },
  thumbImg: {
    width: '100%', height: '100%', objectFit: 'cover',
  },
  thumbActive: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: 3,
  },

  /* Stats bar */
  statsBar: {
    position: 'absolute', bottom: 68, left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 15,
    display: 'flex',
    background: 'rgba(255,255,255,0.06)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 60,
  },
  statItem: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    padding: '12px 28px', gap: 2,
  },
  statNum: {
    fontFamily: 'Cormorant Garamond, serif',
    fontSize: 20, fontWeight: 600, color: '#fff', lineHeight: 1,
  },
  statLabel: {
    fontFamily: 'Jost, sans-serif',
    fontSize: 9, fontWeight: 400,
    color: 'rgba(255,255,255,0.4)',
    letterSpacing: '0.1em', textTransform: 'uppercase',
  },

  /* Counter */
  counter: {
    position: 'absolute', right: 64, bottom: 90,
    zIndex: 15,
    display: 'flex', alignItems: 'center', gap: 10,
    fontFamily: 'Jost, sans-serif',
  },
  counterCurrent: { fontSize: 13, fontWeight: 500 },
  counterTrack: {
    width: 64, height: 1,
    background: 'rgba(255,255,255,0.2)', position: 'relative', overflow: 'hidden',
  },
  counterFill: { position: 'absolute', top: 0, left: 0, height: '100%' },
  counterTotal: { fontSize: 11, color: 'rgba(255,255,255,0.3)', fontWeight: 400 },

  /* Scroll cue */
  scrollCue: {
    position: 'absolute', left: 64, bottom: 30,
    zIndex: 15,
    display: 'flex', alignItems: 'center', gap: 12,
    fontFamily: 'Jost, sans-serif',
  },
  scrollLine: {
    width: 1, height: 42,
    background: 'rgba(255,255,255,0.5)',
    transformOrigin: 'top',
    animation: 'scrollBob 2.5s ease-in-out infinite',
  },
  scrollLabel: {
    fontSize: 9, fontWeight: 400, letterSpacing: '0.2em',
    textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)',
    writingMode: 'vertical-rl',
  },

  /* Wave */
  wave: {
    position: 'absolute', bottom: -1, left: 0, right: 0,
    zIndex: 20, pointerEvents: 'none',
  },
};