// ============================================================
// CEYLON TOURS — Sections v3  (src/components/sections/Sections.jsx)
// Full rebuild — luxury magazine aesthetic, maximum immersion
// ============================================================

import { useState, useEffect, useRef, useCallback } from 'react';

/* ── Font injection ── */
if (!document.getElementById('ct-fonts-v3')) {
  const l = document.createElement('link');
  l.id   = 'ct-fonts-v3';
  l.rel  = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Jost:wght@200;300;400;500;600&display=swap';
  document.head.appendChild(l);
}

/* ─────────────────────────────────────────────────────────
   SHARED HOOKS & HELPERS
───────────────────────────────────────────────────────── */
function useInView(opts = {}) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ob = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); ob.unobserve(el); } },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px', ...opts }
    );
    ob.observe(el);
    return () => ob.disconnect();
  }, []);
  return { ref, vis };
}

function useCounter(target, active, duration = 2000) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    let s = 0; const step = target / (duration / 16);
    const t = setInterval(() => {
      s += step;
      if (s >= target) { setV(target); clearInterval(t); }
      else setV(Math.floor(s));
    }, 16);
    return () => clearInterval(t);
  }, [active, target, duration]);
  return v;
}

/* Staggered child reveal */
function Reveal({ children, delay = 0, dir = 'up', style: extra }) {
  const { ref, vis } = useInView();
  const from = dir === 'up' ? 'translateY(40px)' : dir === 'left' ? 'translateX(-40px)' : dir === 'right' ? 'translateX(40px)' : 'scale(0.94)';
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? 'none' : from,
      transition: `opacity .8s cubic-bezier(.16,1,.3,1) ${delay}ms, transform .8s cubic-bezier(.16,1,.3,1) ${delay}ms`,
      ...extra,
    }}>
      {children}
    </div>
  );
}

/* Eyebrow + heading block */
function Heading({ eye, title, sub, center, light }) {
  const tc = light ? '#fff'                  : '#0A1628';
  const sc = light ? 'rgba(255,255,255,.55)' : '#64748B';
  const ec = light ? '#6EE7B7'              : '#1A6BB5';
  return (
    <div style={{ textAlign: center ? 'center' : 'left', marginBottom: 60 }}>
      <Reveal>
        <p style={{ fontFamily:'Jost,sans-serif', fontSize:10, fontWeight:600,
          letterSpacing:'.22em', textTransform:'uppercase', color: ec,
          display:'flex', alignItems:'center', gap:10, justifyContent: center ? 'center' : 'flex-start',
          marginBottom:14 }}>
          <span style={{ flex: center?'none':'1', maxWidth:40, height:1, background:'currentColor', display:'block' }}/>
          {eye}
          <span style={{ flex: center?'none':'1', maxWidth:40, height:1, background:'currentColor', display:'block' }}/>
        </p>
        <h2 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'clamp(32px,4.5vw,58px)',
          fontWeight:600, lineHeight:1.1, letterSpacing:'-.02em', color:tc, marginBottom:16 }}>
          {title}
        </h2>
        {sub && <p style={{ fontFamily:'Jost,sans-serif', fontSize:16, fontWeight:300,
          color:sc, maxWidth:520, margin:center?'0 auto':'0', lineHeight:1.85 }}>{sub}</p>}
      </Reveal>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   1. MARQUEE — cinematic scrolling strip
═══════════════════════════════════════════════════════ */
const MQ_ITEMS = [
  { icon:'🏖️', label:'Mirissa Beach'       },
  { icon:'🏰', label:'Sigiriya'            },
  { icon:'🐘', label:'Yala Safari'         },
  { icon:'🌿', label:'Ella'               },
  { icon:'⛩️', label:'Kandy Temple'        },
  { icon:'🐋', label:'Whale Watching'      },
  { icon:'🤿', label:'Trincomalee'         },
  { icon:'🍵', label:'Nuwara Eliya'        },
  { icon:'🦁', label:'Wilpattu'            },
  { icon:'🌊', label:'Arugam Bay'          },
  { icon:'🏛️', label:'Galle Fort'          },
  { icon:'🌴', label:'Bentota'             },
  { icon:'🐆', label:'Leopard Country'     },
  { icon:'🦚', label:'Bundala'             },
];

