import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import TopBar from '../../components/TopBar'
import { StudentBottomNav } from '../../components/BottomNav'

const GOAL_CATEGORIES = ['School', 'Habit', 'Organization', 'Personal']

export default function HabitsGoals() {
  const { currentUser, getStudentHabits, getStudentGoals, toggleHabit, toggleGoal, addGoal } = useApp()
  const [activeTab, setActiveTab] = useState('habits')
  const [showAddGoal, setShowAddGoal] = useState(null) // 'shortTerm' | 'longTerm' | null
  const [newGoalText, setNewGoalText] = useState('')
  const [newGoalCat, setNewGoalCat] = useState('School')

  const studentHabits = getStudentHabits(currentUser.id)
  const studentGoals = getStudentGoals(currentUser.id)

  const allHabits = studentHabits.categories.flatMap((c) => c.items)
  const completedToday = allHabits.filter((h) => h.completedDays.includes('0')).length
  const totalHabits = allHabits.length
  const completionPct = totalHabits ? Math.round((completedToday / totalHabits) * 100) : 0

  const handleAddGoal = (termType) => {
    if (!newGoalText.trim()) return
    const goal = {
      id: `goal-${Date.now()}`,
      text: newGoalText.trim(),
      dueDate: null,
      completed: false,
      category: newGoalCat,
      progress: 0,
    }
    addGoal(currentUser.id, goal, termType)
    setNewGoalText('')
    setShowAddGoal(null)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <TopBar title="Habits & Goals" />

      <div className="page-scroll">
        <div className="page-pad" style={{ paddingTop: 16 }}>
          {/* Tab bar */}
          <div className="tab-bar" style={{ marginBottom: 20 }}>
            <button className={`tab-btn ${activeTab === 'habits' ? 'active' : ''}`} onClick={() => setActiveTab('habits')}>
              ✅ Habits
            </button>
            <button className={`tab-btn ${activeTab === 'goals' ? 'active' : ''}`} onClick={() => setActiveTab('goals')}>
              🎯 Goals
            </button>
          </div>

          {/* HABITS TAB */}
          {activeTab === 'habits' && (
            <div className="animate-up">
              {/* Completion summary */}
              <div
                className="card"
                style={{
                  marginBottom: 20,
                  background: completionPct === 100 ? 'var(--success-light)' : 'var(--primary-light)',
                  border: `1.5px solid ${completionPct === 100 ? '#6EE7B7' : 'var(--primary-mid)'}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontWeight: 700, fontSize: 15, color: completionPct === 100 ? '#065F46' : 'var(--primary)' }}>
                    {completionPct === 100 ? '🎉 Perfect day!' : `Today's Progress`}
                  </span>
                  <span style={{ fontWeight: 800, fontSize: 18, color: completionPct === 100 ? '#065F46' : 'var(--primary)' }}>
                    {completedToday}/{totalHabits}
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-fill ${completionPct === 100 ? 'progress-fill-success' : ''}`}
                    style={{ width: `${completionPct}%` }}
                  />
                </div>
              </div>

              {/* Habit categories */}
              {studentHabits.categories.length === 0 && (
                <div className="empty-state">
                  <div className="empty-state-icon">✅</div>
                  <h3>No habits set up yet</h3>
                  <p>Your coach will help you build a habit plan in your next session.</p>
                </div>
              )}

              {studentHabits.categories.map((cat) => (
                <div key={cat.name} style={{ marginBottom: 20 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span>{cat.emoji}</span>
                    <span>{cat.name}</span>
                  </div>
                  {cat.items.map((habit) => {
                    const checked = habit.completedDays.includes('0')
                    return (
                      <div
                        key={habit.id}
                        className="habit-item"
                        onClick={() => toggleHabit(currentUser.id, habit.id)}
                        style={{ opacity: checked ? 0.75 : 1 }}
                      >
                        <div className={`habit-check ${checked ? 'checked' : ''}`}>
                          {checked && (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                        </div>
                        <span
                          style={{
                            fontSize: 14,
                            flex: 1,
                            textDecoration: checked ? 'line-through' : 'none',
                            color: checked ? 'var(--text-secondary)' : 'var(--text)',
                            fontWeight: checked ? 400 : 500,
                          }}
                        >
                          {habit.text}
                        </span>
                        {habit.streak > 0 && (
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 3,
                              background: '#FEF3C7',
                              padding: '3px 8px',
                              borderRadius: 100,
                              flexShrink: 0,
                            }}
                          >
                            <span style={{ fontSize: 12 }}>🔥</span>
                            <span style={{ fontSize: 12, fontWeight: 700, color: '#92400E' }}>{habit.streak}</span>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              ))}

              <div className="card" style={{ background: 'var(--bg)', border: '1.5px dashed var(--border)', textAlign: 'center' }}>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>
                  Want to add or change habits?
                </p>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  Message your coach to update your habit plan 💬
                </p>
              </div>
            </div>
          )}

          {/* GOALS TAB */}
          {activeTab === 'goals' && (
            <div className="animate-up">
              {/* Short-term goals */}
              <div style={{ marginBottom: 24 }}>
                <div className="section-header">
                  <span className="section-title">This Week</span>
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => setShowAddGoal('shortTerm')}
                  >
                    + Add
                  </button>
                </div>

                {studentGoals.shortTerm.length === 0 && (
                  <div
                    className="card"
                    style={{ background: 'var(--bg)', border: '1.5px dashed var(--border)', textAlign: 'center', padding: '20px 16px' }}
                  >
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>No short-term goals yet</p>
                  </div>
                )}

                {studentGoals.shortTerm.map((goal) => (
                  <GoalItem
                    key={goal.id}
                    goal={goal}
                    onToggle={() => toggleGoal(currentUser.id, goal.id, 'shortTerm')}
                  />
                ))}

                {showAddGoal === 'shortTerm' && (
                  <AddGoalForm
                    value={newGoalText}
                    onChange={setNewGoalText}
                    category={newGoalCat}
                    onCategoryChange={setNewGoalCat}
                    onAdd={() => handleAddGoal('shortTerm')}
                    onCancel={() => { setShowAddGoal(null); setNewGoalText('') }}
                  />
                )}
              </div>

              {/* Long-term goals */}
              <div style={{ marginBottom: 24 }}>
                <div className="section-header">
                  <span className="section-title">Bigger Goals</span>
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => setShowAddGoal('longTerm')}
                  >
                    + Add
                  </button>
                </div>

                {studentGoals.longTerm.length === 0 && (
                  <div
                    className="card"
                    style={{ background: 'var(--bg)', border: '1.5px dashed var(--border)', textAlign: 'center', padding: '20px 16px' }}
                  >
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>No long-term goals yet</p>
                  </div>
                )}

                {studentGoals.longTerm.map((goal) => (
                  <GoalItem
                    key={goal.id}
                    goal={goal}
                    showProgress
                    onToggle={() => toggleGoal(currentUser.id, goal.id, 'longTerm')}
                  />
                ))}

                {showAddGoal === 'longTerm' && (
                  <AddGoalForm
                    value={newGoalText}
                    onChange={setNewGoalText}
                    category={newGoalCat}
                    onCategoryChange={setNewGoalCat}
                    onAdd={() => handleAddGoal('longTerm')}
                    onCancel={() => { setShowAddGoal(null); setNewGoalText('') }}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <StudentBottomNav />
    </div>
  )
}

function GoalItem({ goal, onToggle, showProgress }) {
  const CAT_COLORS = { School: '#6366F1', Habit: '#10B981', Organization: '#F59E0B', Personal: '#EC4899' }
  const color = CAT_COLORS[goal.category] || '#6366F1'

  return (
    <div
      className="goal-item"
      style={{ opacity: goal.completed ? 0.6 : 1, cursor: 'pointer' }}
      onClick={onToggle}
    >
      <div className={`goal-check ${goal.completed ? 'checked' : ''}`}>
        {goal.completed && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 500,
            textDecoration: goal.completed ? 'line-through' : 'none',
            color: goal.completed ? 'var(--text-secondary)' : 'var(--text)',
            marginBottom: 4,
          }}
        >
          {goal.text}
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span
            className="badge"
            style={{ background: color + '15', color, fontSize: 11 }}
          >
            {goal.category}
          </span>
          {goal.dueDate && !goal.completed && (
            <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
              Due {new Date(goal.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          )}
          {goal.completed && (
            <span className="badge badge-success" style={{ fontSize: 11 }}>Completed ✓</span>
          )}
        </div>
        {showProgress && typeof goal.progress === 'number' && !goal.completed && (
          <div style={{ marginTop: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
              <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Progress</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)' }}>{goal.progress}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${goal.progress}%` }} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function AddGoalForm({ value, onChange, category, onCategoryChange, onAdd, onCancel }) {
  return (
    <div className="card" style={{ marginBottom: 10, border: '1.5px solid var(--primary-mid)' }}>
      <input
        className="input"
        placeholder="What do you want to achieve?"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ marginBottom: 10 }}
        autoFocus
        onKeyDown={(e) => e.key === 'Enter' && onAdd()}
      />
      <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap' }}>
        {GOAL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            style={{
              padding: '4px 12px',
              borderRadius: 100,
              border: '1.5px solid',
              borderColor: category === cat ? 'var(--primary)' : 'var(--border)',
              background: category === cat ? 'var(--primary-light)' : 'white',
              color: category === cat ? 'var(--primary)' : 'var(--text-secondary)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn btn-outline btn-sm" onClick={onCancel} style={{ flex: 1 }}>Cancel</button>
        <button
          className="btn btn-primary btn-sm"
          onClick={onAdd}
          disabled={!value.trim()}
          style={{ flex: 2, opacity: value.trim() ? 1 : 0.5 }}
        >
          Add Goal
        </button>
      </div>
    </div>
  )
}
