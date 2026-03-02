import { useState } from 'react'
import { tools } from '../../data/mockData'
import TopBar from '../../components/TopBar'
import { StudentBottomNav } from '../../components/BottomNav'

const CATEGORIES = ['All', 'Focus', 'Planning', 'Organization', 'Getting Started', 'Reset']

// Tool detail modal/view
function ToolDetail({ tool, onClose }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '24px 24px 0 0',
          padding: '0 0 32px',
          width: '100%',
          maxWidth: 480,
          maxHeight: '90vh',
          overflowY: 'auto',
          animation: 'slideUp 0.25s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            background: tool.colorLight,
            borderRadius: '24px 24px 0 0',
            padding: '28px 20px 24px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 14,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: tool.color + '30',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              flexShrink: 0,
            }}
          >
            {tool.emoji}
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ marginBottom: 4 }}>{tool.title}</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span
                className="badge"
                style={{ background: tool.color + '20', color: tool.color }}
              >
                {tool.category}
              </span>
              <span className="badge badge-gray">⏱ {tool.duration}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(0,0,0,0.1)',
              border: 'none',
              borderRadius: '50%',
              width: 32,
              height: 32,
              cursor: 'pointer',
              fontSize: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ padding: '20px 20px 0' }}>
          {/* Description */}
          <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.6, marginBottom: 16 }}>
            {tool.description}
          </p>

          {/* Why it works */}
          <div
            style={{
              background: tool.colorLight,
              borderRadius: 12,
              padding: '12px 14px',
              marginBottom: 20,
              borderLeft: `3px solid ${tool.color}`,
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 13, color: tool.color, marginBottom: 4 }}>
              WHY IT WORKS
            </div>
            <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.5 }}>{tool.why}</p>
          </div>

          {/* Steps */}
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ marginBottom: 14 }}>How to do it</h3>
            {tool.steps.map((step, i) => (
              <div
                key={i}
                style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'flex-start' }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: tool.color,
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: 13,
                    flexShrink: 0,
                    marginTop: 1,
                  }}
                >
                  {i + 1}
                </div>
                <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.5, flex: 1 }}>{step}</p>
              </div>
            ))}
          </div>

          <button
            className="btn btn-primary btn-full"
            style={{ background: tool.color }}
            onClick={onClose}
          >
            Got it! Let's try it 🚀
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ToolLibrary() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedTool, setSelectedTool] = useState(null)

  const filtered = activeCategory === 'All'
    ? tools
    : tools.filter((t) => t.category === activeCategory)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <TopBar title="Tool Library" />

      <div className="page-scroll">
        <div className="page-pad" style={{ paddingTop: 16 }}>
          {/* Intro */}
          <div className="card" style={{ background: 'var(--primary-light)', marginBottom: 16, border: '1.5px solid var(--primary-mid)' }}>
            <p style={{ color: 'var(--primary)', fontSize: 14, fontWeight: 500 }}>
              🧰 These are proven focus techniques — try a few and see what clicks for you.
            </p>
          </div>

          {/* Category filter */}
          <div className="chips-scroll" style={{ marginBottom: 16 }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`category-chip ${activeCategory === cat ? 'active' : 'inactive'}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Tool grid */}
          <div className="tool-grid">
            {filtered.map((tool) => (
              <div
                key={tool.id}
                className="tool-card"
                onClick={() => setSelectedTool(tool)}
              >
                <div
                  className="tool-icon"
                  style={{ background: tool.colorLight }}
                >
                  {tool.emoji}
                </div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4, color: 'var(--text)' }}>
                  {tool.title}
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '2px 8px',
                      borderRadius: 100,
                      background: tool.colorLight,
                      color: tool.color,
                    }}
                  >
                    {tool.category}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>⏱ {tool.duration}</div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3>No tools in this category yet</h3>
              <p>Check back soon!</p>
            </div>
          )}
        </div>
      </div>

      <StudentBottomNav />

      {/* Tool detail overlay */}
      {selectedTool && (
        <ToolDetail tool={selectedTool} onClose={() => setSelectedTool(null)} />
      )}
    </div>
  )
}