export function MarqueeStrip() {
  return (
    <div style={{ background:'#04101E', padding:'0', overflow:'hidden', position:'relative', borderTop:'1px solid rgba(255,255,255,.06)' }}>
      {/* Top shimmer line */}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:1,
        background:'linear-gradient(90deg,transparent,rgba(110,231,183,.4),transparent)',
        animation:'shimmerLine 3s ease-in-out infinite' }} />
      <div style={{ display:'flex', animation:'mq 40s linear infinite', width:'max-content', padding:'14px 0' }}>
        {[...MQ_ITEMS,...MQ_ITEMS,...MQ_ITEMS].map((it,i) => (
          <span key={i} style={{ display:'inline-flex', alignItems:'center', gap:9,
            fontFamily:'Jost,sans-serif', fontSize:11, fontWeight:500, letterSpacing:'.14em',
            textTransform:'uppercase', color:'rgba(255,255,255,.45)',
            padding:'0 32px', borderRight:'1px solid rgba(255,255,255,.07)',
            whiteSpace:'nowrap', transition:'color .2s', cursor:'default' }}
            onMouseEnter={e=>{e.currentTarget.style.color='rgba(110,231,183,.9)'}}
            onMouseLeave={e=>{e.currentTarget.style.color='rgba(255,255,255,.45)'}}>
            <span style={{ fontSize:16 }}>{it.icon}</span>{it.label}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes mq { from{transform:translateX(0)} to{transform:translateX(calc(-100%/3))} }
        @keyframes shimmerLine { 0%,100%{opacity:.4} 50%{opacity:1} }
      `}</style>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   2. CATEGORIES — editorial bento grid
═══════════════════════════════════════════════════════ */
const CATS = [
  { id:'beach',    label:'Beach & Ocean',    sub:'47 destinations', icon:'🏖️',
    img:'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=900&q=90',
    accent:'#38BDF8', big:true },
  { id:'wildlife', label:'Wildlife Safari',  sub:'12 parks & reserves', icon:'🐘',
    img:'https://images.unsplash.com/photo-1549366021-9f761d450615?w=900&q=90',
    accent:'#4ADE80', big:false },
  { id:'culture',  label:'Culture & Heritage',sub:'8 UNESCO sites', icon:'🏛️',
    img:'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=1000&q=90',
    accent:'#FCD34D', big:false },
  { id:'adventure',label:'Adventure',        sub:'30+ experiences', icon:'🧗',
    img:'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=900&q=90',
    accent:'#FB923C', big:false },
  { id:'wellness', label:'Wellness & Spa',   sub:'Luxury retreats', icon:'🧘',
    img:'https://images.unsplash.com/photo-1558981852-426c173aef15?w=900&q=90',
    accent:'#C084FC', big:false },
];

function CatTile({ cat, idx }) {
  const [hov, setHov] = useState(false);
  const { ref, vis } = useInView();
  return (
    <div ref={ref} style={{
      gridColumn: cat.big ? 'span 2' : 'span 1',
      gridRow:    cat.big ? 'span 2' : 'span 1',
      opacity: vis ? 1 : 0,
      transform: vis ? 'none' : 'translateY(30px) scale(.97)',
      transition: `all .75s cubic-bezier(.16,1,.3,1) ${idx*70}ms`,
    }}>
      <a href={`#/destinations?cat=${cat.id}`}
        onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
        style={{ display:'block', position:'relative', height:'100%', minHeight: cat.big?500:240,
          borderRadius:20, overflow:'hidden', textDecoration:'none', cursor:'pointer',
          boxShadow: hov ? `0 30px 70px rgba(0,0,0,.4), 0 0 0 1px ${cat.accent}40` : '0 8px 30px rgba(0,0,0,.18)',
          transform: hov ? 'scale(1.015) translateY(-4px)' : 'scale(1)',
          transition:'all .45s cubic-bezier(.16,1,.3,1)' }}>
        <img src={cat.img} alt={cat.label} style={{
          position:'absolute', inset:'-4%', width:'108%', height:'108%', objectFit:'cover',
          transform: hov ? 'scale(1.1)' : 'scale(1)',
          transition:'transform .9s cubic-bezier(.16,1,.3,1)' }} />

        {/* Layered overlays */}
        <div style={{ position:'absolute', inset:0,
          background:'linear-gradient(160deg, rgba(0,0,0,.1) 0%, rgba(0,0,0,.75) 100%)',
          transition:'opacity .4s' }} />
        <div style={{ position:'absolute', inset:0,
          background: `radial-gradient(ellipse 80% 60% at 0% 100%, ${cat.accent}30 0%, transparent 70%)`,
          opacity: hov ? 1 : 0, transition:'opacity .5s' }} />

        {/* Corner accent bracket */}
        <div style={{ position:'absolute', top:16, left:16, width:28, height:28,
          borderTop:`2px solid ${cat.accent}`, borderLeft:`2px solid ${cat.accent}`,
          borderRadius:'4px 0 0 0', opacity: hov ? 1 : 0,
          transition:'all .4s', transform: hov ? 'scale(1)' : 'scale(.6)' }} />
        <div style={{ position:'absolute', bottom:16, right:16, width:28, height:28,
          borderBottom:`2px solid ${cat.accent}`, borderRight:`2px solid ${cat.accent}`,
          borderRadius:'0 0 4px 0', opacity: hov ? 1 : 0,
          transition:'all .4s .05s', transform: hov ? 'scale(1)' : 'scale(.6)' }} />

        {/* Icon bubble */}
        <div style={{ position:'absolute', top:20, right:20,
          width:50, height:50, borderRadius:14,
          background:'rgba(255,255,255,.12)', backdropFilter:'blur(12px)',
          border:'1px solid rgba(255,255,255,.22)',
          display:'flex', alignItems:'center', justifyContent:'center', fontSize:24,
          transform: hov ? 'rotate(10deg) scale(1.15)' : 'rotate(0) scale(1)',
          transition:'transform .45s cubic-bezier(.16,1,.3,1)' }}>{cat.icon}</div>

        {/* Content */}
        <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'28px 24px' }}>
          <p style={{ fontFamily:'Jost,sans-serif', fontSize:10, fontWeight:600,
            letterSpacing:'.18em', textTransform:'uppercase', color:`${cat.accent}CC`,
            marginBottom:6 }}>{cat.sub}</p>
          <h3 style={{ fontFamily:'Cormorant Garamond,serif', fontSize: cat.big?32:22,
            fontWeight:600, color:'#fff', marginBottom:16, letterSpacing:'-.01em', lineHeight:1.1 }}>
            {cat.label}
          </h3>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8,
            fontFamily:'Jost,sans-serif', fontSize:11, fontWeight:500,
            letterSpacing:'.1em', textTransform:'uppercase',
            color:'#fff', background: cat.accent,
            padding:'7px 18px', borderRadius:2,
            opacity: hov ? 1 : 0,
            transform: hov ? 'translateY(0)' : 'translateY(12px)',
            transition:'all .35s cubic-bezier(.16,1,.3,1)' }}>
            Explore <span>→</span>
          </div>
        </div>
      </a>
    </div>
  );
}

export function Categories() {
  return (
    <section style={{ background:'#fff', padding:'110px 48px' }}>
      <div style={{ maxWidth:1280, margin:'0 auto' }}>
        <Heading eye="Explore by type"
          title={<>What Kind of Traveller<br /><em style={{fontStyle:'italic',fontWeight:300}}>Are You?</em></>}
          sub="Sri Lanka has something extraordinary for every kind of soul. Find your perfect escape."
          center />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gridAutoRows:'240px', gap:16 }}>
          {CATS.map((c,i) => <CatTile key={c.id} cat={c} idx={i} />)}
        </div>
      </div>
      <style>{`@media(max-width:900px){.cat-grid{grid-template-columns:1fr 1fr!important;} .cat-big{grid-column:span 2!important;grid-row:span 1!important;}}`}</style>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   3. STATS STRIP — full-bleed dark with counters
═══════════════════════════════════════════════════════ */
const STATS = [
  { n:12400, suf:'+', label:'Happy travellers', icon:'🌏', dec:false },
  { n:200,   suf:'+', label:'Destinations',      icon:'📍', dec:false },
  { n:48,    suf:'+', label:'Tour packages',      icon:'✈️', dec:false },
  { n:4.9,   suf:'',  label:'Average rating',     icon:'⭐', dec:true  },
  { n:6,     suf:'',  label:'Years crafting trips',icon:'🏆', dec:false },
];

function StatItem({ stat, i }) {
  const { ref, vis } = useInView();
  const n = useCounter(stat.dec ? Math.round(stat.n*10) : stat.n, vis, 1800);
  const display = stat.dec ? (n/10).toFixed(1) : n.toLocaleString();
  return (
    <div ref={ref} style={{
      textAlign:'center', padding:'36px 20px', position:'relative',
      opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(24px)',
      transition:`all .75s cubic-bezier(.16,1,.3,1) ${i*80}ms`,
      borderRight: i < STATS.length-1 ? '1px solid rgba(255,255,255,.07)' : 'none',
    }}>
      <div style={{ fontSize:34, marginBottom:14 }}>{stat.icon}</div>
      <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:52, fontWeight:600,
        color:'#fff', lineHeight:1, marginBottom:6 }}>{display}{stat.suf}</div>
      <div style={{ fontFamily:'Jost,sans-serif', fontSize:11, fontWeight:400,
        letterSpacing:'.12em', textTransform:'uppercase', color:'rgba(255,255,255,.35)' }}>
        {stat.label}
      </div>
    </div>
  );
}

