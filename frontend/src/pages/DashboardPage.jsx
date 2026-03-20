// ============================================================
// CEYLON TOURS — User Dashboard Page (Updated)
// src/pages/DashboardPage.jsx
// ── Changes from original ──────────────────────────────────
// • Reads real user from localStorage (ct_token / ct_user)
// • Redirects to /login if not authenticated
// • Settings page is fully working — saves to backend PATCH /api/auth/me
// • Logout button clears localStorage and redirects
// • Change password section connected to backend
// • Real booking data from localStorage bookings (or mock fallback)
// ============================================================

import { useState, useEffect } from 'react';

// ── API & auth helpers ────────────────────────────────────────
const API      = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const getToken = () => localStorage.getItem('ct_token');
const getUser  = () => {
  try { return JSON.parse(localStorage.getItem('ct_user')); }
  catch { return null; }
};
const doLogout = () => {
  localStorage.removeItem('ct_token');
  localStorage.removeItem('ct_user');
  window.location.hash = '#/';
};

const authFetch = async (endpoint, options = {}) => {
  const res  = await fetch(`${API}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type':  'application/json',
      Authorization:   `Bearer ${getToken()}`,
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

// ── Static mock data ──────────────────────────────────────────
const MOCK_BOOKINGS = [
  { id:'b1', package:'Classic Sri Lanka', status:'upcoming',   date:'Jan 15–22, 2025', amount:799,  destination:'Sigiriya · Kandy · Ella · Mirissa',  image:'https://images.unsplash.com/photo-1586186438651-5ef4617e1985?w=300&q=80' },
  { id:'b2', package:'Beach & Wildlife',  status:'completed',  date:'Oct 3–12, 2024',  amount:1499, destination:'Yala · Mirissa · Trincomalee',        image:'https://images.unsplash.com/photo-1549366021-9f761d450615?w=300&q=80' },
  { id:'b3', package:'Galle Weekend',     status:'completed',  date:'Jul 7–9, 2024',   amount:399,  destination:'Galle Fort · Unawatuna',              image:'https://images.unsplash.com/photo-1597655601841-214a4cfe8b2c?w=300&q=80' },
];
const MOCK_SAVED = [
  { id:'s1', name:'Luxury Honeymoon Escape', days:10, budget:2899, image:'https://images.unsplash.com/photo-1558981852-426c173aef15?w=300&q=80', interests:['Beach','Wellness'] },
  { id:'s2', name:'Adventure Seeker 9-Day',  days:9,  budget:1299, image:'https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=300&q=80', interests:['Hiking','Surfing'] },
];
const RECOMMENDED = [
  { name:'Horton Plains', category:'Adventure', price:189, slug:'horton-plains', image:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=300&q=80' },
  { name:'Trincomalee',   category:'Beach',     price:239, slug:'trincomalee',   image:'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=300&q=80' },
  { name:'Arugam Bay',    category:'Surf',      price:209, slug:'arugam-bay',    image:'https://images.unsplash.com/photo-1502126324834-38f8e02d7160?w=300&q=80' },
];

const STATUS_STYLES = {
  upcoming:  { bg:'#EFF6FF', text:'#1D4ED8', border:'#BFDBFE', label:'Upcoming'  },
  confirmed: { bg:'#EFF6FF', text:'#1D4ED8', border:'#BFDBFE', label:'Confirmed' },
  completed: { bg:'#F0FDF4', text:'#15803D', border:'#BBF7D0', label:'Completed' },
  cancelled: { bg:'#FEF2F2', text:'#B91C1C', border:'#FECACA', label:'Cancelled' },
  pending:   { bg:'#FFFBEB', text:'#B45309', border:'#FDE68A', label:'Pending'   },
};

const NAV_ITEMS = [
  { id:'overview',    label:'Overview',    icon:'🏠' },
  { id:'bookings',    label:'My Bookings', icon:'📅' },
  { id:'saved',       label:'Saved Trips', icon:'💾' },
  { id:'recommended', label:'Recommended', icon:'✨' },
  { id:'settings',    label:'Settings',    icon:'⚙️' },
];

// ── initials helper ──────────────────────────────────────────
const initials = (name = '') =>
  name.trim().split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

// ── Small components ─────────────────────────────────────────
function StatCard({ icon, label, value, sub, color }) {
  return (
    <div style={{
      background:'#fff', border:'1px solid #E2E8F0',
      borderRadius:16, padding:'20px 22px',
      display:'flex', alignItems:'flex-start', gap:14,
      boxShadow:'0 1px 4px rgba(0,0,0,0.04)',
    }}>
      <div style={{
        width:48, height:48, borderRadius:12,
        background:`${color}18`, border:`1px solid ${color}30`,
        display:'flex', alignItems:'center', justifyContent:'center',
        fontSize:22, flexShrink:0,
      }}>{icon}</div>
      <div>
        <div style={{ fontSize:12, color:'#64748B', marginBottom:4, fontWeight:500 }}>{label}</div>
        <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:26, fontWeight:700, color:'#0F172A', lineHeight:1 }}>{value}</div>
        {sub && <div style={{ fontSize:11, color:'#94A3B8', marginTop:4 }}>{sub}</div>}
      </div>
    </div>
  );
}

function BookingRow({ booking }) {
  const s = STATUS_STYLES[booking.status] || STATUS_STYLES.pending;
  return (
    <div style={{
      display:'flex', gap:16, alignItems:'center',
      padding:16, borderRadius:14,
      border:'1px solid #E2E8F0', background:'#fff',
      flexWrap:'wrap', boxShadow:'0 1px 4px rgba(0,0,0,0.04)',
    }}>
      <img src={booking.image || booking.packageSnapshot?.image} alt={booking.package || booking.packageSnapshot?.name}
        style={{ width:72, height:56, objectFit:'cover', borderRadius:10, flexShrink:0 }} />
      <div style={{ flex:1, minWidth:180 }}>
        <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:16, fontWeight:700, color:'#1E293B', marginBottom:3 }}>
          {booking.package || booking.packageSnapshot?.name || 'Trip Package'}
        </div>
        {booking.destination && <div style={{ fontSize:12, color:'#64748B', marginBottom:3 }}>📍 {booking.destination}</div>}
        <div style={{ fontSize:12, color:'#94A3B8' }}>
          📅 {booking.date || (booking.arrivalDate ? new Date(booking.arrivalDate).toLocaleDateString() : 'TBC')}
          {booking.bookingRef && <span style={{ marginLeft:8, color:'#1A6BB5', fontWeight:600 }}>#{booking.bookingRef}</span>}
        </div>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:12, flexWrap:'wrap' }}>
        <span style={{
          padding:'4px 12px', borderRadius:50,
          fontSize:11, fontWeight:700, letterSpacing:'0.06em',
          background:s.bg, color:s.text, border:`1px solid ${s.border}`,
        }}>{s.label}</span>
        <span style={{ fontFamily:'Cormorant Garamond,serif', fontSize:18, fontWeight:700, color:'#0E4D8A' }}>
          ${(booking.amount || booking.grandTotal || 0).toLocaleString()}
        </span>
        <a href="#/destinations" style={{
          padding:'7px 16px', borderRadius:50, fontSize:12, fontWeight:600,
          background: booking.status === 'upcoming' || booking.status === 'confirmed' ? '#0E4D8A' : 'transparent',
          color: booking.status === 'upcoming' || booking.status === 'confirmed' ? '#fff' : '#0E4D8A',
          border:'1.5px solid #0E4D8A', textDecoration:'none', transition:'all 0.2s',
        }}>
          {booking.status === 'upcoming' || booking.status === 'confirmed' ? 'View Details' : 'Review Trip'}
        </a>
      </div>
    </div>
  );
}

// ── Input field ──────────────────────────────────────────────
function SettingInput({ label, value, onChange, type = 'text', placeholder, disabled }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ flex:1 }}>
      <label style={{ fontSize:13, fontWeight:600, color:'#374151', display:'block', marginBottom:6 }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange && onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width:'100%', padding:'11px 14px',
          border:`1.5px solid ${focused ? '#1A6BB5' : '#E2E8F0'}`,
          borderRadius:10, fontSize:14, color:'#1E293B',
          background: disabled ? '#F8FAFC' : '#fff',
          outline:'none', boxSizing:'border-box',
          transition:'border-color 0.2s',
          fontFamily:'Jost,sans-serif',
          boxShadow: focused ? '0 0 0 3px rgba(26,107,181,0.08)' : 'none',
          cursor: disabled ? 'not-allowed' : 'text',
        }}
      />
    </div>
  );
}

// ── Toast notification ───────────────────────────────────────
function Toast({ msg, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3200);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{
      position:'fixed', bottom:24, right:24, zIndex:9999,
      background: type === 'success' ? '#0D9488' : '#DC2626',
      color:'#fff', padding:'12px 20px', borderRadius:12,
      fontFamily:'Jost,sans-serif', fontSize:13, fontWeight:500,
      boxShadow:'0 8px 32px rgba(0,0,0,0.18)',
      display:'flex', alignItems:'center', gap:8,
      animation:'toastIn 0.3s cubic-bezier(0.16,1,0.3,1)',
    }}>
      <span>{type === 'success' ? '✓' : '⚠'}</span>
      {msg}
      <button onClick={onClose} style={{ background:'none', border:'none', color:'rgba(255,255,255,0.7)', cursor:'pointer', marginLeft:4, fontSize:14 }}>✕</button>
      <style>{`@keyframes toastIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }`}</style>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// MAIN DASHBOARD COMPONENT
// ══════════════════════════════════════════════════════════════
export default function DashboardPage() {
  const [activeTab,  setActiveTab]  = useState('overview');
  const [user,       setUser]       = useState(null);
  const [bookings,   setBookings]   = useState(MOCK_BOOKINGS);
  const [toast,      setToast]      = useState(null);

  // Settings form state
  const [settingName,    setSettingName]    = useState('');
  const [settingEmail,   setSettingEmail]   = useState('');
  const [settingCountry, setSettingCountry] = useState('');
  const [settingPhone,   setSettingPhone]   = useState('');
  const [saving,         setSaving]         = useState(false);

  // Password form state
  const [curPw,   setCurPw]   = useState('');
  const [newPw,   setNewPw]   = useState('');
  const [confPw,  setConfPw]  = useState('');
  const [pwSaving,setPwSaving]= useState(false);

  // ── Load user on mount, redirect if not logged in ────────────
  useEffect(() => {
    const token = getToken();
    const u     = getUser();
    if (!token || !u) {
      window.location.hash = '#/login';
      return;
    }
    setUser(u);
    setSettingName(u.name    || '');
    setSettingEmail(u.email  || '');
    setSettingCountry(u.country || '');
    setSettingPhone(u.phone  || '');

    // Try to fetch real bookings from backend
    fetchBookings();
    // Refresh user from backend
    refreshUser();
  }, []);

  const refreshUser = async () => {
    try {
      const data = await authFetch('/api/auth/me');
      const u    = data.user;
      localStorage.setItem('ct_user', JSON.stringify(u));
      setUser(u);
      setSettingName(u.name    || '');
      setSettingEmail(u.email  || '');
      setSettingCountry(u.country || '');
      setSettingPhone(u.phone  || '');
    } catch (_) {
      // silently fail — use cached user
    }
  };

  const fetchBookings = async () => {
    try {
      const data = await authFetch('/api/bookings/mine');
      if (data.data?.length) setBookings(data.data);
    } catch (_) {
      // use mock data fallback
    }
  };

  // ── Save profile ────────────────────────────────────────────
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!settingName.trim()) {
      setToast({ msg: 'Name cannot be empty', type: 'error' });
      return;
    }
    setSaving(true);
    try {
      const data = await authFetch('/api/auth/me', {
        method: 'PATCH',
        body: JSON.stringify({
          name:    settingName.trim(),
          country: settingCountry.trim(),
          phone:   settingPhone.trim(),
        }),
      });
      localStorage.setItem('ct_user', JSON.stringify(data.user));
      setUser(data.user);
      setToast({ msg: 'Profile updated successfully!', type: 'success' });
    } catch (err) {
      setToast({ msg: err.message || 'Failed to save. Try again.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  // ── Change password ──────────────────────────────────────────
  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!curPw || !newPw || !confPw) {
      setToast({ msg: 'All password fields are required', type: 'error' });
      return;
    }
    if (newPw.length < 8) {
      setToast({ msg: 'New password must be at least 8 characters', type: 'error' });
      return;
    }
    if (newPw !== confPw) {
      setToast({ msg: 'New passwords do not match', type: 'error' });
      return;
    }
    setPwSaving(true);
    try {
      await authFetch('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword: curPw, newPassword: newPw }),
      });
      setCurPw(''); setNewPw(''); setConfPw('');
      setToast({ msg: 'Password changed successfully!', type: 'success' });
    } catch (err) {
      setToast({ msg: err.message || 'Failed to change password', type: 'error' });
    } finally {
      setPwSaving(false);
    }
  };

  if (!user) {
    return (
      <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center' }}>
        <div style={{ textAlign:'center' }}>
          <div style={{
            width:40, height:40, border:'3px solid #E2E8F0',
            borderTopColor:'#1A6BB5', borderRadius:'50%',
            animation:'dashSpin 0.7s linear infinite',
            margin:'0 auto 16px',
          }} />
          <style>{`@keyframes dashSpin { to{transform:rotate(360deg)} }`}</style>
          <p style={{ fontFamily:'Jost,sans-serif', color:'#64748B' }}>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const upcomingTrips   = bookings.filter(b => ['upcoming','confirmed','pending'].includes(b.status));
  const completedTrips  = bookings.filter(b => b.status === 'completed');
  const totalSpent      = bookings.filter(b => b.status === 'completed').reduce((s, b) => s + (b.amount || b.grandTotal || 0), 0);

  return (
    <div style={{ minHeight:'100vh', background:'#F8FAFC', fontFamily:'Jost,sans-serif' }}>

      {/* ── Toast ── */}
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}

      {/* ── Top hero bar ── */}
      <div style={{
        background:'linear-gradient(135deg, #04101E 0%, #083D70 60%, #0D9488 100%)',
        padding:'88px 40px 28px',
        position:'relative', overflow:'hidden',
      }}>
        {/* Decorative */}
        <div style={{ position:'absolute', inset:0, pointerEvents:'none',
          backgroundImage:'radial-gradient(ellipse 60% 60% at 10% 50%, rgba(56,189,248,0.12),transparent 60%), radial-gradient(ellipse 40% 50% at 90% 30%, rgba(45,212,191,0.1),transparent 60%)' }} />

        <div style={{ maxWidth:1240, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, flexWrap:'wrap', position:'relative' }}>
          <div style={{ display:'flex', alignItems:'center', gap:18 }}>
            {/* Avatar */}
            <div style={{
              width:62, height:62, borderRadius:'50%',
              background:'linear-gradient(135deg, #1A6BB5, #0D9488)',
              color:'#fff', fontWeight:700, fontSize:22,
              display:'flex', alignItems:'center', justifyContent:'center',
              border:'3px solid rgba(255,255,255,0.25)',
              boxShadow:'0 4px 20px rgba(0,0,0,0.3)',
              flexShrink:0, fontFamily:'Jost,sans-serif',
            }}>{initials(user.name)}</div>
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:5, flexWrap:'wrap' }}>
                <h1 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:26, fontWeight:600, color:'#fff', lineHeight:1 }}>
                  Welcome back, {user.name?.split(' ')[0]}
                </h1>
                {user.role === 'admin' && (
                  <span style={{
                    padding:'3px 10px', borderRadius:50,
                    background:'rgba(251,191,36,0.2)', border:'1px solid rgba(251,191,36,0.4)',
                    fontSize:10, fontWeight:700, color:'#FCD34D', letterSpacing:'0.08em',
                  }}>👑 ADMIN</span>
                )}
              </div>
              <p style={{ fontSize:12, fontWeight:300, color:'rgba(255,255,255,0.5)', letterSpacing:'0.02em' }}>
                {user.email}
                {user.country && <span>  ·  🌍 {user.country}</span>}
              </p>
            </div>
          </div>

          <div style={{ display:'flex', gap:10 }}>
            <a href="#/planner" style={{
              display:'inline-flex', alignItems:'center', gap:6,
              padding:'9px 20px', borderRadius:50,
              background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.2)',
              color:'#fff', textDecoration:'none',
              fontSize:13, fontWeight:500,
              transition:'all 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.18)'}
              onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,0.1)'}
            >
              ✨ Plan New Trip
            </a>
            <button onClick={doLogout} style={{
              display:'inline-flex', alignItems:'center', gap:6,
              padding:'9px 20px', borderRadius:50,
              background:'rgba(220,38,38,0.15)', border:'1px solid rgba(220,38,38,0.3)',
              color:'#FCA5A5', fontSize:13, fontWeight:500,
              cursor:'pointer', fontFamily:'Jost,sans-serif',
              transition:'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background='rgba(220,38,38,0.25)'; e.currentTarget.style.borderColor='rgba(220,38,38,0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.background='rgba(220,38,38,0.15)'; e.currentTarget.style.borderColor='rgba(220,38,38,0.3)'; }}
            >
              🚪 Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* ── Main layout ── */}
      <div style={{ maxWidth:1240, margin:'0 auto', padding:'32px 40px', display:'flex', gap:28, alignItems:'flex-start' }} className="dash-layout">

        {/* ── Sidebar ── */}
        <aside style={{
          width:220, flexShrink:0,
          background:'#fff', border:'1px solid #E2E8F0',
          borderRadius:16, padding:8,
          position:'sticky', top:90,
          boxShadow:'0 1px 4px rgba(0,0,0,0.04)',
        }}>
          {NAV_ITEMS.map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)}
              style={{
                width:'100%', padding:'11px 14px', borderRadius:10,
                border:'none', cursor:'pointer', textAlign:'left',
                display:'flex', alignItems:'center', gap:10,
                background: activeTab === item.id ? '#EFF6FF' : 'transparent',
                color:      activeTab === item.id ? '#1D4ED8' : '#475569',
                fontWeight: activeTab === item.id ? 600 : 400,
                fontSize:14, transition:'all 0.15s',
                fontFamily:'Jost,sans-serif',
                borderLeft: activeTab === item.id ? '3px solid #1A6BB5' : '3px solid transparent',
              }}>
              <span style={{ fontSize:16 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
          <div style={{ borderTop:'1px solid #E2E8F0', margin:'8px 0', paddingTop:8 }}>
            <button onClick={doLogout} style={{
              width:'100%', padding:'11px 14px', borderRadius:10,
              border:'none', cursor:'pointer', textAlign:'left',
              display:'flex', alignItems:'center', gap:10,
              background:'transparent', color:'#DC2626',
              fontSize:14, fontFamily:'Jost,sans-serif',
              transition:'background 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.background='#FEF2F2'}
              onMouseLeave={e => e.currentTarget.style.background='transparent'}
            >
              <span style={{ fontSize:16 }}>🚪</span> Sign Out
            </button>
          </div>
        </aside>

        {/* ── Content ── */}
        <div style={{ flex:1, minWidth:0 }}>

          {/* ─── OVERVIEW ─── */}
          {activeTab === 'overview' && (
            <div>
              <p style={{ fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#1A6BB5', marginBottom:8 }}>Dashboard</p>
              <h2 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:28, fontWeight:600, color:'#0F172A', marginBottom:24 }}>
                Your Travel Summary
              </h2>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:16, marginBottom:32 }}>
                <StatCard icon="📅" label="Total Trips"     value={bookings.length}         sub={`${completedTrips.length} completed`}     color="#1A6BB5" />
                <StatCard icon="🗺️" label="Upcoming Trips"  value={upcomingTrips.length}    sub="Confirmed & pending"                      color="#0D9488" />
                <StatCard icon="💰" label="Total Spent"     value={`$${totalSpent.toLocaleString()}`} sub="On completed trips"              color="#D97706" />
                <StatCard icon="🌍" label="Account Since"   value={new Date(user.memberSince || user.createdAt).getFullYear()} sub={user.country || 'Global'} color="#7C3AED" />
              </div>

              {upcomingTrips.length > 0 && (
                <div style={{ marginBottom:32 }}>
                  <h3 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:22, color:'#0F172A', marginBottom:16 }}>
                    🗓️ Upcoming Trips
                  </h3>
                  <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                    {upcomingTrips.slice(0,2).map(b => <BookingRow key={b.id || b._id} booking={b} />)}
                  </div>
                </div>
              )}

              <h3 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:22, color:'#0F172A', marginBottom:16 }}>
                ✨ Recommended for You
              </h3>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:16 }}>
                {RECOMMENDED.map(r => (
                  <a key={r.name} href={`#/destination/${r.slug}`} style={{ textDecoration:'none' }}>
                    <div style={{ borderRadius:14, overflow:'hidden', border:'1px solid #E2E8F0', background:'#fff', cursor:'pointer', transition:'all 0.25s' }}
                      onMouseEnter={e => { e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 12px 32px rgba(0,0,0,0.1)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; }}
                    >
                      <img src={r.image} alt={r.name} style={{ width:'100%', height:120, objectFit:'cover' }} />
                      <div style={{ padding:'12px 14px' }}>
                        <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:16, fontWeight:700, color:'#1E293B', marginBottom:4 }}>{r.name}</div>
                        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                          <span style={{ fontSize:11, color:'#1A6BB5', fontWeight:600 }}>{r.category}</span>
                          <span style={{ fontFamily:'Cormorant Garamond,serif', fontSize:17, fontWeight:700, color:'#0E4D8A' }}>from ${r.price}</span>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* ─── BOOKINGS ─── */}
          {activeTab === 'bookings' && (
            <div>
              <p style={{ fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#1A6BB5', marginBottom:8 }}>Bookings</p>
              <h2 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:28, fontWeight:600, color:'#0F172A', marginBottom:24 }}>
                My Bookings
              </h2>
              {bookings.length === 0 ? (
                <div style={{ textAlign:'center', padding:'60px 24px', background:'#fff', borderRadius:16, border:'1px solid #E2E8F0' }}>
                  <span style={{ fontSize:48 }}>✈️</span>
                  <h3 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:24, color:'#1E293B', margin:'16px 0 8px' }}>No bookings yet</h3>
                  <p style={{ color:'#64748B', marginBottom:20 }}>Start planning your Sri Lanka adventure!</p>
                  <a href="#/packages" style={{ padding:'10px 24px', borderRadius:50, background:'#0E4D8A', color:'#fff', textDecoration:'none', fontSize:14, fontWeight:600 }}>
                    Browse Packages →
                  </a>
                </div>
              ) : (
                <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                  {bookings.map(b => <BookingRow key={b.id || b._id} booking={b} />)}
                </div>
              )}
            </div>
          )}

          {/* ─── SAVED TRIPS ─── */}
          {activeTab === 'saved' && (
            <div>
              <p style={{ fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#1A6BB5', marginBottom:8 }}>Saved</p>
              <h2 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:28, fontWeight:600, color:'#0F172A', marginBottom:24 }}>
                AI-Generated Itineraries
              </h2>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:20 }}>
                {MOCK_SAVED.map(t => (
                  <div key={t.id} style={{ background:'#fff', borderRadius:16, overflow:'hidden', border:'1px solid #E2E8F0' }}>
                    <img src={t.image} alt={t.name} style={{ width:'100%', height:150, objectFit:'cover' }} />
                    <div style={{ padding:'18px 20px' }}>
                      <h3 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:17, fontWeight:700, color:'#1E293B', marginBottom:8 }}>{t.name}</h3>
                      <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:14 }}>
                        <span style={{ fontSize:12, color:'#64748B' }}>📅 {t.days} days</span>
                        <span style={{ fontSize:12, color:'#64748B' }}>💰 ${t.budget}</span>
                        {t.interests.map(i => (
                          <span key={i} style={{ padding:'2px 8px', borderRadius:50, background:'#EFF6FF', border:'1px solid #BFDBFE', fontSize:11, color:'#1D4ED8', fontWeight:500 }}>{i}</span>
                        ))}
                      </div>
                      <div style={{ display:'flex', gap:8 }}>
                        <a href="#/planner" style={{ flex:1, padding:'8px', borderRadius:8, border:'1.5px solid #E2E8F0', textAlign:'center', fontSize:12, fontWeight:600, color:'#475569', textDecoration:'none' }}>View Plan</a>
                        <a href="#/booking" style={{ flex:1, padding:'8px', borderRadius:8, background:'#0E4D8A', textAlign:'center', fontSize:12, fontWeight:600, color:'#fff', textDecoration:'none' }}>Book This</a>
                      </div>
                    </div>
                  </div>
                ))}
                {/* Add new */}
                <a href="#/planner" style={{ textDecoration:'none' }}>
                  <div style={{
                    background:'#F8FAFC', borderRadius:16,
                    border:'2px dashed #CBD5E1',
                    display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
                    gap:12, padding:'40px 20px', cursor:'pointer', minHeight:280,
                    transition:'border-color 0.2s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.borderColor='#1A6BB5'}
                    onMouseLeave={e => e.currentTarget.style.borderColor='#CBD5E1'}
                  >
                    <span style={{ fontSize:40, opacity:0.4 }}>✨</span>
                    <p style={{ fontSize:14, fontWeight:600, color:'#64748B', textAlign:'center' }}>Generate a new AI trip plan</p>
                    <span style={{ padding:'8px 20px', borderRadius:50, background:'#0E4D8A', color:'#fff', fontSize:13, fontWeight:600 }}>Plan a Trip</span>
                  </div>
                </a>
              </div>
            </div>
          )}

          {/* ─── RECOMMENDED ─── */}
          {activeTab === 'recommended' && (
            <div>
              <p style={{ fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#1A6BB5', marginBottom:8 }}>AI Picks</p>
              <h2 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:28, fontWeight:600, color:'#0F172A', marginBottom:8 }}>
                Curated for You
              </h2>
              <p style={{ fontSize:14, fontWeight:300, color:'#64748B', marginBottom:28, lineHeight:1.7 }}>
                Personalised recommendations based on your travel history and interests.
              </p>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:20 }}>
                {RECOMMENDED.map(r => (
                  <a key={r.name} href={`#/destination/${r.slug}`} style={{ textDecoration:'none' }}>
                    <div style={{ borderRadius:16, overflow:'hidden', border:'1px solid #E2E8F0', background:'#fff', transition:'all 0.25s' }}
                      onMouseEnter={e => { e.currentTarget.style.transform='translateY(-5px)'; e.currentTarget.style.boxShadow='0 16px 40px rgba(0,0,0,0.1)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; }}
                    >
                      <img src={r.image} alt={r.name} style={{ width:'100%', height:160, objectFit:'cover' }} />
                      <div style={{ padding:'16px 18px' }}>
                        <h3 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:19, fontWeight:700, color:'#1E293B', marginBottom:6 }}>{r.name}</h3>
                        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
                          <span style={{ padding:'3px 10px', borderRadius:50, background:'#EFF6FF', color:'#1D4ED8', fontSize:11, fontWeight:600 }}>{r.category}</span>
                          <span style={{ fontFamily:'Cormorant Garamond,serif', fontSize:20, fontWeight:700, color:'#0E4D8A' }}>from ${r.price}</span>
                        </div>
                        <div style={{ display:'block', width:'100%', padding:'9px', borderRadius:8, background:'#0E4D8A', textAlign:'center', color:'#fff', fontSize:12, fontWeight:600 }}>
                          Explore →
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* ─── SETTINGS ─── */}
          {activeTab === 'settings' && (
            <div>
              <p style={{ fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#1A6BB5', marginBottom:8 }}>Account</p>
              <h2 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:28, fontWeight:600, color:'#0F172A', marginBottom:24 }}>
                Account Settings
              </h2>

              {/* Profile form */}
              <form onSubmit={handleSaveProfile}>
                <div style={{ background:'#fff', border:'1px solid #E2E8F0', borderRadius:16, padding:'28px 32px', marginBottom:20, boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
                  <h3 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:20, fontWeight:600, color:'#0F172A', marginBottom:20, paddingBottom:16, borderBottom:'1px solid #F1F5F9' }}>
                    Personal Information
                  </h3>

                  {/* Avatar preview */}
                  <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:24 }}>
                    <div style={{
                      width:64, height:64, borderRadius:'50%',
                      background:'linear-gradient(135deg, #1A6BB5, #0D9488)',
                      color:'#fff', fontSize:22, fontWeight:700,
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontFamily:'Jost,sans-serif',
                    }}>{initials(settingName || user.name)}</div>
                    <div>
                      <p style={{ fontSize:14, fontWeight:600, color:'#1E293B', marginBottom:2 }}>{settingName || user.name}</p>
                      <p style={{ fontSize:12, color:'#94A3B8' }}>
                        Member since {new Date(user.memberSince || user.createdAt || Date.now()).toLocaleDateString('en-US', { month:'long', year:'numeric' })}
                      </p>
                    </div>
                  </div>

                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
                    <SettingInput label="Full name"    value={settingName}    onChange={setSettingName}    placeholder="Your full name" />
                    <SettingInput label="Email address" value={settingEmail} type="email" disabled placeholder="your@email.com" />
                  </div>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                    <SettingInput label="Country"  value={settingCountry} onChange={setSettingCountry} placeholder="e.g. United Kingdom" />
                    <SettingInput label="Phone"    value={settingPhone}   onChange={setSettingPhone}   placeholder="e.g. +44 7700 900000" type="tel" />
                  </div>

                  <div style={{ display:'flex', justifyContent:'flex-end', marginTop:24, gap:10 }}>
                    <button type="button"
                      onClick={() => { setSettingName(user.name||''); setSettingCountry(user.country||''); setSettingPhone(user.phone||''); }}
                      style={{ padding:'10px 24px', borderRadius:50, border:'1.5px solid #E2E8F0', background:'transparent', fontSize:13, fontWeight:600, color:'#64748B', cursor:'pointer', fontFamily:'Jost,sans-serif', transition:'all 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.background='#F8FAFC'}
                      onMouseLeave={e => e.currentTarget.style.background='transparent'}
                    >
                      Reset
                    </button>
                    <button type="submit" disabled={saving}
                      style={{ padding:'10px 28px', borderRadius:50, border:'none', background: saving ? '#93C5FD' : '#0E4D8A', color:'#fff', fontSize:13, fontWeight:600, cursor: saving ? 'not-allowed' : 'pointer', fontFamily:'Jost,sans-serif', boxShadow:'0 4px 16px rgba(14,77,138,0.25)', transition:'all 0.2s' }}>
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </form>

              {/* Change password form */}
              <form onSubmit={handleChangePassword}>
                <div style={{ background:'#fff', border:'1px solid #E2E8F0', borderRadius:16, padding:'28px 32px', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
                  <h3 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:20, fontWeight:600, color:'#0F172A', marginBottom:20, paddingBottom:16, borderBottom:'1px solid #F1F5F9' }}>
                    Change Password
                  </h3>
                  <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                    <SettingInput label="Current password"  value={curPw}  onChange={setCurPw}  type="password" placeholder="Your current password" />
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                      <SettingInput label="New password"     value={newPw}  onChange={setNewPw}  type="password" placeholder="Min. 8 characters" />
                      <SettingInput label="Confirm password" value={confPw} onChange={setConfPw} type="password" placeholder="Repeat new password" />
                    </div>
                  </div>
                  <div style={{ display:'flex', justifyContent:'flex-end', marginTop:24 }}>
                    <button type="submit" disabled={pwSaving}
                      style={{ padding:'10px 28px', borderRadius:50, border:'none', background: pwSaving ? '#93C5FD' : '#0E4D8A', color:'#fff', fontSize:13, fontWeight:600, cursor: pwSaving ? 'not-allowed' : 'pointer', fontFamily:'Jost,sans-serif', boxShadow:'0 4px 16px rgba(14,77,138,0.25)', transition:'all 0.2s' }}>
                      {pwSaving ? 'Saving...' : 'Change Password'}
                    </button>
                  </div>
                </div>
              </form>

              {/* Danger zone */}
              <div style={{ background:'#FEF2F2', border:'1px solid #FECACA', borderRadius:16, padding:'20px 28px', marginTop:20 }}>
                <h3 style={{ fontFamily:'Cormorant Garamond,serif', fontSize:18, fontWeight:600, color:'#B91C1C', marginBottom:8 }}>
                  Danger Zone
                </h3>
                <p style={{ fontSize:13, color:'#DC2626', marginBottom:16, lineHeight:1.6 }}>
                  Signing out will end your session on this device.
                </p>
                <button onClick={doLogout} style={{
                  padding:'9px 22px', borderRadius:50,
                  background:'#DC2626', border:'none',
                  color:'#fff', fontSize:13, fontWeight:600,
                  cursor:'pointer', fontFamily:'Jost,sans-serif',
                  transition:'all 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background='#B91C1C'}
                  onMouseLeave={e => e.currentTarget.style.background='#DC2626'}
                >
                  Sign Out of Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .dash-layout { flex-direction: column !important; padding: 16px 16px 60px !important; }
          .dash-layout aside { width: 100% !important; position: static !important; flex-direction: row; display: flex; overflow-x: auto; padding: 4px; gap: 4px; }
          .dash-layout aside button { flex-shrink: 0; }
        }
        @media (max-width: 600px) {
          div[style*="padding: 88px 40px"] { padding: 88px 16px 24px !important; }
        }
      `}</style>
    </div>
  );
}