import { useState } from 'react';
import Home from './screens/Home';
import Chat from './screens/Chat';
import Dashboard from './screens/Dashboard';

const C = {
  green: '#1D9E75',
  card: '#0f1f38',
  border: '#1e3a5f',
  text: '#ffffff',
  textSecondary: '#94a3b8',
};

const NAV_TABS = [
  { id: 'home',      label: 'Accueil',   icon: '🏠' },
  { id: 'chat',      label: 'Chat',      icon: '💬' },
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'profile',   label: 'Profil',    icon: '👤' },
];

function NavBar({ screen, setScreen }) {
  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: 480,
      background: C.card,
      borderTop: `1px solid ${C.border}`,
      display: 'flex',
      padding: '10px 0 20px',
      zIndex: 100,
    }}>
      {NAV_TABS.map(tab => {
        const active = screen === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setScreen(tab.id)}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              padding: '4px 0',
            }}
          >
            <span style={{ fontSize: 22 }}>{tab.icon}</span>
            <span style={{
              fontSize: 10,
              fontWeight: active ? 700 : 400,
              color: active ? C.green : C.textSecondary,
              letterSpacing: 0.2,
            }}>
              {tab.label}
            </span>
            {active && (
              <div style={{
                width: 20, height: 3, borderRadius: 2,
                background: C.green, marginTop: -2,
              }} />
            )}
          </button>
        );
      })}
    </nav>
  );
}

function ProfileScreen() {
  return (
    <div style={{ padding: '80px 24px 100px', textAlign: 'center' }}>
      <div style={{
        width: 80, height: 80, borderRadius: '50%',
        background: `linear-gradient(135deg, #1D9E75, #157a5a)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 36, margin: '0 auto 16px',
      }}>
        Y
      </div>
      <p style={{ color: '#fff', fontSize: 20, fontWeight: 700, margin: '0 0 4px' }}>Youssef</p>
      <p style={{ color: C.textSecondary, fontSize: 14, margin: '0 0 32px' }}>Jeune investisseur 🚀</p>
      <div style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 18,
        padding: '16px 20px',
        textAlign: 'left',
      }}>
        <p style={{ color: C.textSecondary, fontSize: 13, margin: 0 }}>
          Fonctionnalité profil — bientôt disponible.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState('home');
  const [chatTopic, setChatTopic] = useState('');

  function navigateToChat(topic) {
    setChatTopic(topic);
    setScreen('chat');
  }

  return (
    <div style={{ background: '#0a1628', minHeight: '100svh' }}>
      {screen === 'home'      && <Home onNavigateChat={navigateToChat} />}
      {screen === 'chat'      && <Chat initialTopic={chatTopic} />}
      {screen === 'dashboard' && <Dashboard />}
      {screen === 'profile'   && <ProfileScreen />}
      {screen !== 'chat'      && <NavBar screen={screen} setScreen={setScreen} />}
      {screen === 'chat'      && (
        <NavBar
          screen={screen}
          setScreen={id => {
            if (id !== 'chat') setChatTopic('');
            setScreen(id);
          }}
        />
      )}
    </div>
  );
}