export function ExperienceStrip() {
  return (
    <div style={{ background:'#04101E', borderTop:'1px solid rgba(255,255,255,.05)', borderBottom:'1px solid rgba(255,255,255,.05)', position:'relative', overflow:'hidden' }}>
      {/* Animated gradient orbs */}
      <div style={{ position:'absolute', top:'-50%', left:'10%', width:400, height:400,
        borderRadius:'50%', background:'radial-gradient(circle,rgba(56,189,248,.07),transparent 70%)',
        filter:'blur(40px)', animation:'orbFloat1 8s ease-in-out infinite', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:'-50%', right:'10%', width:360, height:360,
        borderRadius:'50%', background:'radial-gradient(circle,rgba(110,231,183,.06),transparent 70%)',
        filter:'blur(40px)', animation:'orbFloat2 10s ease-in-out infinite', pointerEvents:'none' }} />
      <div style={{ maxWidth:1200, margin:'0 auto',
        display:'grid', gridTemplateColumns:'repeat(5,1fr)' }} className="stats-grid">
        {STATS.map((s,i) => <StatItem key={s.label} stat={s} i={i} />)}
      </div>
      <style>{`
        @keyframes orbFloat1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
        @keyframes orbFloat2 { 0%,100%{transform:translateY(-10px)} 50%{transform:translateY(10px)} }
        @media(max-width:700px){ .stats-grid{grid-template-columns:1fr 1fr!important;} }
      `}</style>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   4. DESTINATIONS — cinematic masonry with hover cinema
═══════════════════════════════════════════════════════ */
const DESTS = [
  { name:'Sigiriya',     tag:'Culture',   price:299, rating:4.9, badge:'UNESCO Heritage',
    desc:'Climb the ancient sky citadel at sunrise',
    img:'https://images.unsplash.com/photo-1586186438651-5ef4617e1985?w=1000&q=90', tall:true },
  { name:'Mirissa',      tag:'Beach',     price:199, rating:4.8, badge:'Most Popular',
    desc:'Swim with blue whales in crystal waters',
    img:'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1000&q=90', tall:false },
  { name:'Yala Safari',  tag:'Wildlife',  price:349, rating:4.9, badge:'Leopard Country',
    desc:"World's highest leopard density",
    img:'https://images.unsplash.com/photo-1549366021-9f761d450615?w=1000&q=90', tall:false },
  { name:'Ella',         tag:'Adventure', price:249, rating:4.8, badge:'Most Instagrammed',
    desc:'Misty peaks, tea fields, iconic bridges',
    img:'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=1000&q=90', tall:true },
  { name:'Galle Fort',   tag:'Culture',   price:159, rating:4.8, badge:'Dutch Colonial',
    desc:'400-year-old fortress by the ocean',
    img:'https://images.unsplash.com/photo-1597655601841-214a4cfe8b2c?w=1000&q=90', tall:false },
  { name:'Trincomalee',  tag:'Beach',     price:239, rating:4.6, badge:'Dive Paradise',
    desc:'Pristine coral reefs & hidden coves',
    img:'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=1000&q=90', tall:false },
];
const TCOLORS = { Beach:'#0284C7',Culture:'#B45309',Wildlife:'#15803D',Adventure:'#C2410C',Wellness:'#7C3AED' };

function DestCard({ d, i }) {
  const [hov, setHov] = useState(false);
  const { ref, vis } = useInView();
  return (
    <div ref={ref} style={{
      gridRow: d.tall ? 'span 2' : 'span 1',
      opacity: vis?1:0, transform: vis?'none':'translateY(40px)',
      transition:`all .8s cubic-bezier(.16,1,.3,1) ${i*80}ms`,
    }}>
      <a href={`#/destinations`} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
        style={{ display:'block', position:'relative', height:'100%', minHeight:d.tall?520:255,
          borderRadius:3, overflow:'hidden', textDecoration:'none', cursor:'pointer',
          boxShadow: hov ? '0 40px 90px rgba(0,0,0,.45)' : '0 8px 32px rgba(0,0,0,.2)',
          transform: hov ? 'scale(1.02)' : 'scale(1)',
          transition:'all .5s cubic-bezier(.16,1,.3,1)' }}>
        <img src={d.img} alt={d.name} style={{
          position:'absolute', inset:'-4%', width:'108%', height:'108%', objectFit:'cover',
          transform: hov ? 'scale(1.12)' : 'scale(1)',
          filter: hov ? 'brightness(1.1)' : 'brightness(.95)',
          transition:'all .9s cubic-bezier(.16,1,.3,1)' }} />

        {/* Dark gradient */}
        <div style={{ position:'absolute', inset:0,
          background: hov
            ? 'linear-gradient(to top, rgba(0,0,0,.95) 0%, rgba(0,0,0,.3) 50%, transparent 100%)'
            : 'linear-gradient(to top, rgba(0,0,0,.85) 0%, rgba(0,0,0,.1) 55%, transparent 100%)',
          transition:'all .4s' }} />

        {/* Colour wash on hover */}
        <div style={{ position:'absolute', inset:0,
          background: `linear-gradient(135deg, ${TCOLORS[d.tag]}20 0%, transparent 60%)`,
          opacity: hov ? 1 : 0, transition:'opacity .5s' }} />

        {/* Badge */}
        <div style={{ position:'absolute', top:18, left:18 }}>
          <span style={{ fontFamily:'Jost,sans-serif', fontSize:9, fontWeight:600,
            letterSpacing:'.14em', textTransform:'uppercase',
            padding:'5px 12px', borderRadius:2,
            background: TCOLORS[d.tag], color:'#fff' }}>{d.badge}</span>
        </div>

        {/* Rating — appears on hover */}
        <div style={{ position:'absolute', top:18, right:18,
          background:'rgba(255,255,255,.1)', backdropFilter:'blur(12px)',
          border:'1px solid rgba(255,255,255,.18)', borderRadius:10, padding:'8px 14px',
          opacity: hov?1:0, transform: hov?'translateY(0)':'translateY(-10px)',
          transition:'all .35s' }}>
          <div style={{ fontFamily:'Jost,sans-serif', fontSize:10, color:'rgba(255,255,255,.6)', letterSpacing:'.08em' }}>Rating</div>
          <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:20, fontWeight:600, color:'#FCD34D' }}>★ {d.rating}</div>
        </div>

        {/* Bottom info */}
        <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'26px 22px' }}>
          {/* Description slides up on hover */}
          <p style={{ fontFamily:'Jost,sans-serif', fontSize:12, color:'rgba(255,255,255,.65)',
            fontStyle:'italic', marginBottom:6, lineHeight:1.5,
            opacity: hov?1:0, transform: hov?'translateY(0)':'translateY(10px)',
            transition:'all .3s .05s' }}>{d.desc}</p>
          <p style={{ fontFamily:'Jost,sans-serif', fontSize:10, color:'rgba(255,255,255,.45)',
            letterSpacing:'.1em', textTransform:'uppercase', marginBottom:6 }}>{d.tag}</p>
          <h3 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:d.tall?30:22,
            fontWeight:600, color:'#fff', marginBottom:12, letterSpacing:'-.01em', lineHeight:1.05 }}>
            {d.name}
          </h3>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div>
              <span style={{ fontFamily:'Jost,sans-serif', fontSize:11, color:'rgba(255,255,255,.45)' }}>from </span>
              <span style={{ fontFamily:'Cormorant Garamond,serif', fontSize:28, fontWeight:600, color:'#fff' }}>${d.price}</span>
            </div>
            <span style={{ fontFamily:'Jost,sans-serif', fontSize:10, fontWeight:600,
              letterSpacing:'.1em', textTransform:'uppercase',
              padding:'8px 20px', borderRadius:2,
              background: hov ? TCOLORS[d.tag] : 'rgba(255,255,255,.1)',
              border:'1px solid rgba(255,255,255,.15)',
              color:'#fff', transition:'background .3s' }}>Explore →</span>
          </div>
        </div>
      </a>
    </div>
  );
}

