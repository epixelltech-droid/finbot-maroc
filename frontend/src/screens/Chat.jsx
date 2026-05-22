import { useState, useEffect, useRef } from 'react';
import { sendMessage } from '../api';

const C = {
  green: '#1D9E75',
  greenDark: '#157a5a',
  card: '#0f1f38',
  border: '#1e3a5f',
  text: '#ffffff',
  textSecondary: '#94a3b8',
};

const BADGE_COLORS = {
  'BUDGET':  { bg: 'rgba(245,158,11,0.15)',  border: 'rgba(245,158,11,0.4)',  text: '#f59e0b' },
  'CRÉDIT':  { bg: 'rgba(59,130,246,0.15)',  border: 'rgba(59,130,246,0.4)',  text: '#3b82f6' },
  'ÉPARGNE': { bg: 'rgba(29,158,117,0.15)',  border: 'rgba(29,158,117,0.4)',  text: '#1D9E75' },
  'BANQUES': { bg: 'rgba(139,92,246,0.15)',  border: 'rgba(139,92,246,0.4)',  text: '#8b5cf6' },
};

function Badge({ name }) {
  const style = BADGE_COLORS[name] || { bg: 'rgba(100,116,139,0.15)', border: 'rgba(100,116,139,0.4)', text: '#64748b' };
  return (
    <span style={{
      background: style.bg,
      border: `1px solid ${style.border}`,
      color: style.text,
      fontSize: 10,
      fontWeight: 700,
      padding: '2px 8px',
      borderRadius: 20,
      letterSpacing: 0.6,
      display: 'inline-block',
      marginBottom: 8,
    }}>
      {name}
    </span>
  );
}

function BotBubble({ text }) {
  const parts = text.split(/\n\n(?=\[)/);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: '87%' }}>
      {parts.map((part, i) => {
        const match = part.match(/^\[([^\]]+)\]\s*([\s\S]*)/);
        const agentName = match ? match[1] : null;
        const content = match ? match[2].trim() : part.trim();
        return (
          <div key={i} style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: '4px 18px 18px 18px',
            padding: '12px 14px',
          }}>
            {agentName && <Badge name={agentName} />}
            <p style={{ color: C.text, margin: 0, fontSize: 14, lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>
              {content}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
      <div style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: '4px 18px 18px 18px',
        padding: '14px 18px',
        display: 'flex',
        gap: 5,
        alignItems: 'center',
      }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: 6, height: 6, borderRadius: '50%',
            background: C.textSecondary,
            animation: `bounce 1.2s ${i * 0.2}s infinite`,
          }} />
        ))}
      </div>
    </div>
  );
}

const WELCOME = {
  role: 'assistant',
  text: 'Salam ! 👋 Je suis FinBot, ton assistant financier intelligent. Pose-moi n\'importe quelle question sur ton budget, un crédit, l\'épargne ou les banques marocaines.',
};

export default function Chat({ initialTopic }) {
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const sentInitial = useRef(false);

  useEffect(() => {
    if (initialTopic && !sentInitial.current) {
      sentInitial.current = true;
      setInput(initialTopic);
    }
  }, [initialTopic]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function handleSend() {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');

    const history = messages.map(m => ({ role: m.role, content: m.text }));
    setMessages(prev => [...prev, { role: 'user', text }]);
    setLoading(true);

    try {
      const reply = await sendMessage(text, history);
      setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: 'Désolé, une erreur est survenue. Vérifie ta connexion et réessaie.',
      }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <>
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-6px); opacity: 1; }
        }
      `}</style>

      <div style={{ display: 'flex', flexDirection: 'column', height: '100svh' }}>
        <div style={{
          background: C.card,
          padding: '52px 20px 16px',
          borderBottom: `1px solid ${C.border}`,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          flexShrink: 0,
        }}>
          <div style={{
            width: 42, height: 42, borderRadius: '50%',
            background: `linear-gradient(135deg, ${C.green}, ${C.greenDark})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20,
          }}>
            🤖
          </div>
          <div>
            <p style={{ color: C.text, margin: 0, fontWeight: 700, fontSize: 16 }}>Assistant IA</p>
            <p style={{ color: C.green, margin: 0, fontSize: 12, fontWeight: 500 }}>● En ligne · 4 agents actifs</p>
          </div>
        </div>

        <div style={{
          flex: 1, overflowY: 'auto',
          padding: '16px',
          display: 'flex', flexDirection: 'column', gap: 12,
        }}>
          {messages.map((msg, i) => (
            <div key={i} style={{
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
            }}>
              {msg.role === 'user' ? (
                <div style={{
                  background: `linear-gradient(135deg, ${C.green}, ${C.greenDark})`,
                  borderRadius: '18px 4px 18px 18px',
                  padding: '12px 16px',
                  maxWidth: '80%',
                  color: '#fff',
                  fontSize: 14,
                  lineHeight: 1.55,
                }}>
                  {msg.text}
                </div>
              ) : (
                <BotBubble text={msg.text} />
              )}
            </div>
          ))}
          {loading && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        <div style={{
          background: C.card,
          borderTop: `1px solid ${C.border}`,
          padding: '12px 16px 28px',
          display: 'flex',
          gap: 10,
          alignItems: 'flex-end',
          flexShrink: 0,
        }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Pose ta question financière..."
            rows={1}
            style={{
              flex: 1,
              background: '#0a1628',
              border: `1px solid ${C.border}`,
              borderRadius: 18,
              padding: '12px 16px',
              color: C.text,
              fontSize: 14,
              resize: 'none',
              outline: 'none',
              lineHeight: 1.5,
              maxHeight: 120,
              overflowY: 'auto',
            }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            style={{
              background: input.trim() && !loading ? C.green : '#1e3a5f',
              border: 'none',
              borderRadius: '50%',
              width: 48,
              height: 48,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: input.trim() && !loading ? 'pointer' : 'not-allowed',
              flexShrink: 0,
              fontSize: 18,
              color: '#fff',
              transition: 'background 0.2s',
            }}
          >
            ➤
          </button>
        </div>
      </div>
    </>
  );
}
