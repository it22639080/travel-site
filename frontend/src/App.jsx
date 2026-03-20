// ============================================================
// CEYLON TOURS — App.jsx (Protected Routes)
// src/App.jsx
// ── Route protection rules ────────────────────────────────
// PUBLIC  — anyone can view (no login needed)
// PRIVATE — must be logged in (redirects to /login if not)
// AUTH    — only for logged-out users (redirects to /dashboard if logged in)
// ADMIN   — must be logged in AND role === 'admin'
// ============================================================

import { useState, useEffect } from 'react';
import './styles/global.css';

// ── Pages ──────────────────────────────────────────────────
import HomePage          from './pages/HomePage';
import DestinationsPage  from './pages/DestinationsPage';
import DestinationDetail from './pages/DestinationDetail';
import PackagesPage      from './pages/PackagesPage';
import PlannerPage       from './pages/PlannerPage';
import BookingPage       from './pages/BookingPage';
import DashboardPage     from './pages/DashboardPage';
import GalleryPage       from './pages/GalleryPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import Chatbot from './components/ui/Chatbot';

// ── Layout ─────────────────────────────────────────────────
import Navbar        from './components/layout/Navbar';
import { Footer }    from './components/sections/Sections';

// ── Auth helpers ────────────────────────────────────────────
const getToken = () => localStorage.getItem('ct_token');
const getUser  = () => {
  try { return JSON.parse(localStorage.getItem('ct_user')); }
  catch { return null; }
};
const isLoggedIn = () => !!getToken() && !!getUser();
const isAdmin    = () => getUser()?.role === 'admin';

// ── Route config ─────────────────────────────────────────────
const ROUTES = {
  '/':               'public',
  '/destinations':   'public',
  '/packages':       'public',
  '/gallery':        'public',
  '/about':          'public',
  '/login':          'auth',
  '/register':       'auth',
  '/planner':        'private',
  '/booking':        'private',
  '/dashboard':      'private',
};

const DYNAMIC_ROUTES = [
  { prefix: '/destination/', type: 'public'  },
  { prefix: '/booking/',     type: 'private' },
];

function getRouteType(route) {
  if (ROUTES[route] !== undefined) return ROUTES[route];
  for (const r of DYNAMIC_ROUTES) {
    if (route.startsWith(r.prefix)) return r.type;
  }
  return 'public';
}

// ── Route hook ──────────────────────────────────────────────
function useRoute() {
  const getPath = () => window.location.hash.replace('#', '') || '/';
  const [route, setRoute] = useState(getPath);
  useEffect(() => {
    const h = () => setRoute(getPath());
    window.addEventListener('hashchange', h);
    return () => window.removeEventListener('hashchange', h);
  }, []);
  return route;
}

function redirectTo(path) {
  window.location.hash = '#' + path;
}

// ── Access Denied Page ──────────────────────────────────────
function AccessDenied({ message, redirectPath, redirectLabel }) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 20,
      background: 'linear-gradient(135deg, #04101E 0%, #083D70 100%)',
      fontFamily: 'Jost, sans-serif',
      padding: 24,
      textAlign: 'center',
    }}>
      <div style={{
        width: 88, height: 88, borderRadius: '50%',
        background: 'rgba(220,38,38,0.15)',
        border: '2px solid rgba(220,38,38,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 38,
        animation: 'lockBounce 0.6s cubic-bezier(0.16,1,0.3,1)',
      }}>🔒</div>

      <div>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(28px,4vw,44px)',
          fontWeight: 600, color: '#fff',
          marginBottom: 10, letterSpacing: '-0.02em',
        }}>
          Access Restricted
        </h1>
        <p style={{
          fontSize: 15, fontWeight: 300,
          color: 'rgba(255,255,255,0.55)',
          maxWidth: 380, lineHeight: 1.75, margin: '0 auto',
        }}>
          {message}
        </p>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <a href={`#${redirectPath}`} style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '13px 32px',
          background: 'linear-gradient(135deg, #1A6BB5, #0D9488)',
          color: '#fff', borderRadius: 50, textDecoration: 'none',
          fontSize: 14, fontWeight: 600, letterSpacing: '0.04em',
          boxShadow: '0 8px 24px rgba(26,107,181,0.4)',
          transition: 'all 0.25s',
        }}
          onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 14px 36px rgba(26,107,181,0.5)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 8px 24px rgba(26,107,181,0.4)'; }}
        >
          {redirectLabel}
        </a>
        <a href="#/" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '13px 28px',
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.15)',
          color: 'rgba(255,255,255,0.65)', borderRadius: 50,
          textDecoration: 'none', fontSize: 14, fontWeight: 400,
          backdropFilter: 'blur(8px)', transition: 'all 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.14)'}
          onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,0.07)'}
        >
          ← Back to home
        </a>
      </div>

      <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.2)', marginTop: 12 }}>
        🌴 CeylonTours · Your data is always safe with us
      </p>

      <style>{`
        @keyframes lockBounce {
          0%  { transform: scale(0.5) rotate(-10deg); opacity: 0; }
          60% { transform: scale(1.15) rotate(5deg); }
          100%{ transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500;600&display=swap');
      `}</style>
    </div>
  );
}