export function Destinations() {
  const [filter, setFilter] = useState('All');
  const filters = ['All','Beach','Culture','Wildlife','Adventure'];
  const visible = filter === 'All' ? DESTS : DESTS.filter(d => d.tag === filter);
  return (
    <section style={{ background:'#F7F8FB', padding:'110px 48px' }}>
      <div style={{ maxWidth:1280, margin:'0 auto' }}>
        {/* Title + filters row */}
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:24, marginBottom:0 }}>
          <Heading eye="Popular destinations"
            title={<>Where Will You<br /><em style={{fontStyle:'italic',fontWeight:300}}>Go First?</em></>}
            sub="AI-curated from 12,400+ real traveller experiences and expert guides." />
          <Reveal delay={200}>
            <div style={{ display:'flex', gap:6, flexWrap:'wrap', paddingBottom:60 }}>
              {filters.map(f => (
                <button key={f} onClick={()=>setFilter(f)} style={{
                  padding:'9px 22px', borderRadius:2, cursor:'pointer',
                  fontFamily:'Jost,sans-serif', fontSize:11, fontWeight:500, letterSpacing:'.1em', textTransform:'uppercase',
                  border: filter===f ? 'none' : '1px solid #CBD5E1',
                  background: filter===f ? '#0A1628' : 'transparent',
                  color: filter===f ? '#fff' : '#64748B',
                  boxShadow: filter===f ? '0 4px 20px rgba(10,22,40,.25)' : 'none',
                  transition:'all .2s' }}>{f}</button>
              ))}
            </div>
          </Reveal>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gridAutoRows:'255px', gap:14 }} className="dest-grid">
          {visible.map((d,i) => <DestCard key={d.name} d={d} i={i} />)}
        </div>
        <Reveal delay={200} style={{ textAlign:'center', marginTop:52 }}>
          <a href="#/destinations" style={{ display:'inline-flex', alignItems:'center', gap:10,
            fontFamily:'Jost,sans-serif', fontSize:11, fontWeight:600, letterSpacing:'.12em', textTransform:'uppercase',
            color:'#0A1628', padding:'15px 40px', borderRadius:2,
            border:'1.5px solid #0A1628', textDecoration:'none', transition:'all .25s' }}
            onMouseEnter={e=>{e.currentTarget.style.background='#0A1628';e.currentTarget.style.color='#fff';}}
            onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='#0A1628';}}>
            View All 200+ Destinations <span style={{fontSize:16}}>→</span>
          </a>
        </Reveal>
      </div>
      <style>{`
        @media(max-width:768px){.dest-grid{grid-template-columns:1fr 1fr!important;grid-auto-rows:220px!important;}}
        @media(max-width:500px){.dest-grid{grid-template-columns:1fr!important;}}
      `}</style>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   5. SRI LANKA BEAUTY — cinematic dark editorial
═══════════════════════════════════════════════════════ */
const SL_FACTS = [
  { icon:'🐆', title:"World's Highest\nLeopard Density",  img:'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=90', accent:'#FB923C' },
  { icon:'🏰', title:'Rock Fortress\nBuilt in 477 AD',   img:'https://images.unsplash.com/photo-1586186438651-5ef4617e1985?w=800&q=90', accent:'#FCD34D' },
  { icon:'🐋', title:'Blue Whale\nCapital of Earth',     img:'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800&q=90', accent:'#38BDF8' },
  { icon:'🍵', title:'2,000 Years of\nTea Heritage',     img:'https://images.unsplash.com/photo-1558981852-426c173aef15?w=800&q=90', accent:'#4ADE80' },
  { icon:'🏛️', title:'8 UNESCO\nWorld Heritage Sites',   img:'https://images.unsplash.com/photo-1597655601841-214a4cfe8b2c?w=800&q=90', accent:'#C084FC' },
  { icon:'🌊', title:"Asia's Top\nSurf Destination",     img:'https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=800&q=90', accent:'#34D399' },
];

function FactCard({ f, i }) {
  const [hov, setHov] = useState(false);
  const { ref, vis } = useInView();
  return (
    <div ref={ref} style={{
      opacity:vis?1:0, transform:vis?'none':'translateY(30px)',
      transition:`all .7s cubic-bezier(.16,1,.3,1) ${i*60}ms`,
    }}>
      <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
        style={{ position:'relative', height:220, borderRadius:3, overflow:'hidden', cursor:'pointer',
          transform: hov ? 'translateY(-6px)' : 'none',
          boxShadow: hov ? `0 24px 60px rgba(0,0,0,.5), 0 0 0 1px ${f.accent}40` : '0 6px 24px rgba(0,0,0,.3)',
          transition:'all .4s cubic-bezier(.16,1,.3,1)' }}>
        <img src={f.img} alt={f.title} style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover',
          transform: hov?'scale(1.12)':'scale(1)', filter: hov?'brightness(1.1)':'brightness(.8)',
          transition:'all .8s cubic-bezier(.16,1,.3,1)' }} />
        <div style={{ position:'absolute', inset:0,
          background:`linear-gradient(to top, rgba(0,0,0,.9) 0%, rgba(0,0,0,.2) 55%, transparent 100%)` }} />
        <div style={{ position:'absolute', inset:0,
          background:`linear-gradient(135deg, ${f.accent}25 0%, transparent 60%)`,
          opacity: hov?1:0, transition:'opacity .4s' }} />
        {/* Icon */}
        <div style={{ position:'absolute', top:16, left:16, fontSize:28,
          filter:'drop-shadow(0 2px 8px rgba(0,0,0,.5))' }}>{f.icon}</div>
        {/* Accent top line */}
        <div style={{ position:'absolute', top:0, left:0, right:0, height:2,
          background: f.accent, opacity: hov?1:.4, transition:'opacity .3s' }} />
        {/* Text */}
        <div style={{ position:'absolute', bottom:18, left:18, right:18 }}>
          <p style={{ fontFamily:'Cormorant Garamond,serif', fontSize:18, fontWeight:600, fontStyle:'italic',
            color:'#fff', lineHeight:1.3, whiteSpace:'pre-line' }}>{f.title}</p>
        </div>
      </div>
    </div>
  );
}

