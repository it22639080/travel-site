// ============================================================
// CEYLON TOURS — Booking Page
// Route: /booking/:packageId
// Service: booking-service + payment-service (Stripe)
// ============================================================

import { useState } from 'react';
import { Input, Button, Badge, SectionLabel } from '../components/ui';

const PACKAGE = {
  id: 'p2', name: 'Beach & Wildlife', days: 10, price: 1499,
  image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=80',
  destinations: 'Yala · Mirissa · Trincomalee',
  includes: ['4-star hotels', 'Private vehicle', 'Expert naturalist', 'All meals'],
  rating: 4.9, reviewCount: 876,
};

const STEPS = ['Traveller Info', 'Review & Pay', 'Confirmation'];

function StepIndicator({ step }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginBottom: 40 }}>
      {STEPS.map((s, i) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: i < step ? 'var(--color-ocean-600)' : i === step ? 'var(--color-ocean-600)' : 'var(--color-slate-200)',
              color: i <= step ? '#fff' : 'var(--color-slate-400)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 700, transition: 'all 0.3s',
            }}>{i < step ? '✓' : i + 1}</div>
            <span style={{ fontSize: 11, fontWeight: 600, color: i === step ? 'var(--color-ocean-600)' : 'var(--color-slate-400)', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>{s}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div style={{ width: 64, height: 2, margin: '0 8px', marginBottom: 20, background: i < step ? 'var(--color-ocean-400)' : 'var(--color-slate-200)', transition: 'background 0.3s' }} />
          )}
        </div>
      ))}
    </div>
  );
}