// ── 404 Page ────────────────────────────────────────────────
function NotFound() {
  return (
    <div style={{
      minHeight: '80vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 16,
      fontFamily: 'Jost, sans-serif', padding: 24, textAlign: 'center',
    }}>
      <span style={{ fontSize: 64 }}>🗺️</span>
      <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 600, color: '#1E293B' }}>
        Page not found
      </h2>
      <p style={{ color: '#64748B', fontSize: 15, maxWidth: 360, lineHeight: 1.7 }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <a href="#/" style={{
        padding: '12px 32px', borderRadius: 50, background: '#083D70',
        color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: 14,
        boxShadow: '0 4px 16px rgba(8,61,112,0.25)',
      }}>Back to Home</a>
    </div>
  );
}

// ── Loading screen ──────────────────────────────────────────
function LoadingScreen() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 16, background: '#F8FAFC', fontFamily: 'Jost, sans-serif',
    }}>
      <div style={{
        width: 44, height: 44,
        border: '3px solid #E2E8F0', borderTopColor: '#1A6BB5',
        borderRadius: '50%', animation: 'appSpin 0.7s linear infinite',
      }} />
      <p style={{ color: '#94A3B8', fontSize: 14 }}>Loading...</p>
      <style>{`@keyframes appSpin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ── Bare routes (no Navbar/Footer) ──────────────────────────
const BARE_ROUTES = ['/login', '/register'];

// ══════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════
export default function App() {
  const route        = useRoute();
  const [ready, setReady] = useState(false);

  useEffect(() => { setReady(true); }, []);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [route]);

  if (!ready) return <LoadingScreen />;

  const loggedIn  = isLoggedIn();
  const admin     = isAdmin();
  const routeType = getRouteType(route);
  const isBare    = BARE_ROUTES.includes(route);

  // ── Guards ────────────────────────────────────────────────

  // Already logged in → trying to visit login/register → send to dashboard
  if (routeType === 'auth' && loggedIn) {
    redirectTo('/dashboard');
    return <LoadingScreen />;
  }

  // Not logged in → trying to visit a private page → show access denied
  if (routeType === 'private' && !loggedIn) {
    return (
      <AccessDenied
        message="You need to sign in to access this page. Create a free account to unlock the full CeylonTours experience — AI trip planner, bookings and more."
        redirectPath="/login"
        redirectLabel="Sign In to Continue →"
      />
    );
  }

  // Logged in but not admin → trying admin route
  if (routeType === 'admin' && !admin) {
    return loggedIn ? (
      <AccessDenied
        message="This area is restricted to CeylonTours administrators only."
        redirectPath="/dashboard"
        redirectLabel="Go to Dashboard →"
      />
    ) : (
      <AccessDenied
        message="You need to sign in as an administrator to access this page."
        redirectPath="/login"
        redirectLabel="Sign In →"
      />
    );
  }

  // ── Render ────────────────────────────────────────────────
  const renderPage = () => {
    if (route === '/')                      return <HomePage />;
    if (route === '/destinations')          return <DestinationsPage />;
    if (route === '/packages')              return <PackagesPage />;
    if (route === '/planner')               return <PlannerPage />;
    if (route === '/gallery')               return <GalleryPage />;
    if (route === '/dashboard')             return <DashboardPage />;
    if (route === '/login')                 return <LoginPage />;
    if (route === '/register')              return <RegisterPage />;
    if (route.startsWith('/booking'))       return <BookingPage />;
    if (route.startsWith('/destination/'))  return <DestinationDetail />;
    return <NotFound />;
  };

  if (isBare) return renderPage();

  return (
    <>
      <Navbar />
      <main>{renderPage()}</main>
      <Footer />
       <Chatbot />
    </>
  );
}