export function SriLankaBeauty() {
  return (
    <section style={{ background:'#04101E', padding:'110px 48px', position:'relative', overflow:'hidden' }}>
      {/* Atmospheric orbs */}
      {['38BDF8','6EE7B7','C084FC'].map((c,i)=>(
        <div key={c} style={{ position:'absolute', borderRadius:'50%', filter:'blur(80px)', pointerEvents:'none',
          width:500, height:500, opacity:.06,
          background:`radial-gradient(circle,#${c},transparent 70%)`,
          top: i===0?'-20%' : i===1?'30%':'60%',
          left: i===0?'-10%' : i===1?'60%':'-5%',
          animation:`orbDrift${i} ${8+i*3}s ease-in-out infinite` }} />
      ))}
      <div style={{ maxWidth:1280, margin:'0 auto', position:'relative' }}>

        {/* Editorial intro — asymmetric */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:96, alignItems:'center', marginBottom:80 }} className="sl-intro">
          <Reveal dir="left">
            <p style={{ fontFamily:'Jost,sans-serif', fontSize:10, fontWeight:600,
              letterSpacing:'.22em', textTransform:'uppercase', color:'#6EE7B7',
              display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
              <span style={{width:32,height:1,background:'currentColor',display:'block'}}/>
              The Pearl of the Indian Ocean
            </p>
            <h2 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'clamp(36px,4.5vw,62px)',
              fontWeight:600, lineHeight:1.08, color:'#fff', letterSpacing:'-.02em', marginBottom:24 }}>
              Why Sri Lanka Will<br />
              <em style={{ fontStyle:'italic', fontWeight:300,
                background:'linear-gradient(90deg,#BAE6FD 0%,#6EE7B7 50%,#38BDF8 100%)',
                WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundSize:'200% auto',
                animation:'shimmerGrad 4s linear infinite' }}>Steal Your Heart</em>
            </h2>
            <p style={{ fontFamily:'Jost,sans-serif', fontSize:15, fontWeight:300,
              color:'rgba(255,255,255,.5)', lineHeight:1.9, marginBottom:36 }}>
              An island the size of Ireland — yet packed with ancient rock citadels, pristine whale-watching bays,
              dense leopard-roamed jungles, emerald tea highlands and temples older than civilisation.
              Every square mile is a different world.
            </p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
              {['Beaches','Ancient Temples','Leopard Safaris','Tea Gardens','Whale Watching','Colonial Forts','Train Journeys','Spice Trails'].map(t=>(
                <span key={t} style={{ fontFamily:'Jost,sans-serif', fontSize:10, fontWeight:500,
                  letterSpacing:'.1em', textTransform:'uppercase',
                  padding:'7px 16px', borderRadius:2,
                  background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.08)',
                  color:'rgba(255,255,255,.5)', cursor:'default',
                  transition:'all .2s' }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(110,231,183,.4)';e.currentTarget.style.color='#6EE7B7';}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,.08)';e.currentTarget.style.color='rgba(255,255,255,.5)';}}
                >{t}</span>
              ))}
            </div>
          </Reveal>

          {/* Stacked photo cards — editorial overlap */}
          <Reveal dir="right" delay={150}>
            <div style={{ position:'relative', height:520 }}>
              {/* Back card */}
              <div style={{ position:'absolute', top:40, right:-20, width:280, height:400,
                borderRadius:4, overflow:'hidden', boxShadow:'0 24px 60px rgba(0,0,0,.5)',
                transform:'rotate(3deg)' }}>
                <img src="https://images.unsplash.com/photo-1549366021-9f761d450615?w=600&q=90"
                  alt="Yala" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
              </div>
              {/* Front card */}
              <div style={{ position:'absolute', top:0, left:0, width:300, height:440,
                borderRadius:4, overflow:'hidden', boxShadow:'0 40px 90px rgba(0,0,0,.6)',
                border:'1px solid rgba(255,255,255,.08)' }}>
                <img src="https://images.unsplash.com/photo-1583392254049-e54e77f69af0?w=700&q=90"
                  alt="Sri Lanka" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                {/* Caption card */}
                <div style={{ position:'absolute', bottom:20, left:16, right:16,
                  background:'rgba(4,16,30,.8)', backdropFilter:'blur(16px)',
                  border:'1px solid rgba(255,255,255,.1)', borderRadius:12, padding:'14px 18px',
                  display:'flex', alignItems:'center', gap:12 }}>
                  <span style={{ fontSize:28 }}>🇱🇰</span>
                  <div>
                    <p style={{ fontFamily:'Jost,sans-serif', fontSize:9, fontWeight:600,
                      letterSpacing:'.14em', textTransform:'uppercase', color:'rgba(255,255,255,.4)', marginBottom:3 }}>
                      Sri Lanka
                    </p>
                    <p style={{ fontFamily:'Cormorant Garamond,serif', fontSize:15, fontWeight:600, color:'#fff' }}>
                      Pearl of the Indian Ocean
                    </p>
                  </div>
                </div>
              </div>
              {/* Floating stat badge */}
              <div style={{ position:'absolute', bottom:20, right:10,
                background:'rgba(4,16,30,.9)', backdropFilter:'blur(16px)',
                border:'1px solid rgba(56,189,248,.25)', borderRadius:14, padding:'16px 20px', textAlign:'center' }}>
                <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:34, fontWeight:600, color:'#38BDF8', lineHeight:1 }}>8</div>
                <div style={{ fontFamily:'Jost,sans-serif', fontSize:9, fontWeight:500,
                  letterSpacing:'.1em', textTransform:'uppercase', color:'rgba(255,255,255,.4)', marginTop:4 }}>
                  UNESCO Sites
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Fact grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:12 }}>
          {SL_FACTS.map((f,i) => <FactCard key={f.title} f={f} i={i} />)}
        </div>
      </div>
      <style>{`
        @keyframes shimmerGrad { 0%{background-position:0% center} 100%{background-position:200% center} }
        @keyframes orbDrift0 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(30px,-20px)} }
        @keyframes orbDrift1 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-20px,30px)} }
        @keyframes orbDrift2 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(25px,25px)} }
        @media(max-width:860px){ .sl-intro{grid-template-columns:1fr!important;gap:48px!important;} }
      `}</style>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   6. PLANNER — split immersive
