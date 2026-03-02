import { useState } from 'react'
import { useApp } from '../context/AppContext'

const DEMO_ACCOUNTS = [
  {
    id: 's1',
    role: 'student',
    name: 'Alex Chen',
    avatar: 'AC',
    tag: '11th Grade • Returning Student',
    description: 'Has check-ins, habits, goals, and coach messages',
    avatarStyle: {},
  },
  {
    id: 's3',
    role: 'student',
    name: 'Sam Patel',
    avatar: 'SP',
    tag: '12th Grade • New Student',
    description: 'Goes through the onboarding quiz first',
    avatarStyle: { background: 'linear-gradient(135deg, #EC4899, #8B5CF6)' },
  },
  {
    id: 'c1',
    role: 'coach',
    name: 'Coach Maria Santos',
    avatar: 'MS',
    tag: 'Focus Coach • 2 Students',
    description: 'View student dashboards, flagged check-ins, messages',
    avatarStyle: { background: 'linear-gradient(135deg, #0D9488, #0EA5E9)' },
  },
  {
    id: 'a1',
    role: 'admin',
    name: 'Admin',
    avatar: 'AD',
    tag: 'Platform Admin',
    description: 'Overview of all coaches, students, and activity',
    avatarStyle: { background: 'linear-gradient(135deg, #F59E0B, #EF4444)' },
  },
]

export default function Login() {
  const { login } = useApp()
  const [selected, setSelected] = useState(null)

  const handleLogin = () => {
    if (!selected) return
    const account = DEMO_ACCOUNTS.find((a) => a.id === selected)
    login(account.id, account.role)
  }

  return (
    <div className="login-bg">
      {/* Hero */}
      <div className="login-hero">
        <div className="login-logo-icon">🎯</div>
        <h1 style={{ color: 'white', fontSize: 32, marginBottom: 8 }}>On Track</h1>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 16, maxWidth: 280, margin: '0 auto' }}>
          Your personal focus coaching app
        </p>
      </div>

      {/* Demo card selector */}
      <div style={{ background: 'white', borderRadius: 24, padding: 20, maxWidth: 440, margin: '0 auto', width: '100%' }}>
        <h3 style={{ marginBottom: 4, color: 'var(--text)' }}>Try a demo account</h3>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>
          Pick a role to explore the app
        </p>

        {DEMO_ACCOUNTS.map((account) => (
          <div
            key={account.id}
            className={`login-card ${selected === account.id ? 'selected' : ''}`}
            onClick={() => setSelected(account.id)}
          >
            <div className="avatar avatar-lg" style={account.avatarStyle}>
              {account.avatar}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text)', marginBottom: 2 }}>
                {account.name}
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--primary)', marginBottom: 3 }}>
                {account.tag}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                {account.description}
              </div>
            </div>
            {/* Selection indicator */}
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                border: selected === account.id ? 'none' : '2px solid var(--border)',
                background: selected === account.id ? 'var(--primary)' : 'transparent',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: 12,
              }}
            >
              {selected === account.id && '✓'}
            </div>
          </div>
        ))}

        <button
          className={`btn btn-primary btn-full btn-lg`}
          onClick={handleLogin}
          disabled={!selected}
          style={{
            marginTop: 8,
            opacity: selected ? 1 : 0.5,
            cursor: selected ? 'pointer' : 'not-allowed',
          }}
        >
          Continue →
        </button>

        <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-secondary)', marginTop: 12 }}>
          This is a prototype — no real data is stored
        </p>
      </div>
    </div>
  )
}
