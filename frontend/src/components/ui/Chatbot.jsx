// ============================================================
// CEYLON TOURS — Rasa Chatbot Widget
// src/components/ui/Chatbot.jsx
//
// Floating chat widget that talks to Rasa via REST API.
// Calls: POST http://localhost:5005/webhooks/rest/webhook
//
// Add to App.jsx:
//   import Chatbot from './components/ui/Chatbot';
//   <Chatbot /> inside your return (before closing tag)
// ============================================================

import { useState, useRef, useEffect } from 'react';

/* ── Rasa REST endpoint ── */
const RASA_URL = import.meta.env.VITE_RASA_URL || 'http://localhost:5005';
const RASA_ENDPOINT = `${RASA_URL}/webhooks/rest/webhook`;

/* ── Unique sender ID per browser session ── */
const SENDER_ID = `user_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

/* ── Quick suggestion chips ── */
const SUGGESTIONS = [
  '🏖️ Best beaches?',
  '📅 When to visit?',
  '🛂 Visa requirements?',
  '💰 How much does it cost?',
  '🐆 Safari options?',
  '🚂 Train journey?',
];

/* ── Parse markdown bold (**text**) → <strong> ── */
function parseMarkdown(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

/* ── Message bubble ── */
function MessageBubble({ msg }) {
  const isBot = msg.role === 'assistant';
  return (
    <div style={{
      display: 'flex',
      justifyContent: isBot ? 'flex-start' : 'flex-end',
      gap: 8,
      alignItems: 'flex-end',
    }}>
      {/* Bot avatar */}
      {isBot && (
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: 'linear-gradient(135deg, #1A6BB5, #0D9488)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, flexShrink: 0,
        }}>
          🌴
        </div>
      )}

      <div style={{
        maxWidth: '82%',
        padding: '10px 14px',
        borderRadius: isBot ? '14px 14px 14px 2px' : '14px 14px 2px 14px',
        background: isBot ? 'rgba(255,255,255,0.06)' : 'linear-gradient(135deg,#1A6BB5,#0D9488)',
        border: isBot ? '1px solid rgba(255,255,255,0.08)' : 'none',
        fontFamily: 'Jost, sans-serif',
        fontSize: 13,
        fontWeight: 300,
        color: 'rgba(255,255,255,0.88)',
        lineHeight: 1.65,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
      }}>
        {msg.content.split('\n').map((line, i) => (
          <span key={i}>
            {parseMarkdown(line)}
            {i < msg.content.split('\n').length - 1 && <br />}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Typing indicator ── */
function TypingIndicator() {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
      <div style={{
        width: 28, height: 28, borderRadius: '50%',
        background: 'linear-gradient(135deg, #1A6BB5, #0D9488)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13,
      }}>🌴</div>
      <div style={{
        padding: '12px 16px',
        borderRadius: '14px 14px 14px 2px',
        background: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', gap: 5, alignItems: 'center',
      }}>
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            width: 6, height: 6, borderRadius: '50%',
            background: 'rgba(255,255,255,0.4)', display: 'inline-block',
            animation: `dotBounce 1.2s ${i * 0.2}s ease-in-out infinite`,
          }} />
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN CHATBOT COMPONENT
══════════════════════════════════════════════════════════ */
export default function Chatbot() {
  const [open,     setOpen]     = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Ayubowan! 🙏 I\'m Maya, your Sri Lanka travel expert from CeylonTours.\n\nAsk me anything about beaches, wildlife, culture, transport, visas or booking — I\'m here to help plan your perfect trip!',
    },
  ]);
  const [input,   setInput]   = useState('');
  const [loading, setLoading] = useState(false);
  const [unread,  setUnread]  = useState(0);
  const [error,   setError]   = useState(false);

  const endRef   = useRef(null);
  const inputRef = useRef(null);

  /* Scroll to bottom on new message */
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  /* Focus input and clear unread when opened */
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 120);
      setUnread(0);
    }
  }, [open]);

  /* Send message to Rasa */
  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;

    setInput('');
    setError(false);

    /* Add user message immediately */
    setMessages(prev => [...prev, { role: 'user', content: msg }]);
    setLoading(true);

    try {
      const res = await fetch(RASA_ENDPOINT, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sender: SENDER_ID, message: msg }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json(); // array of { text, ... }

      if (!data || data.length === 0) {
        /* Rasa returned empty — use fallback */
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: "I'm not sure about that one! Try asking about Sri Lanka destinations, best time to visit, transport, visas or our tour packages. 🌴",
        }]);
      } else {
        /* Add each Rasa response as a separate bubble */
        const botMessages = data
          .filter(r => r.text)
          .map(r => ({ role: 'assistant', content: r.text }));

        setMessages(prev => [...prev, ...botMessages]);

        if (!open) setUnread(u => u + botMessages.length);
      }

    } catch (err) {
      setError(true);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "⚠️ I can't connect to the chat server right now.\n\nMake sure Rasa is running:\n1. Open a terminal in the rasa-chatbot/ folder\n2. Run: rasa run --enable-api --cors \"*\"",
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      {/* ── Chat window ── */}
      {open && (
        <div style={{
          position: 'fixed',
          bottom: 88,
          right: 24,
          zIndex: 9990,
          width: 370,
          height: 540,
          background: '#04101E',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 20,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 24px 80px rgba(0,0,0,0.55)',
          overflow: 'hidden',
          animation: 'chatOpen .3s cubic-bezier(.16,1,.3,1)',
          fontFamily: 'Jost, sans-serif',
        }}>

          {/* Header */}
          <div style={{
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: 'linear-gradient(135deg, #083D70, #0D4A3E)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            flexShrink: 0,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'rgba(255,255,255,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, flexShrink: 0,
            }}>🌴</div>

            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#fff', marginBottom: 2 }}>
                Maya
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: error ? '#F87171' : '#4ADE80',
                  display: 'inline-block',
                  animation: error ? 'none' : 'pulse 2s infinite',
                }} />
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>
                  {error ? 'Disconnected' : 'Sri Lanka Travel Expert'}
                </span>
              </div>
            </div>

            {/* Clear chat */}
            <button
              onClick={() => setMessages([{
                role: 'assistant',
                content: 'Ayubowan! 🙏 How can I help you plan your Sri Lanka trip?',
              }])}
              title="Clear chat"
              style={{
                background: 'none', border: 'none',
                color: 'rgba(255,255,255,0.35)',
                fontSize: 13, cursor: 'pointer', padding: 4,
                transition: 'color 0.2s', marginRight: 4,
              }}
              onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.7)'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}
            >🗑️</button>

            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              style={{
                background: 'none', border: 'none',
                color: 'rgba(255,255,255,0.35)',
                fontSize: 18, cursor: 'pointer', padding: 4,
                transition: 'color 0.2s', lineHeight: 1,
              }}
              onMouseEnter={e => e.target.style.color = '#fff'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}
            >✕</button>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(255,255,255,0.1) transparent',
          }}>
            {messages.map((m, i) => (
              <MessageBubble key={i} msg={m} />
            ))}

            {/* Typing indicator */}
            {loading && <TypingIndicator />}

            {/* Suggestion chips — only on first message */}
            {messages.length === 1 && !loading && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 4 }}>
                <p style={{
                  fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.2)', marginBottom: 3,
                }}>
                  Popular questions
                </p>
                {SUGGESTIONS.map(s => (
                  <button key={s} onClick={() => send(s)} style={{
                    textAlign: 'left',
                    padding: '8px 12px',
                    borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.07)',
                    background: 'rgba(255,255,255,0.03)',
                    color: 'rgba(255,255,255,0.55)',
                    fontFamily: 'Jost, sans-serif',
                    fontSize: 12,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(56,189,248,0.08)';
                      e.currentTarget.style.borderColor = 'rgba(56,189,248,0.2)';
                      e.currentTarget.style.color = '#38BDF8';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                      e.currentTarget.style.color = 'rgba(255,255,255,0.55)';
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input */}
          <div style={{
            padding: '10px 12px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            gap: 8,
            flexShrink: 0,
          }}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about Sri Lanka..."
              rows={1}
              style={{
                flex: 1,
                padding: '10px 14px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 10,
                color: '#fff',
                fontSize: 13,
                fontFamily: 'Jost, sans-serif',
                outline: 'none',
                resize: 'none',
                lineHeight: 1.5,
                transition: 'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = 'rgba(56,189,248,0.4)'}
              onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
            />
            <button
              onClick={() => send()}
              disabled={!input.trim() || loading}
              style={{
                width: 40, height: 40,
                borderRadius: 10,
                flexShrink: 0,
                alignSelf: 'flex-end',
                background: input.trim() && !loading
                  ? 'linear-gradient(135deg, #1A6BB5, #0D9488)'
                  : 'rgba(255,255,255,0.05)',
                border: 'none',
                color: '#fff',
                fontSize: 16,
                cursor: input.trim() && !loading ? 'pointer' : 'default',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
                boxShadow: input.trim() && !loading ? '0 4px 12px rgba(26,107,181,0.35)' : 'none',
              }}
            >↑</button>
          </div>

          {/* Powered by */}
          <div style={{
            textAlign: 'center',
            padding: '5px 0 8px',
            fontSize: 10,
            color: 'rgba(255,255,255,0.15)',
            letterSpacing: '0.06em',
            flexShrink: 0,
          }}>
            Powered by Rasa · CeylonTours AI
          </div>
        </div>
      )}

      {/* ── Floating button ── */}
      <button
        onClick={() => setOpen(v => !v)}
        aria-label="Open travel assistant"
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 9991,
          width: 56,
          height: 56,
          borderRadius: '50%',
          background: open
            ? 'rgba(255,255,255,0.1)'
            : 'linear-gradient(135deg, #1A6BB5, #0D9488)',
          border: '1px solid rgba(255,255,255,0.2)',
          color: '#fff',
          fontSize: 22,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(26,107,181,0.4)',
          transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)',
          backdropFilter: 'blur(12px)',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        {open ? '✕' : '💬'}

        {/* Unread badge */}
        {!open && unread > 0 && (
          <span style={{
            position: 'absolute',
            top: -3, right: -3,
            width: 20, height: 20,
            borderRadius: '50%',
            background: '#EF4444',
            color: '#fff',
            fontSize: 10,
            fontWeight: 700,
            fontFamily: 'Jost, sans-serif',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid #04101E',
          }}>
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {/* ── Keyframes ── */}
      <style>{`
        @keyframes chatOpen {
          from { opacity: 0; transform: translateY(16px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0)    scale(1);    }
        }
        @keyframes dotBounce {
          0%,80%,100% { transform: translateY(0);   opacity: 0.4; }
          40%          { transform: translateY(-5px); opacity: 1;   }
        }
        @keyframes pulse {
          0%,100% { opacity: 1; }
          50%      { opacity: 0.4; }
        }
      `}</style>
    </>
  );
}