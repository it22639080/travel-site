// ============================================================
// CEYLON TOURS — AI Trip Planner Page
// Route: /planner
// Service: ai-service (via API Gateway)
// ============================================================

import { useState } from 'react';
import { Button, Badge, Input, SectionLabel } from '../components/ui';
import { useIntersection } from '../hooks/useIntersection';

const INTERESTS = [
  { id:'beach',     label:'Beach & Ocean',   icon:'🏖️' },
  { id:'wildlife',  label:'Wildlife Safari',  icon:'🐘' },
  { id:'culture',   label:'Culture & History',icon:'🏛️' },
  { id:'adventure', label:'Hiking & Sports',  icon:'🧗' },
  { id:'food',      label:'Food & Cuisine',   icon:'🍛' },
  { id:'wellness',  label:'Wellness & Spa',   icon:'🧘' },
  { id:'photography',label:'Photography',     icon:'📸' },
  { id:'family',    label:'Family Friendly',  icon:'👨‍👩‍👧' },
];

const SAMPLE_ITINERARY = {
  title: '8-Day Sri Lanka Adventure',
  budget: 1200,
  days: [
    { day:1, theme:'Arrival & Colombo',     icon:'✈️', activities:[{time:'14:00',label:'Airport pickup — private transfer to hotel'},{time:'16:00',label:'Colombo city tour: Gangaramaya Temple, Galle Face Green'},{time:'19:30',label:'Welcome dinner at Ministry of Crab, Colombo'}] },
    { day:2, theme:'Sigiriya Rock Fortress', icon:'🏰', activities:[{time:'05:30',label:'Early depart — sunrise at Sigiriya Rock Fortress'},{time:'10:00',label:'Dambulla Cave Temple visit'},{time:'14:00',label:'Village cycle tour & cooking class'}] },
    { day:3, theme:'Kandy & Highlands',      icon:'⛩️', activities:[{time:'08:00',label:'Scenic drive to Kandy via Matale spice gardens'},{time:'12:00',label:'Temple of the Sacred Tooth Relic'},{time:'18:30',label:'Traditional Kandyan cultural dance show'}] },
    { day:4, theme:'Ella Mountain Town',     icon:'🌿', activities:[{time:'06:00',label:'Scenic train journey: Kandy → Ella (4 hrs)'},{time:'11:00',label:'Hike to Little Adam\'s Peak'},{time:'15:00',label:'Nine Arch Bridge photo walk at sunset'}] },
    { day:5, theme:'Yala Wildlife Safari',   icon:'🐆', activities:[{time:'05:30',label:'Full-day Yala National Park jeep safari'},{time:'13:00',label:'Picnic lunch inside the park'},{time:'17:00',label:'Sunset at Yala beach'}] },
    { day:6, theme:'Southern Coast',         icon:'🌊', activities:[{time:'09:00',label:'Galle Fort walking tour with local guide'},{time:'14:00',label:'Check in to Mirissa beach hotel'},{time:'16:00',label:'Surfing lesson at Mirissa'}] },
    { day:7, theme:'Whale Watching Day',     icon:'🐋', activities:[{time:'06:00',label:'Blue whale watching boat tour (3–4 hrs)'},{time:'11:00',label:'Snorkelling at Pigeon Island'},{time:'15:00',label:'Beach yoga & spa at resort'}] },
    { day:8, theme:'Departure',             icon:'✈️', activities:[{time:'09:00',label:'Final breakfast & beach walk'},{time:'12:00',label:'Leisurely drive to Colombo airport'},{time:'16:00',label:'Depart Sri Lanka — safe travels!'}] },
  ],
};

