// ============================================================
// CEYLON TOURS — Navbar (Updated)
// src/components/layout/Navbar.jsx
// ── Changes from original ──────────────────────────────────
// • Reads logged-in user from localStorage (ct_token / ct_user)
// • When logged in: shows avatar + user name + Logout button
// • When logged out: shows Sign In + Book a Trip
// • Logout clears localStorage and redirects to homepage
// • User dropdown on hover shows Dashboard + Sign Out links
// ============================================================

import { useState, useEffect, useRef } from 'react';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Destinations', href: '#/destinations' },
  { label: 'Packages',     href: '#/packages'     },
  { label: 'AI Planner',   href: '#/planner'      },
  { label: 'Gallery',      href: '#/gallery'      },
];

// ── Auth helpers ─────────────────────────────────────────────
const getUser  = () => {
  try { return JSON.parse(localStorage.getItem('ct_user')); }
  catch { return null; }
};
const getToken = () => localStorage.getItem('ct_token');

const doLogout = () => {
  localStorage.removeItem('ct_token');
  localStorage.removeItem('ct_user');
  window.location.hash = '#/';
  window.location.reload();
};

// ── Avatar initials helper ────────────────────────────────────
const initials = (name = '') =>
  name.trim().split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [activeLink,  setActive]      = useState('');
  const [user,        setUser]        = useState(null);
  const [dropOpen,    setDropOpen]    = useState(false);
  const dropRef = useRef(null);

  // ── Sync user from localStorage on every hash change ────────
  useEffect(() => {
    const sync = () => {
      setUser(getToken() ? getUser() : null);
      const hash  = window.location.hash.replace('#', '');
      const match = NAV_LINKS.find(l => l.href === '#' + hash);
      setActive(match?.label || '');
    };
    sync();
    window.addEventListener('hashchange', sync);
    window.addEventListener('storage',    sync); // tab sync
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('storage',    sync);
    };
  }, []);

  // ── Scroll shadow ────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Close dropdown when clicking outside ────────────────────
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // ── Close mobile menu on nav ─────────────────────────────────
  useEffect(() => { setMenuOpen(false); }, [activeLink]);

  const isLoggedIn = !!user;

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={styles.nav}>

        {/* Logo */}
        <a href="#/" className={styles.logo} aria-label="CeylonTours home">
          <span className={styles.logoMark}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="13" fill="var(--color-ocean-600)" />
              <path d="M14 6 C10 6 7 9 7 13 C7 18 14 22 14 22 C14 22 21 18 21 13 C21 9 18 6 14 6Z"
                fill="white" opacity="0.9"/>
              <circle cx="14" cy="13" r="3" fill="var(--color-ocean-600)"/>
            </svg>
          </span>
          <span className={styles.logoText}>
            Ceylon<span className={styles.logoAccent}>Tours</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <ul className={styles.links}>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a href={href}
                className={`${styles.link} ${activeLink === label ? styles.linkActive : ''}`}>
                {label}
                <span className={styles.linkUnderline} />
              </a>
            </li>
          ))}
        </ul>

        {/* ── Actions (right side) ── */}
        <div className={styles.actions}>

          {isLoggedIn ? (
            /* ── LOGGED IN: user dropdown ── */
            <div ref={dropRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setDropOpen(v => !v)}
                className={styles.userBtn}
                aria-label="User menu"
                aria-expanded={dropOpen}
              >
                {/* Avatar circle */}
                <span className={styles.avatarCircle}>
                  {initials(user?.name)}
                </span>
                {/* Name */}
                <span className={styles.userName}>
                  {user?.name?.split(' ')[0]}
                </span>
                {/* Chevron */}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                  style={{ transition: 'transform 0.2s', transform: dropOpen ? 'rotate(180deg)' : 'none' }}>
                  <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>

              {/* Dropdown */}
              {dropOpen && (
                <div className={styles.dropdown}>
                  {/* User info header */}
                  <div className={styles.dropHeader}>
                    <div className={styles.dropAvatar}>
                      {initials(user?.name)}
                    </div>
                    <div>
                      <p className={styles.dropName}>{user?.name}</p>
                      <p className={styles.dropEmail}>{user?.email}</p>
                      {user?.role === 'admin' && (
                        <span className={styles.adminBadge}>Admin</span>
                      )}
                    </div>
                  </div>
                  <div className={styles.dropDivider} />
                  {/* Links */}
                  <a href="#/dashboard" className={styles.dropItem}
                     onClick={() => setDropOpen(false)}>
                    <span>🏠</span> Dashboard
                  </a>
                  <a href="#/dashboard" className={styles.dropItem}
                     onClick={() => setDropOpen(false)}>
                    <span>📅</span> My Bookings
                  </a>
                  <a href="#/planner" className={styles.dropItem}
                     onClick={() => setDropOpen(false)}>
                    <span>✨</span> AI Trip Planner
                  </a>
                  <div className={styles.dropDivider} />
                  <button className={`${styles.dropItem} ${styles.dropLogout}`}
                    onClick={doLogout}>
                    <span>🚪</span> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* ── LOGGED OUT: sign in + book ── */
            <>
              <a href="#/login"    className={styles.btnGhost}>Sign In</a>
              <a href="#/packages" className={styles.btnPrimary}>
                <span>Book a Trip</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </a>
            </>
          )}
        </div>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}>
        {NAV_LINKS.map(({ label, href }) => (
          <a key={label} href={href} className={styles.mobileLink}
             onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}

        {isLoggedIn ? (
          /* Mobile: logged-in state */
          <div className={styles.mobileUserSection}>
            <div className={styles.mobileUserInfo}>
              <div className={styles.mobileAvatar}>{initials(user?.name)}</div>
              <div>
                <p className={styles.mobileUserName}>{user?.name}</p>
                <p className={styles.mobileUserEmail}>{user?.email}</p>
              </div>
            </div>
            <a href="#/dashboard" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>🏠 Dashboard</a>
            <a href="#/dashboard" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>📅 My Bookings</a>
            <button className={styles.mobileLogoutBtn} onClick={doLogout}>
              🚪 Sign Out
            </button>
          </div>
        ) : (
          <div className={styles.mobileCtas}>
            <a href="#/login"    className={styles.btnGhost}   onClick={() => setMenuOpen(false)}>Sign In</a>
            <a href="#/packages" className={styles.btnPrimary} onClick={() => setMenuOpen(false)}>Book a Trip</a>
          </div>
        )}
      </div>
    </header>
  );
}