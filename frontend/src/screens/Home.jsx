const C = {
  green: '#1D9E75',
  greenDark: '#157a5a',
  card: '#0f1f38',
  border: '#1e3a5f',
  text: '#ffffff',
  textSecondary: '#94a3b8',
};

const QUICK_ACTIONS = [
  {
    label: 'Mon Budget',
    icon: '💰',
    sub: 'Méthode 50/30/20',
    topic: 'Comment répartir mon budget avec la méthode 50/30/20 ?',
  },
  {
    label: 'Crédit',
    icon: '🏦',
    sub: 'Calcul mensualités',
    topic: 'Je veux un crédit, quelles sont mes options et mensualités ?',
  },
  {
    label: 'Épargne',
    icon: '📈',
    sub: 'Livrets & OPCVM',
    topic: 'Quelles sont les meilleures options d\'épargne au Maroc ?',
  },
  {
    label: 'Banques',
    icon: '🏛️',
    sub: 'Comparer les offres',
    topic: 'Compare les banques marocaines : CIH, Attijariwafa, Banque Populaire.',
  },
];

export default function Home({ onNavigateChat }) {
  return (
    <div style={{ paddingBottom: 80 }}>
      <div style={{
        background: C.card,
        padding: '52px 20px 20px',
        borderBottom: `1px solid ${C.border}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div>
          <p style={{ color: C.textSecondary, margin: 0, fontSize: 13 }}>Bienvenue sur</p>
          <h1 style={{ color: C.text, margin: '2px 0 0', fontSize: 22, fontWeight: 800, letterSpacing: -0.5 }}>
            Salam 👋 Youssef
          </h1>
        </div>
        <div style={{
          width: 46, height: 46, borderRadius: '50%',
          background: `linear-gradient(135deg, ${C.green}, ${C.greenDark})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, fontWeight: 700, color: '#fff',
        }}>
          Y
        </div>
      </div>

      <div style={{ padding: '20px 16px 0' }}>
        <div style={{
          background: `linear-gradient(135deg, ${C.green} 0%, ${C.greenDark} 100%)`,
          borderRadius: 22,
          padding: '24px',
          marginBottom: 24,
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: -24, right: -24,
            width: 110, height: 110, borderRadius: '50%',
            background: 'rgba(255,255,255,0.09)',
          }} />
          <div style={{
            position: 'absolute', bottom: -36, right: 50,
            width: 80, height: 80, borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
          }} />
          <p style={{ color: 'rgba(255,255,255,0.75)', margin: '0 0 6px', fontSize: 13 }}>
            Solde disponible
          </p>
          <p style={{ color: '#fff', margin: '0 0 16px', fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>
            5 000 DH
          </p>
          <div style={{ display: 'flex', gap: 20 }}>
            <div>
              <p style={{ color: 'rgba(255,255,255,0.6)', margin: '0 0 2px', fontSize: 11 }}>Revenus</p>
              <p style={{ color: '#fff', margin: 0, fontSize: 14, fontWeight: 600 }}>5 000 DH</p>
            </div>
            <div style={{ width: 1, background: 'rgba(255,255,255,0.2)' }} />
            <div>
              <p style={{ color: 'rgba(255,255,255,0.6)', margin: '0 0 2px', fontSize: 11 }}>Dépenses</p>
              <p style={{ color: '#fff', margin: 0, fontSize: 14, fontWeight: 600 }}>3 000 DH</p>
            </div>
            <div style={{ width: 1, background: 'rgba(255,255,255,0.2)' }} />
            <div>
              <p style={{ color: 'rgba(255,255,255,0.6)', margin: '0 0 2px', fontSize: 11 }}>Épargne</p>
              <p style={{ color: '#fff', margin: 0, fontSize: 14, fontWeight: 600 }}>1 000 DH</p>
            </div>
          </div>
        </div>

        <p style={{ color: C.textSecondary, fontSize: 12, fontWeight: 600, letterSpacing: 0.8, margin: '0 0 12px', textTransform: 'uppercase' }}>
          Accès rapide
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
          {QUICK_ACTIONS.map(action => (
            <button
              key={action.label}
              onClick={() => onNavigateChat(action.topic)}
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 18,
                padding: '18px 16px',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div style={{ fontSize: 26, marginBottom: 10 }}>{action.icon}</div>
              <div style={{ color: C.text, fontSize: 14, fontWeight: 700 }}>{action.label}</div>
              <div style={{ color: C.textSecondary, fontSize: 11, marginTop: 3 }}>{action.sub}</div>
              <div style={{ color: C.green, fontSize: 11, marginTop: 8, fontWeight: 600 }}>
                Demander →
              </div>
            </button>
          ))}
        </div>

        <div style={{
          background: 'linear-gradient(135deg, rgba(29,158,117,0.12), rgba(29,158,117,0.04))',
          border: '1px solid rgba(29,158,117,0.3)',
          borderRadius: 18,
          padding: '16px 20px',
        }}>
          <p style={{ color: C.green, margin: '0 0 6px', fontSize: 11, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>
            💡 Conseil du jour
          </p>
          <p style={{ color: C.text, margin: 0, fontSize: 14, lineHeight: 1.6 }}>
            Mets de côté 20% de ton salaire dès réception. L'épargne automatique est la règle d'or des finances saines.
          </p>
        </div>
      </div>
    </div>
  );
}