export default function BookingPage() {
  const [step, setStep]     = useState(0);
  const [paying, setPaying] = useState(false);
  const [form, setForm]     = useState({
    firstName:'', lastName:'', email:'', phone:'',
    arrival:'', departure:'', travellers:2, requests:'',
    cardNum:'', cardExpiry:'', cardCVC:'', cardName:'',
  });

  const totalPrice = PACKAGE.price * form.travellers;

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handlePay = () => {
    setPaying(true);
    setTimeout(() => { setPaying(false); setStep(2); }, 2000);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg-soft)', fontFamily: 'var(--font-body)' }}>

      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, var(--color-ocean-800), var(--color-ocean-700))',
        padding: '80px 40px 40px',
      }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
            <a href="/" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>Home</a>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>›</span>
            <a href="/packages" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>Packages</a>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>›</span>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>Booking</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, color: '#fff', marginBottom: 8 }}>
            Complete Your Booking
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)' }}>Secure checkout — your data is encrypted and protected.</p>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: '0 auto', padding: '40px 40px 80px', display: 'grid', gridTemplateColumns: '1fr 340px', gap: 28, alignItems: 'flex-start' }} className="booking-grid">

        {/* Left — form */}
        <div>
          <StepIndicator step={step} />

          {/* Step 0 — Traveller info */}
          {step === 0 && (
            <div style={{ background: '#fff', borderRadius: 20, border: '1px solid var(--color-border)', padding: '36px 40px', boxShadow: 'var(--shadow-sm)' }}>
              <SectionLabel>Traveller Information</SectionLabel>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--color-slate-800)', marginBottom: 28 }}>
                Tell us about your group
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                <Input label="First name" placeholder="Sarah" icon="👤"
                  value={form.firstName} onChange={e => set('firstName', e.target.value)} />
                <Input label="Last name" placeholder="Mitchell" icon="👤"
                  value={form.lastName} onChange={e => set('lastName', e.target.value)} />
                <Input label="Email address" type="email" placeholder="sarah@example.com" icon="✉️"
                  value={form.email} onChange={e => set('email', e.target.value)} />
                <Input label="Phone number" type="tel" placeholder="+44 7700 000000" icon="📞"
                  value={form.phone} onChange={e => set('phone', e.target.value)} />
                <Input label="Arrival date" type="date"
                  value={form.arrival} onChange={e => set('arrival', e.target.value)} />
                <Input label="Departure date" type="date"
                  value={form.departure} onChange={e => set('departure', e.target.value)} />
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-slate-700)', display: 'block', marginBottom: 6 }}>Travellers</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <button onClick={() => set('travellers', Math.max(1, form.travellers - 1))}
                      style={{ width: 36, height: 36, borderRadius: '50%', border: '1.5px solid var(--color-border)', background: '#fff', fontSize: 18, cursor: 'pointer' }}>−</button>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--color-ocean-700)', minWidth: 28, textAlign: 'center' }}>{form.travellers}</span>
                    <button onClick={() => set('travellers', Math.min(20, form.travellers + 1))}
                      style={{ width: 36, height: 36, borderRadius: '50%', border: '1.5px solid var(--color-border)', background: '#fff', fontSize: 18, cursor: 'pointer' }}>+</button>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 20 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-slate-700)', display: 'block', marginBottom: 6 }}>Special requests (optional)</label>
                <textarea
                  placeholder="Dietary requirements, accessibility needs, celebration arrangements..."
                  value={form.requests} onChange={e => set('requests', e.target.value)}
                  style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 14, fontFamily: 'var(--font-body)', resize: 'vertical', minHeight: 80, outline: 'none', boxSizing: 'border-box', color: 'var(--color-slate-800)' }}
                />
              </div>
              <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
                <Button size="lg" onClick={() => setStep(1)}>Continue to Payment →</Button>
              </div>
            </div>
          )}

          {/* Step 1 — Payment */}
          {step === 1 && (
            <div style={{ background: '#fff', borderRadius: 20, border: '1px solid var(--color-border)', padding: '36px 40px', boxShadow: 'var(--shadow-sm)' }}>
              <SectionLabel>Payment</SectionLabel>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--color-slate-800)', marginBottom: 8 }}>
                Secure Card Payment
              </h2>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 28 }}>
                {['🔒 SSL Secured', 'Stripe Protected', 'PCI Compliant'].map(t => (
                  <span key={t} style={{ fontSize: 11, color: 'var(--color-slate-500)', background: 'var(--color-slate-100)', padding: '3px 10px', borderRadius: 'var(--radius-full)', fontWeight: 500 }}>{t}</span>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <Input label="Cardholder name" placeholder="Sarah Mitchell" icon="👤"
                  value={form.cardName} onChange={e => set('cardName', e.target.value)} />
                <Input label="Card number" placeholder="1234 5678 9012 3456" icon="💳"
                  value={form.cardNum}
                  onChange={e => set('cardNum', e.target.value.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim().slice(0,19))} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                  <Input label="Expiry date" placeholder="MM/YY"
                    value={form.cardExpiry}
                    onChange={e => set('cardExpiry', e.target.value.replace(/\D/g,'').replace(/(\d{2})(\d)/,'$1/$2').slice(0,5))} />
                  <Input label="CVC" placeholder="123" type="password"
                    value={form.cardCVC}
                    onChange={e => set('cardCVC', e.target.value.slice(0,3))} />
                </div>
              </div>

              {/* Booking summary */}
              <div style={{ marginTop: 28, background: 'var(--color-bg-soft)', border: '1px solid var(--color-border)', borderRadius: 12, padding: '18px 20px', fontSize: 14 }}>
                <div style={{ fontWeight: 700, color: 'var(--color-slate-700)', marginBottom: 12 }}>Order Summary</div>
                {[
                  [`${PACKAGE.name} × ${form.travellers}`, `$${(PACKAGE.price * form.travellers).toLocaleString()}`],
                  ['Taxes & fees (10%)', `$${Math.round(totalPrice * 0.1).toLocaleString()}`],
                ].map(([l, v]) => (
                  <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-border)', color: 'var(--color-slate-600)' }}>
                    <span>{l}</span><span>{v}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, fontWeight: 700, color: 'var(--color-slate-800)', fontSize: 16 }}>
                  <span>Total</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--color-ocean-700)' }}>
                    ${Math.round(totalPrice * 1.1).toLocaleString()}
                  </span>
                </div>
              </div>

              <div style={{ marginTop: 24, display: 'flex', gap: 12, justifyContent: 'space-between' }}>
                <Button variant="secondary" onClick={() => setStep(0)}>← Back</Button>
                <Button size="lg" loading={paying} onClick={handlePay} icon="🔒">
                  {paying ? 'Processing…' : `Pay $${Math.round(totalPrice * 1.1).toLocaleString()}`}
                </Button>
              </div>
            </div>
          )}

          {/* Step 2 — Confirmation */}
          {step === 2 && (
            <div style={{
              background: '#fff', borderRadius: 20, border: '1px solid var(--color-border)',
              padding: '60px 48px', textAlign: 'center', boxShadow: 'var(--shadow-sm)',
            }}>
              <div style={{
                width: 80, height: 80, borderRadius: '50%',
                background: '#F0FDF4', border: '2px solid #BBF7D0',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 36, margin: '0 auto 24px',
              }}>✓</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, color: 'var(--color-slate-800)', marginBottom: 12 }}>
                Booking Confirmed!
              </h2>
              <p style={{ fontSize: 16, color: 'var(--color-slate-500)', marginBottom: 32, maxWidth: 400, margin: '0 auto 32px' }}>
                Your adventure is booked. Check your email for the full itinerary and hotel vouchers.
              </p>
              <div style={{ background: 'var(--color-ocean-50)', border: '1px solid var(--color-ocean-100)', borderRadius: 12, padding: '16px 24px', display: 'inline-block', marginBottom: 32 }}>
                <div style={{ fontSize: 12, color: 'var(--color-ocean-500)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Booking Reference</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--color-ocean-700)', letterSpacing: '0.08em' }}>CT-{Math.random().toString(36).substring(2,8).toUpperCase()}</div>
              </div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button href="/dashboard" variant="secondary">View My Bookings</Button>
                <Button href="/" icon="✈️">Plan Another Trip</Button>
              </div>
            </div>
          )}
        </div>

        {/* Right — Package summary */}
        <div style={{ position: 'sticky', top: 80 }}>
          <div style={{ background: '#fff', borderRadius: 20, border: '1px solid var(--color-border)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
            <img src={PACKAGE.image} alt={PACKAGE.name} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
            <div style={{ padding: '20px 22px' }}>
              <Badge color="blue">🌟 Most Popular</Badge>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--color-slate-800)', margin: '10px 0 4px' }}>{PACKAGE.name}</h3>
              <p style={{ fontSize: 12, color: 'var(--color-slate-500)', marginBottom: 14 }}>📍 {PACKAGE.destinations}</p>
              <div style={{ fontSize: 12, color: 'var(--color-slate-500)', display: 'flex', gap: 16, marginBottom: 16 }}>
                <span>📅 {PACKAGE.days} days</span>
                <span>⭐ {PACKAGE.rating} ({PACKAGE.reviewCount})</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
                {PACKAGE.includes.map(f => (
                  <span key={f} style={{ fontSize: 12, color: 'var(--color-slate-600)', display: 'flex', gap: 6 }}>
                    <span style={{ color: '#15803D', fontWeight: 700 }}>✓</span>{f}
                  </span>
                ))}
              </div>
              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--color-slate-400)' }}>per person</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--color-ocean-700)' }}>${PACKAGE.price}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 12, color: 'var(--color-slate-400)' }}>{form.travellers} traveller{form.travellers > 1 ? 's' : ''}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--color-slate-800)' }}>${totalPrice.toLocaleString()}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust badges */}
          <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {['🔒 Secure Payment','📋 Free Cancellation','🌟 Best Price Guarantee','🎧 24/7 Support'].map(t => (
              <div key={t} style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 10, padding: '10px 12px', fontSize: 12, color: 'var(--color-slate-600)', fontWeight: 500 }}>{t}</div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .booking-grid { grid-template-columns: 1fr !important; }
          .booking-grid > :nth-child(2) { position: static !important; }
        }
      `}</style>
    </div>
  );
}