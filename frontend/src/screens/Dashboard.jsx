const C = {
  green: '#1D9E75',
  greenDark: '#157a5a',
  card: '#0f1f38',
  border: '#1e3a5f',
  text: '#ffffff',
  textSecondary: '#94a3b8',
};

const STATS = [
  { label: 'Revenus', amount: '5 000', icon: '💵', color: C.green },
  { label: 'Dépenses', amount: '3 000', icon: '💸', color: '#ef4444' },
  { label: 'Épargne', amount: '1 000', icon: '📈', color: '#3b82f6' },
  { label: 'Disponible', amount: '1 000', icon: '✅', color: '#f59e0b' },
];

const BUDGET_BARS = [
  { label: 'Besoins', percent: 50, color: C.green, amount: '2 500', tag: '50%' },
  { label: 'Envies', percent: 30, color: '#f59e0b', amount: '1 500', tag: '30%' },
  { label: 'Épargne', percent: 20, color: '#3b82f6', amount: '1 000', tag: '20%' },
];

function StatCard({ label, amount, icon, color }) {
  return (
    <div style={{
      background: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 18,
      padding: '16px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <span style={{ color: C.textSecondary, fontSize: 12 }}>{label}</span>
        <span style={{ fontSize: 18 }}>{icon}</span>
      </div>
      <p style={{ color, margin: 0, fontSize: 22, fontWeight: 800, letterSpacing: -0.5 }}>
        {amount}
      </p>
      <p style={{ color: C.textSecondary, margin: '2px 0 0', fontSize: 11 }}>DH / mois</p>
    </div>
  );
}

function ProgressBar({ label, percent, color, amount, tag }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />
          <span style={{ color: C.text, fontSize: 13, fontWeight: 600 }}>{label}</span>
          <span style={{
            background: color + '22',
            color,
            fontSize: 10,
            fontWeight: 700,
            padding: '1px 6px',
            borderRadius: 10,
          }}>
            {tag}
          </span>
        </div>
        <span style={{ color: C.textSecondary, fontSize: 13 }}>{amount} DH</span>
      </div>
      <div style={{ background: '#1e3a5f', borderRadius: 10, height: 8, overflow: 'hidden' }}>
        <div style={{
          width: `${percent}%`,
          background: color,
          borderRadius: 10,
          height: '100%',
        }} />
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div style={{ paddingBottom: 80 }}>
      <div style={{
        background: C.card,
        padding: '52px 20px 20px',
        borderBottom: `1px solid ${C.border}`,
      }}>
        <h1 style={{ color: C.text, margin: 0, fontSize: 22, fontWeight: 800 }}>📊 Mon Dashboard</h1>
        <p style={{ color: C.textSecondary, margin: '4px 0 0', fontSize: 13 }}>Mai 2026</p>
      </div>

      <div style={{ padding: '20px 16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          {STATS.map(s => <StatCard key={s.label} {...s} />)}
        </div>

        <div style={{
          background: C.card,
          border: `1px solid ${C.border}`,
          borderRadius: 20,
          padding: '20px',
          marginBottom: 16,
        }}>
          <p style={{ color: C.text, margin: '0 0 20px', fontWeight: 700, fontSize: 15 }}>
            Répartition 50/30/20
          </p>
          {BUDGET_BARS.map(b => <ProgressBar key={b.label} {...b} />)}
        </div>

        <div style={{
          background: 'linear-gradient(135deg, rgba(29,158,117,0.14), rgba(29,158,117,0.04))',
          border: '1px solid rgba(29,158,117,0.35)',
          borderRadius: 18,
          padding: '18px 20px',
        }}>
          <p style={{ color: C.green, margin: '0 0 8px', fontSize: 11, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>
            🤖 Conseil IA
          </p>
          <p style={{ color: C.text, margin: 0, fontSize: 14, lineHeight: 1.65 }}>
            Tu respectes bien la méthode 50/30/20 ! Pour booster ton épargne, considère un
            OPCVM obligataire chez CIH ou Attijariwafa — rendement estimé entre 3% et 4.5% par an.
          </p>
        </div>
      </div>
    </div>
  );
}