/* ── Step indicator ── */
function StepBar({ step }) {
  const steps = ['Your Trip', 'Preferences', 'Generate'];
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginBottom: 40 }}>
      {steps.map((s, i) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: i < step ? 'var(--color-ocean-600)' : i === step ? '#fff' : 'rgba(255,255,255,0.1)',
              border: i === step ? '2px solid var(--color-ocean-400)' : '2px solid transparent',
              color: i < step ? '#fff' : i === step ? 'var(--color-ocean-700)' : 'rgba(255,255,255,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, fontWeight: 700,
              transition: 'all 0.3s',
            }}>
              {i < step ? '✓' : i + 1}
            </div>
            <span style={{
              fontSize: 11, fontWeight: 600, letterSpacing: '0.06em',
              color: i === step ? '#fff' : 'rgba(255,255,255,0.4)',
              textTransform: 'uppercase',
            }}>{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div style={{
              width: 80, height: 2, margin: '0 8px',
              background: i < step ? 'var(--color-ocean-400)' : 'rgba(255,255,255,0.1)',
              marginBottom: 20, transition: 'background 0.3s',
            }} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Day card ── */
function DayCard({ day, index }) {
  const [open, setOpen] = useState(index < 2);
  const { ref, isVisible } = useIntersection();
  return (
    <div ref={ref} style={{
      background: '#fff', borderRadius: 16,
      border: '1px solid var(--color-border)',
      overflow: 'hidden',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateX(0)' : 'translateX(-24px)',
      transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 60}ms`,
      boxShadow: 'var(--shadow-sm)',
    }}>
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', padding: '18px 22px',
          display: 'flex', alignItems: 'center', gap: 14,
          background: open ? 'var(--color-ocean-50)' : '#fff',
          border: 'none', cursor: 'pointer',
          borderBottom: open ? '1px solid var(--color-ocean-100)' : 'none',
          transition: 'background 0.2s',
          textAlign: 'left',
        }}>
        <span style={{
          width: 40, height: 40, borderRadius: 10,
          background: 'linear-gradient(135deg, var(--color-ocean-600), var(--color-teal-500))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20, flexShrink: 0,
        }}>{day.icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-ocean-500)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Day {day.day}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--color-slate-800)' }}>
            {day.theme}
          </div>
        </div>
        <span style={{
          fontSize: 18, color: 'var(--color-ocean-400)',
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s',
        }}>▾</span>
      </button>

      {/* Activities */}
      {open && (
        <div style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {day.activities.map((a, i) => (
            <div key={i} style={{
              display: 'flex', gap: 14, alignItems: 'flex-start',
            }}>
              <div style={{
                fontSize: 11, fontWeight: 700, color: 'var(--color-ocean-600)',
                background: 'var(--color-ocean-50)', border: '1px solid var(--color-ocean-100)',
                borderRadius: 6, padding: '3px 8px', whiteSpace: 'nowrap', flexShrink: 0,
                minWidth: 52,
              }}>{a.time}</div>
              <div style={{ fontSize: 14, color: 'var(--color-slate-700)', lineHeight: 1.5 }}>
                {a.label}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Main Page ── */
export default function PlannerPage() {
  const [step, setStep]       = useState(0);
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [form, setForm]       = useState({
    from: '', arrival: '', departure: '',
    travellers: 2, budget: 1500,
    interests: ['beach', 'culture'],
    pace: 'moderate',
  });

  const toggle = (id) => setForm(f => ({
    ...f,
    interests: f.interests.includes(id)
      ? f.interests.filter(i => i !== id)
      : [...f.interests, id],
  }));

  const generate = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setGenerated(true); }, 2200);
  };

  return (
    <div style={{ minHeight: '100vh', fontFamily: 'var(--font-body)' }}>

      {/* ── Top banner ── */}
      <div style={{
        background: 'linear-gradient(135deg, var(--color-ocean-800) 0%, var(--color-ocean-700) 60%, #0D9488 100%)',
        padding: '100px 40px 64px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Mesh */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 15% 50%, rgba(96,165,250,0.2), transparent 50%), radial-gradient(circle at 85% 30%, rgba(45,212,191,0.15), transparent 50%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <Badge color="teal">✨ Powered by AI</Badge>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 5vw, 60px)',
            fontWeight: 700, color: '#fff',
            lineHeight: 1.1, letterSpacing: '-0.02em',
            margin: '20px 0 16px',
          }}>
            Plan Your Perfect<br />
            <em style={{ fontWeight: 400, color: '#BAE6FD' }}>Sri Lanka Journey</em>
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.6)', maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
            Tell us about your dream trip. Our AI builds a personalised day-by-day itinerary in seconds.
          </p>
          <StepBar step={step} />
        </div>
      </div>

      {/* ── Form / Result ── */}
      <div style={{ background: 'var(--color-bg-soft)', padding: '48px 40px 80px' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>

          {!generated ? (
            <div style={{
              background: '#fff', borderRadius: 24,
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-md)',
              overflow: 'hidden',
            }}>
              {/* Step 0 — basics */}
              {step === 0 && (
                <div style={{ padding: '40px 48px' }}>
                  <SectionLabel>Basic Details</SectionLabel>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--color-slate-800)', marginBottom: 32 }}>
                    Tell us about your trip
                  </h2>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="form-grid">
                    <Input label="Flying from" placeholder="e.g. London, Tokyo, Sydney" icon="✈️"
                      value={form.from} onChange={e => setForm(f => ({ ...f, from: e.target.value }))} />
                    <div style={{ gridColumn: '1 / -1' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                        <Input label="Arrival date" type="date"
                          value={form.arrival} onChange={e => setForm(f => ({ ...f, arrival: e.target.value }))} />
                        <Input label="Departure date" type="date"
                          value={form.departure} onChange={e => setForm(f => ({ ...f, departure: e.target.value }))} />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-slate-700)', display: 'block', marginBottom: 6 }}>
                        Number of travellers
                      </label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <button onClick={() => setForm(f => ({ ...f, travellers: Math.max(1, f.travellers - 1) }))}
                          style={{ width: 36, height: 36, borderRadius: '50%', border: '1.5px solid var(--color-border)', background: '#fff', fontSize: 18, cursor: 'pointer' }}>−</button>
                        <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--color-ocean-700)', minWidth: 32, textAlign: 'center' }}>{form.travellers}</span>
                        <button onClick={() => setForm(f => ({ ...f, travellers: Math.min(20, f.travellers + 1) }))}
                          style={{ width: 36, height: 36, borderRadius: '50%', border: '1.5px solid var(--color-border)', background: '#fff', fontSize: 18, cursor: 'pointer' }}>+</button>
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-slate-700)', display: 'block', marginBottom: 6 }}>
                        Total budget per person
                      </label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <input type="range" min={500} max={6000} step={100}
                          value={form.budget} onChange={e => setForm(f => ({ ...f, budget: +e.target.value }))}
                          style={{ flex: 1, accentColor: 'var(--color-ocean-600)' }} />
                        <span style={{
                          fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700,
                          color: 'var(--color-ocean-700)', minWidth: 80, textAlign: 'right',
                        }}>${form.budget.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: 36, display: 'flex', justifyContent: 'flex-end' }}>
                    <Button onClick={() => setStep(1)}>Next: Preferences →</Button>
                  </div>
                </div>
              )}

              {/* Step 1 — interests */}
              {step === 1 && (
                <div style={{ padding: '40px 48px' }}>
                  <SectionLabel>Travel Style</SectionLabel>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--color-slate-800)', marginBottom: 8 }}>
                    What excites you most?
                  </h2>
                  <p style={{ fontSize: 14, color: 'var(--color-slate-500)', marginBottom: 28 }}>Select all that apply — our AI will balance them in your itinerary.</p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12, marginBottom: 32 }}>
                    {INTERESTS.map(i => {
                      const sel = form.interests.includes(i.id);
                      return (
                        <button key={i.id} onClick={() => toggle(i.id)}
                          style={{
                            padding: '18px 14px', borderRadius: 14, cursor: 'pointer',
                            border: sel ? '2px solid var(--color-ocean-500)' : '1.5px solid var(--color-border)',
                            background: sel ? 'var(--color-ocean-50)' : '#fff',
                            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                            transition: 'all var(--duration-fast)',
                            boxShadow: sel ? 'var(--shadow-blue)' : 'none',
                          }}>
                          <span style={{ fontSize: 28 }}>{i.icon}</span>
                          <span style={{ fontSize: 12, fontWeight: 600, color: sel ? 'var(--color-ocean-700)' : 'var(--color-slate-600)', textAlign: 'center' }}>{i.label}</span>
                          {sel && <span style={{ fontSize: 10, color: 'var(--color-ocean-500)', fontWeight: 700 }}>✓ Selected</span>}
                        </button>
                      );
                    })}
                  </div>

                  {/* Travel pace */}
                  <div style={{ marginBottom: 32 }}>
                    <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-slate-700)', display: 'block', marginBottom: 12 }}>Travel pace</label>
                    <div style={{ display: 'flex', gap: 10 }}>
                      {['relaxed','moderate','packed'].map(p => (
                        <button key={p} onClick={() => setForm(f => ({ ...f, pace: p }))}
                          style={{
                            flex: 1, padding: '12px', borderRadius: 12, cursor: 'pointer',
                            border: form.pace === p ? '2px solid var(--color-ocean-500)' : '1.5px solid var(--color-border)',
                            background: form.pace === p ? 'var(--color-ocean-50)' : '#fff',
                            fontSize: 13, fontWeight: 600,
                            color: form.pace === p ? 'var(--color-ocean-700)' : 'var(--color-slate-600)',
                            transition: 'all var(--duration-fast)',
                          }}>
                          {p === 'relaxed' ? '😌 Relaxed' : p === 'moderate' ? '🙂 Moderate' : '⚡ Packed'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Button variant="secondary" onClick={() => setStep(0)}>← Back</Button>
                    <Button onClick={() => setStep(2)}>Review & Generate →</Button>
                  </div>
                </div>
              )}

              {/* Step 2 — confirm & generate */}
              {step === 2 && (
                <div style={{ padding: '40px 48px' }}>
                  <SectionLabel>Ready to Generate</SectionLabel>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--color-slate-800)', marginBottom: 28 }}>
                    Your trip summary
                  </h2>

                  <div style={{
                    background: 'var(--color-bg-soft)', border: '1px solid var(--color-border)',
                    borderRadius: 16, padding: '24px', marginBottom: 32,
                  }}>
                    {[
                      ['✈️', 'Flying from', form.from || 'Not specified'],
                      ['📅', 'Dates', form.arrival ? `${form.arrival} → ${form.departure}` : 'Not specified'],
                      ['👥', 'Travellers', `${form.travellers} person${form.travellers > 1 ? 's' : ''}`],
                      ['💰', 'Budget', `$${form.budget.toLocaleString()} per person`],
                      ['⚡', 'Pace', form.pace.charAt(0).toUpperCase() + form.pace.slice(1)],
                      ['🎯', 'Interests', form.interests.map(i => INTERESTS.find(x => x.id === i)?.label).join(', ') || 'None selected'],
                    ].map(([icon, label, value]) => (
                      <div key={label} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                        padding: '10px 0', borderBottom: '1px solid var(--color-border)',
                        gap: 12,
                      }}>
                        <span style={{ fontSize: 13, color: 'var(--color-slate-500)', display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0 }}>
                          {icon} {label}
                        </span>
                        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-slate-800)', textAlign: 'right' }}>{value}</span>
                      </div>
                    ))}
                  </div>

                  <Button fullWidth size="lg" onClick={generate} loading={loading} icon="✨">
                    {loading ? 'AI is building your itinerary...' : 'Generate My Itinerary'}
                  </Button>

                  {loading && (
                    <div style={{ marginTop: 24, textAlign: 'center' }}>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap' }}>
                        {['Analysing your preferences…','Checking best routes…','Selecting top-rated hotels…','Building day-by-day plan…'].map((msg, i) => (
                          <div key={msg} style={{
                            fontSize: 12, color: 'var(--color-slate-500)',
                            animation: `fadeUp 0.5s ease ${i * 0.5}s both`,
                          }}>✓ {msg}</div>
                        ))}
                      </div>
                    </div>
                  )}

                  {!loading && (
                    <div style={{ marginTop: 16, textAlign: 'center' }}>
                      <Button variant="ghost" onClick={() => setStep(1)}>← Edit preferences</Button>
                    </div>
                  )}
                </div>
              )}
            </div>

          ) : (
            /* ── RESULT ── */
            <div>
              {/* Summary card */}
              <div style={{
                background: 'linear-gradient(135deg, var(--color-ocean-700), #0D9488)',
                borderRadius: 22, padding: '36px 44px', marginBottom: 32,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20,
              }}>
                <div>
                  <Badge color="teal">✨ AI Generated</Badge>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 700, color: '#fff', margin: '12px 0 6px' }}>
                    {SAMPLE_ITINERARY.title}
                  </h2>
                  <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.65)' }}>
                    {SAMPLE_ITINERARY.days.length} days · ${form.budget.toLocaleString()} budget · {form.travellers} traveller{form.travellers > 1 ? 's' : ''}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Button variant="white" size="sm" icon="💾">Save Trip</Button>
                  <Button variant="white" size="sm" icon="📤">Share</Button>
                  <Button href="/booking/custom" variant="white" size="sm">Book This Trip →</Button>
                </div>
              </div>

              {/* Days */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {SAMPLE_ITINERARY.days.map((d, i) => <DayCard key={d.day} day={d} index={i} />)}
              </div>

              {/* Regenerate */}
              <div style={{ marginTop: 32, textAlign: 'center', display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button variant="ghost" icon="🔄" onClick={() => { setGenerated(false); setStep(0); }}>
                  Start Over
                </Button>
                <Button href="/booking/custom">
                  Book This Itinerary →
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}