═══════════════════════════════════════════════════════ */
export function PlannerTeaser() {
  const [budget,setBudget]   = useState(1500);
  const [days,setDays]       = useState(7);
  const [interest,setInterest] = useState('Beach');
  const [generated,setGenerated] = useState(false);
  const { ref, vis } = useInView();
  const ints = ['Beach','Wildlife','Culture','Adventure','Wellness'];
  const ppd  = Math.round(budget/days);
  const tier = ppd<150 ? 'budget-friendly' : ppd<300 ? 'mid-range comfortable' : 'premium luxury';

  const sample = {
    Beach: ['Day 1 · Mirissa Beach arrival & sunset surf','Day 2 · Blue whale boat tour at dawn','Day 3 · Galle Fort & beach yoga retreat'],
    Wildlife: ['Day 1 · Yala jeep safari at golden hour','Day 2 · Elephant gathering at Minneriya','Day 3 · Leopard tracking with naturalist'],
    Culture: ['Day 1 · Sigiriya rock fortress sunrise','Day 2 · Temple of Tooth, Kandy ceremony','Day 3 · Dambulla cave murals & spice trail'],
    Adventure: ['Day 1 · Nine Arch Bridge hike, Ella','Day 2 · White-water rafting, Kitulgala','Day 3 · Arugam Bay surf lesson'],
    Wellness: ['Day 1 · Ayurveda consultation & spa','Day 2 · Yoga sunrise, tea estate walk','Day 3 · Meditation retreat, Kandy hills'],
  };

  return (
    <section style={{ background:'#fff', padding:'110px 0 0', position:'relative', overflow:'hidden', marginBottom:80 }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 48px' }}>
        <div ref={ref} style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'center' }} className="planner-grid">

          {/* Left */}
          <div style={{ opacity:vis?1:0, transform:vis?'none':'translateX(-50px)',
            transition:'all .9s cubic-bezier(.16,1,.3,1)' }}>
            <p style={{ fontFamily:'Jost,sans-serif', fontSize:10, fontWeight:600,
              letterSpacing:'.22em', textTransform:'uppercase', color:'#1A6BB5',
              display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
              <span style={{width:32,height:1,background:'currentColor',display:'block'}}/>
              AI Trip Planner
            </p>
            <h2 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'clamp(32px,4vw,56px)',
              fontWeight:600, lineHeight:1.1, color:'#0A1628', letterSpacing:'-.02em', marginBottom:20 }}>
              Your Perfect Holiday,<br />
              <em style={{ fontStyle:'italic', fontWeight:300, color:'#1A6BB5' }}>Built in Seconds</em>
            </h2>
            <p style={{ fontFamily:'Jost,sans-serif', fontSize:15, fontWeight:300,
              color:'#64748B', lineHeight:1.9, marginBottom:40 }}>
              Tell our AI your budget, travel dates and interests. Receive a complete personalised
              Sri Lanka itinerary in seconds — hotels, activities, transfers and dining all included.
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:18, marginBottom:40 }}>
              {[
                { icon:'🎯', h:'Personalised', b:'Matches your exact budget, dates and travel style' },
                { icon:'⚡', h:'Instant',       b:'Complete day-by-day plan generated in under 10 seconds' },
                { icon:'✏️', h:'Fully editable', b:'Swap any hotel, activity or restaurant with one click' },
                { icon:'📲', h:'Works offline', b:'Download your itinerary before you fly' },
              ].map(f=>(
                <div key={f.h} style={{ display:'flex', gap:16, alignItems:'flex-start' }}>
                  <div style={{ width:44, height:44, borderRadius:10, flexShrink:0,
                    background:'#EFF6FF', border:'1px solid #BFDBFE',
                    display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>{f.icon}</div>
                  <div>
                    <p style={{ fontFamily:'Jost,sans-serif', fontSize:13, fontWeight:600, color:'#0A1628', marginBottom:2 }}>{f.h}</p>
                    <p style={{ fontFamily:'Jost,sans-serif', fontSize:13, fontWeight:300, color:'#64748B', lineHeight:1.6 }}>{f.b}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href="#/planner" style={{ display:'inline-flex', alignItems:'center', gap:10,
              fontFamily:'Jost,sans-serif', fontSize:11, fontWeight:600, letterSpacing:'.12em', textTransform:'uppercase',
              color:'#fff', background:'#0A1628',
              padding:'16px 40px', borderRadius:2, textDecoration:'none',
              boxShadow:'0 8px 32px rgba(10,22,40,.25)', transition:'all .25s' }}
              onMouseEnter={e=>{e.currentTarget.style.background='#1A6BB5';e.currentTarget.style.boxShadow='0 12px 40px rgba(26,107,181,.4)';}}
              onMouseLeave={e=>{e.currentTarget.style.background='#0A1628';e.currentTarget.style.boxShadow='0 8px 32px rgba(10,22,40,.25)';}}>
              Start Planning <span style={{fontSize:16}}>→</span>
            </a>
          </div>

          {/* Right widget */}
          <div style={{ opacity:vis?1:0, transform:vis?'none':'translateX(50px)',
            transition:'all .9s cubic-bezier(.16,1,.3,1) 150ms',
            background:'#04101E', borderRadius:4, padding:'44px 40px',
            boxShadow:'0 32px 80px rgba(4,16,30,.4)',
            position:'relative', overflow:'hidden' }}>
            {/* BG decoration */}
            <div style={{ position:'absolute', inset:0, pointerEvents:'none',
              backgroundImage:'radial-gradient(ellipse 70% 50% at 100% 0%, rgba(56,189,248,.12),transparent 60%), radial-gradient(ellipse 60% 50% at 0% 100%, rgba(110,231,183,.09),transparent 60%)' }} />

            <p style={{ fontFamily:'Jost,sans-serif', fontSize:9, fontWeight:600,
              letterSpacing:'.2em', textTransform:'uppercase', color:'rgba(255,255,255,.3)',
              marginBottom:32, position:'relative' }}>Quick trip estimate</p>

            {/* Sliders */}
            {[
              { label:'Budget per person', val:`$${budget.toLocaleString()}`, min:500, max:6000, step:100, v:budget, set:setBudget, accent:'#38BDF8' },
              { label:'Duration', val:`${days} days`, min:3, max:21, step:1, v:days, set:setDays, accent:'#6EE7B7' },
            ].map(sl=>(
              <label key={sl.label} style={{ display:'block', marginBottom:28, position:'relative' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:10 }}>
                  <span style={{ fontFamily:'Jost,sans-serif', fontSize:12, fontWeight:400, color:'rgba(255,255,255,.55)' }}>{sl.label}</span>
                  <span style={{ fontFamily:'Cormorant Garamond,serif', fontSize:24, fontWeight:600, color:'#fff' }}>{sl.val}</span>
                </div>
                <div style={{ position:'relative' }}>
                  <input type="range" min={sl.min} max={sl.max} step={sl.step} value={sl.v}
                    onChange={e=>sl.set(+e.target.value)}
                    style={{ width:'100%', accentColor:sl.accent, cursor:'pointer', height:4 }} />
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', marginTop:5 }}>
                  <span style={{ fontFamily:'Jost,sans-serif', fontSize:9, color:'rgba(255,255,255,.2)' }}>{sl.min}</span>
                  <span style={{ fontFamily:'Jost,sans-serif', fontSize:9, color:'rgba(255,255,255,.2)' }}>{sl.max}</span>
                </div>
              </label>
            ))}

            {/* Interests */}
            <div style={{ marginBottom:28 }}>
              <p style={{ fontFamily:'Jost,sans-serif', fontSize:12, color:'rgba(255,255,255,.55)', marginBottom:12 }}>Main interest</p>
              <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                {ints.map(i=>(
                  <button key={i} onClick={()=>{setInterest(i);setGenerated(false);}}
                    style={{ padding:'7px 16px', borderRadius:2, cursor:'pointer',
                      fontFamily:'Jost,sans-serif', fontSize:10, fontWeight:500, letterSpacing:'.08em', textTransform:'uppercase',
                      border: interest===i ? 'none' : '1px solid rgba(255,255,255,.12)',
                      background: interest===i ? 'rgba(56,189,248,.2)' : 'transparent',
                      color: interest===i ? '#38BDF8' : 'rgba(255,255,255,.4)',
                      transition:'all .2s' }}>{i}</button>
                ))}
              </div>
            </div>

            {/* AI preview */}
            <div style={{ background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.09)',
              borderRadius:3, padding:'16px 18px', marginBottom:22 }}>
              <p style={{ fontFamily:'Jost,sans-serif', fontSize:11, color:'rgba(255,255,255,.4)', marginBottom:8 }}>
                <span style={{ color:'#38BDF8', fontWeight:600 }}>AI preview · </span>
                {days}-day {interest.toLowerCase()} trip · ${budget.toLocaleString()} · ${ppd}/day · {tier}
              </p>
              {generated && (
                <div style={{ display:'flex', flexDirection:'column', gap:7, marginTop:12 }}>
                  {sample[interest].map((s,i)=>(
                    <div key={i} style={{ display:'flex', gap:10, alignItems:'flex-start',
                      opacity:0, animation:`fadeRow .4s cubic-bezier(.16,1,.3,1) ${i*100}ms forwards` }}>
                      <span style={{ width:5, height:5, borderRadius:'50%', background:'#38BDF8',
                        flexShrink:0, marginTop:5 }} />
                      <p style={{ fontFamily:'Jost,sans-serif', fontSize:12, fontWeight:300,
                        color:'rgba(255,255,255,.65)', lineHeight:1.5 }}>{s}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button onClick={()=>setGenerated(true)} style={{ width:'100%', padding:'16px',
              background:'linear-gradient(135deg,#38BDF8,#6EE7B7)',
              color:'#04101E', border:'none', borderRadius:3,
              fontFamily:'Jost,sans-serif', fontSize:12, fontWeight:700,
              letterSpacing:'.12em', textTransform:'uppercase', cursor:'pointer',
              boxShadow:'0 8px 32px rgba(56,189,248,.3)', transition:'all .25s',
              position:'relative' }}
              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 16px 48px rgba(56,189,248,.4)';}}
              onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 8px 32px rgba(56,189,248,.3)';}}>
              ✦ &nbsp;Generate Itinerary
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @media(max-width:860px){ .planner-grid{grid-template-columns:1fr!important;padding:0 24px!important;gap:48px!important;} }
        @keyframes fadeRow { from{opacity:0;transform:translateX(-10px)} to{opacity:1;transform:none} }
      `}</style>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   7. REVIEWS — dark luxury
═══════════════════════════════════════════════════════ */
const REVS = [
  { name:'Sarah Mitchell', country:'United Kingdom', flag:'🇬🇧', stars:5, trip:'Beach & Culture · 10 days', av:'SM',
    bg:'linear-gradient(135deg,#1A6BB5,#0D9488)',
    text:'The AI planner created a perfect itinerary mixing beaches, ancient temples and wildlife. From Sigiriya at sunrise to whale watching in Mirissa — every single detail was flawless.' },
  { name:'Klaus Hartmann', country:'Germany', flag:'🇩🇪', stars:5, trip:'Wildlife Safari · 7 days', av:'KH',
    bg:'linear-gradient(135deg,#065F46,#0D9488)',
    text:'Yala delivered a leopard sighting on day one. Ceylon Tours organised everything to the finest detail. The seamless booking and expert guides made this the best holiday of my life.' },
  { name:'Yuki Tanaka',   country:'Japan',          flag:'🇯🇵', stars:5, trip:'Mountain Adventure · 8 days', av:'YT',
    bg:'linear-gradient(135deg,#7C3AED,#DB2777)',
    text:"Ella's Nine Arch Bridge in the mist, the Kandy ceremonial shows, the train through tea country — the AI planner understood exactly what I wanted. Truly personalised and utterly beautiful." },
];

export function Reviews() {
  return (
    <section style={{ background:'#04101E', padding:'110px 48px' }}>
      <div style={{ maxWidth:1280, margin:'0 auto' }}>
        <Heading eye="Traveller stories" light center
          title={<>Heard Around<br /><em style={{fontStyle:'italic',fontWeight:300}}>the World</em></>}
          sub="Real experiences from real travellers — unfiltered, unsponsored, unforgettable." />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))', gap:20, marginBottom:52 }}>
          {REVS.map((r,i)=>{
            const [hov,setHov] = useState(false);
            const {ref,vis} = useInView();
            return (
              <div key={r.name} ref={ref}
                onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
                style={{ background: hov?'rgba(255,255,255,.05)':'rgba(255,255,255,.03)',
                  border:`1px solid ${hov?'rgba(255,255,255,.12)':'rgba(255,255,255,.06)'}`,
                  borderRadius:4, padding:'36px 32px', position:'relative', overflow:'hidden',
                  opacity:vis?1:0, transform:vis?'none':'translateY(32px)',
                  transition:`all .75s cubic-bezier(.16,1,.3,1) ${i*100}ms`,
                  boxShadow: hov?'0 20px 60px rgba(0,0,0,.4)':'none' }}>
                {/* Accent top */}
                <div style={{ position:'absolute', top:0, left:0, right:0, height:2,
                  background: hov?'linear-gradient(90deg,#38BDF8,#6EE7B7)':'rgba(255,255,255,.06)',
                  transition:'background .4s' }} />
                {/* Stars */}
                <div style={{ color:'#FCD34D', fontSize:14, letterSpacing:3, marginBottom:20 }}>{'★'.repeat(r.stars)}</div>
                {/* Giant quote */}
                <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:80, color:'rgba(255,255,255,.04)',
                  lineHeight:.5, marginBottom:8, fontStyle:'italic', userSelect:'none' }}>"</div>
                <p style={{ fontFamily:'Cormorant Garamond,serif', fontStyle:'italic', fontSize:17,
                  fontWeight:400, color:'rgba(255,255,255,.78)', lineHeight:1.8, marginBottom:32 }}>{r.text}</p>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                    <div style={{ width:46, height:46, borderRadius:'50%', background:r.bg,
                      color:'#fff', fontSize:13, fontWeight:700, fontFamily:'Jost,sans-serif',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      boxShadow:`0 6px 20px rgba(0,0,0,.3)` }}>{r.av}</div>
                    <div>
                      <p style={{ fontFamily:'Jost,sans-serif', fontSize:14, fontWeight:500, color:'#fff' }}>{r.name}</p>
                      <p style={{ fontFamily:'Jost,sans-serif', fontSize:11, color:'rgba(255,255,255,.35)', marginTop:2 }}>{r.flag} {r.country}</p>
                    </div>
                  </div>
                  <span style={{ fontFamily:'Jost,sans-serif', fontSize:9, fontWeight:600,
                    letterSpacing:'.12em', textTransform:'uppercase',
                    padding:'6px 14px', borderRadius:2,
                    background:'rgba(56,189,248,.1)', border:'1px solid rgba(56,189,248,.2)',
                    color:'#38BDF8' }}>{r.trip}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rating bar */}
        <Reveal delay={200}>
          <div style={{ background:'linear-gradient(135deg,#061626,#0A2540)',
            border:'1px solid rgba(255,255,255,.07)', borderRadius:4, padding:'40px 52px',
            display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:28 }}>
            <div>
              <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:72, fontWeight:600, color:'#fff', lineHeight:1 }}>4.9</div>
              <div style={{ color:'#FCD34D', fontSize:20, letterSpacing:4, margin:'6px 0' }}>★★★★★</div>
              <div style={{ fontFamily:'Jost,sans-serif', fontSize:11, color:'rgba(255,255,255,.3)',
                letterSpacing:'.08em' }}>Based on 12,400+ verified reviews</div>
            </div>
            <div style={{ display:'flex', gap:48, flexWrap:'wrap' }}>
              {[['Tripadvisor','5.0','#34D399'],['Google','4.9','#38BDF8'],['Trustpilot','4.8','#C084FC']].map(([p,v,c])=>(
                <div key={p} style={{ textAlign:'center' }}>
                  <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:40, fontWeight:600, color:c }}>{v}</div>
                  <div style={{ fontFamily:'Jost,sans-serif', fontSize:10, fontWeight:400,
                    letterSpacing:'.1em', textTransform:'uppercase', color:'rgba(255,255,255,.3)', marginTop:4 }}>{p}</div>
                </div>
              ))}
            </div>
            <a href="#/destinations" style={{ display:'inline-flex', alignItems:'center', gap:10,
              fontFamily:'Jost,sans-serif', fontSize:11, fontWeight:600, letterSpacing:'.12em', textTransform:'uppercase',
              color:'#fff', padding:'14px 32px', borderRadius:2,
              border:'1px solid rgba(255,255,255,.15)', textDecoration:'none', transition:'all .2s' }}
              onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,255,255,.06)';e.currentTarget.style.borderColor='rgba(255,255,255,.3)';}}
              onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.borderColor='rgba(255,255,255,.15)';}}>
              Read All Reviews →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   8. FOOTER
═══════════════════════════════════════════════════════ */
export function Footer() {
  const [email,setEmail]       = useState('');
  const [subbed,setSubbed]     = useState(false);
  const cols = [
    { h:'Explore',  links:[['Destinations','#/destinations'],['Packages','#/packages'],['AI Planner','#/planner'],['Gallery','#/gallery'],['Interactive Map','#/map']] },
    { h:'Company',  links:[['About Us','#/about'],['How It Works','#/how'],['Careers','#/careers'],['Press','#/press'],['Affiliates','#/affiliates']] },
    { h:'Support',  links:[['Help Centre','#/help'],['Booking Help','#/booking-help'],['Cancellation','#/cancel'],['Privacy Policy','#/privacy'],['Terms','#/terms']] },
  ];
  return (
    <footer style={{ background:'#020A14', borderTop:'1px solid rgba(255,255,255,.05)', padding:'80px 48px 36px' }}>
      <div style={{ maxWidth:1280, margin:'0 auto' }}>
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:56, marginBottom:64 }} className="ft-grid">
          <div>
            <a href="#/" style={{ display:'inline-flex', alignItems:'center', gap:12, textDecoration:'none', marginBottom:22 }}>
              <div style={{ width:36, height:36, borderRadius:8,
                background:'linear-gradient(135deg,#1A6BB5,#0D9488)',
                display:'flex', alignItems:'center', justifyContent:'center' }}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 2C6 2 4 4.5 4 7.5C4 11.5 9 15 9 15C9 15 14 11.5 14 7.5C14 4.5 12 2 9 2Z" fill="white" opacity=".9"/>
                  <circle cx="9" cy="7.5" r="2" fill="rgba(26,107,181,1)"/>
                </svg>
              </div>
              <span style={{ fontFamily:'Cormorant Garamond,serif', fontSize:24, fontWeight:600, color:'#fff', letterSpacing:'-.01em' }}>
                Ceylon<span style={{ color:'#38BDF8' }}>Tours</span>
              </span>
            </a>
            <p style={{ fontFamily:'Jost,sans-serif', fontSize:13, fontWeight:300,
              color:'rgba(255,255,255,.32)', lineHeight:1.9, maxWidth:270, marginBottom:32 }}>
              AI-powered travel planning for Sri Lanka's most extraordinary destinations.
              Crafting unforgettable journeys since 2019.
            </p>
            {subbed ? (
              <p style={{ fontFamily:'Jost,sans-serif', color:'#6EE7B7', fontSize:13 }}>✓ You're subscribed — look out for inspiration</p>
            ) : (
              <div>
                <p style={{ fontFamily:'Jost,sans-serif', fontSize:9, fontWeight:600, letterSpacing:'.16em',
                  textTransform:'uppercase', color:'rgba(255,255,255,.25)', marginBottom:10 }}>
                  Travel inspiration to your inbox
                </p>
                <div style={{ display:'flex', gap:8 }}>
                  <input type="email" placeholder="your@email.com" value={email}
                    onChange={e=>setEmail(e.target.value)}
                    style={{ flex:1, padding:'11px 16px', borderRadius:3,
                      border:'1px solid rgba(255,255,255,.1)', background:'rgba(255,255,255,.05)',
                      color:'#fff', fontSize:13, outline:'none', fontFamily:'Jost,sans-serif' }}
                    onFocus={e=>e.target.style.borderColor='rgba(56,189,248,.4)'}
                    onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.1)'} />
                  <button onClick={()=>email&&setSubbed(true)}
                    style={{ padding:'11px 18px', borderRadius:3, background:'#1A6BB5',
                      color:'#fff', border:'none', fontSize:12, fontWeight:600,
                      cursor:'pointer', fontFamily:'Jost,sans-serif', letterSpacing:'.06em',
                      transition:'background .2s' }}
                    onMouseEnter={e=>e.target.style.background='#0E4D8A'}
                    onMouseLeave={e=>e.target.style.background='#1A6BB5'}>
                    Subscribe
                  </button>
                </div>
              </div>
            )}
            <div style={{ display:'flex', gap:8, marginTop:24 }}>
              {[{l:'f',n:'Facebook'},{l:'in',n:'Instagram'},{l:'tw',n:'Twitter'},{l:'yt',n:'YouTube'}].map(s=>(
                <a key={s.l} href="#" title={s.n} style={{ width:36, height:36, borderRadius:4,
                  background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.07)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  color:'rgba(255,255,255,.35)', fontSize:11, fontWeight:700,
                  textDecoration:'none', textTransform:'uppercase', fontFamily:'Jost,sans-serif',
                  transition:'all .2s' }}
                  onMouseEnter={e=>{e.currentTarget.style.background='rgba(56,189,248,.12)';e.currentTarget.style.color='#38BDF8';e.currentTarget.style.borderColor='rgba(56,189,248,.25)';}}
                  onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,.04)';e.currentTarget.style.color='rgba(255,255,255,.35)';e.currentTarget.style.borderColor='rgba(255,255,255,.07)';}}>
                  {s.l}
                </a>
              ))}
            </div>
          </div>
          {cols.map(col=>(
            <div key={col.h}>
              <h4 style={{ fontFamily:'Jost,sans-serif', fontSize:9, fontWeight:700,
                letterSpacing:'.2em', textTransform:'uppercase', color:'rgba(255,255,255,.25)', marginBottom:22 }}>
                {col.h}
              </h4>
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {col.links.map(([label,href])=>(
                  <a key={label} href={href} style={{ fontFamily:'Jost,sans-serif', fontSize:13, fontWeight:300,
                    color:'rgba(255,255,255,.4)', textDecoration:'none', transition:'color .15s',
                    letterSpacing:'.02em' }}
                    onMouseEnter={e=>e.target.style.color='#fff'}
                    onMouseLeave={e=>e.target.style.color='rgba(255,255,255,.4)'}>
                    {label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        {/* Bottom */}
        <div style={{ borderTop:'1px solid rgba(255,255,255,.05)', paddingTop:28,
          display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
          <p style={{ fontFamily:'Jost,sans-serif', fontSize:11, fontWeight:300, color:'rgba(255,255,255,.18)', letterSpacing:'.04em' }}>
            © 2025 Ceylon Tours Pvt Ltd · All rights reserved · Colombo, Sri Lanka
          </p>
          <p style={{ fontFamily:'Jost,sans-serif', fontSize:11, fontWeight:300, color:'rgba(255,255,255,.18)',
            display:'flex', alignItems:'center', gap:6 }}>
            Crafted with <span style={{ color:'#E24B4A', fontSize:14 }}>♥</span> in Sri Lanka 🇱🇰
          </p>
        </div>
      </div>
      <style>{`
        @media(max-width:960px){ .ft-grid{grid-template-columns:1fr 1fr!important;} }
        @media(max-width:560px){ .ft-grid{grid-template-columns:1fr!important;} }
      `}</style>
    </footer>
  );
}