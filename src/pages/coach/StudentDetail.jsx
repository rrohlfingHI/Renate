import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import TopBar from '../../components/TopBar'
import { CoachBottomNav } from '../../components/BottomNav'

const MOOD_COLORS = {
  great: '#10B981',
  good: '#60A5FA',
  okay: '#F59E0B',
  stressed: '#F97316',
  overwhelmed: '#EF4444',
}

const MOOD_BG = {
  great: '#D1FAE5',
  good: '#DBEAFE',
  okay: '#FEF3C7',
  stressed: '#FFEDD5',
  overwhelmed: '#FEE2E2',
}

export default function StudentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getStudent, getStudentCheckIns, getStudentHabits, getStudentGoals, getThread } = useApp()
  const [activeTab, setActiveTab] = useState('checkins')

  const student = getStudent(id)
  const checkIns = getStudentCheckIns(id)
  const habits = getStudentHabits(id)
  const goals = getStudentGoals(id)
  const threadId = `${id}-${student?.coachId}`
  const thread = getThread(threadId)

  if (!student) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <TopBar title="Student" showBack backTo="/coach" />
        <div className="page-pad">
          <p style={{ color: 'var(--text-secondary)' }}>Student not found.</p>
        </div>
        <CoachBottomNav />
      </div>
    )
  }

  const allHabits = habits.categories.flatMap((c) => c.items)
  const allGoals = [...(goals.shortTerm || []), ...(goals.longTerm || [])]
  const completedGoals = allGoals.filter((g) => g.completed).length
  const flaggedCIs = checkIns.filter((ci) => ci.flagged)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <TopBar title={student.firstName} showBack backTo="/coach" />

      <div className="page-scroll page-scroll-no-nav" style={{ paddingBottom: 'calc(var(--nav-height) + 16px)' }}>
        {/* Student profile header */}
        <div
          style={{
            background: 'white',
            padding: '16px 16px 20px',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 12 }}>
            <div className="avatar avatar-xl">{student.avatar}</div>
            <div style={{ flex: 1 }}>
              <h2 style={{ marginBottom: 2 }}>{student.name}</h2>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>
                {student.grade} · Joined {new Date(student.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>{student.streak}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600 }}>STREAK</div>
                </div>
                <div style={{ width: 1, background: 'var(--border)', margin: '0 4px' }} />
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>{checkIns.length}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600 }}>CHECK-INS</div>
                </div>
                <div style={{ width: 1, background: 'var(--border)', margin: '0 4px' }} />
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>{completedGoals}/{allGoals.length}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600 }}>GOALS</div>
                </div>
              </div>
            </div>
          </div>

          {/* Focus areas */}
          {student.focusAreas?.length > 0 && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {student.focusAreas.map((area) => (
                <span key={area} className="badge badge-primary" style={{ fontSize: 12 }}>
                  {area}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="page-pad" style={{ paddingTop: 16 }}>
          {/* Flag alert */}
          {flaggedCIs.length > 0 && (
            <div className="flag-banner" style={{ marginBottom: 16 }}>
              <span style={{ fontSize: 20 }}>🚩</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--danger)', marginBottom: 2 }}>
                  {flaggedCIs.length} flagged check-in{flaggedCIs.length > 1 ? 's' : ''} this week
                </div>
                <div style={{ fontSize: 12, color: '#991B1B' }}>
                  This student has been feeling overwhelmed — check in with them soon.
                </div>
              </div>
            </div>
          )}

          {/* Tab bar */}
          <div className="tab-bar" style={{ marginBottom: 16 }}>
            <button className={`tab-btn ${activeTab === 'checkins' ? 'active' : ''}`} onClick={() => setActiveTab('checkins')}>
              📋 Check-Ins
            </button>
            <button className={`tab-btn ${activeTab === 'habits' ? 'active' : ''}`} onClick={() => setActiveTab('habits')}>
              ✅ Habits
            </button>
            <button className={`tab-btn ${activeTab === 'goals' ? 'active' : ''}`} onClick={() => setActiveTab('goals')}>
              🎯 Goals
            </button>
          </div>

          {/* CHECK-INS TAB */}
          {activeTab === 'checkins' && (
            <div className="animate-up">
              {checkIns.length === 0 && (
                <div className="empty-state">
                  <div className="empty-state-icon">📋</div>
                  <h3>No check-ins yet</h3>
                  <p>{student.firstName} hasn't done a check-in yet.</p>
                </div>
              )}

              {/* Mood timeline chart */}
              {checkIns.length > 0 && (
                <div className="card" style={{ marginBottom: 16 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Mood This Week</div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                    {checkIns.slice(0, 7).reverse().map((ci) => (
                      <div key={ci.id} style={{ flex: 1, textAlign: 'center' }}>
                        <div
                          style={{
                            height: ci.energy * 10 + 20,
                            background: MOOD_COLORS[ci.mood],
                            borderRadius: '6px 6px 4px 4px',
                            marginBottom: 4,
                            opacity: 0.85,
                            transition: 'all 0.2s',
                          }}
                          title={`${ci.moodLabel}, energy ${ci.energy}/5`}
                        />
                        <div style={{ fontSize: 12 }}>{ci.moodEmoji}</div>
                        <div style={{ fontSize: 9, color: 'var(--text-secondary)' }}>
                          {new Date(ci.date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 1)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Check-in list */}
              {checkIns.map((ci) => (
                <div
                  key={ci.id}
                  className="card"
                  style={{
                    marginBottom: 10,
                    borderLeft: ci.flagged ? '4px solid var(--danger)' : undefined,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: MOOD_BG[ci.mood],
                        border: `2px solid ${MOOD_COLORS[ci.mood]}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 22,
                        flexShrink: 0,
                      }}
                    >
                      {ci.moodEmoji}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>
                        {ci.moodLabel}
                        {ci.flagged && <span className="badge badge-danger" style={{ fontSize: 11, marginLeft: 8 }}>Flagged</span>}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        {ci.date} · Energy {ci.energy}/5
                      </div>
                    </div>
                  </div>

                  {ci.priority && (
                    <div style={{ marginBottom: 8 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Priority
                      </span>
                      <p style={{ fontSize: 13, color: 'var(--text)', marginTop: 2 }}>{ci.priority}</p>
                    </div>
                  )}

                  {ci.win && (
                    <div style={{ marginBottom: 8 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--success)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Win ✓
                      </span>
                      <p style={{ fontSize: 13, color: 'var(--text)', marginTop: 2 }}>{ci.win}</p>
                    </div>
                  )}

                  {ci.note && (
                    <div
                      style={{
                        padding: '8px 12px',
                        background: ci.flagged ? 'var(--danger-light)' : 'var(--bg)',
                        borderRadius: 8,
                        marginTop: 6,
                      }}
                    >
                      <p style={{ fontSize: 13, color: ci.flagged ? 'var(--danger)' : 'var(--text-secondary)', fontStyle: 'italic' }}>
                        "{ci.note}"
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* HABITS TAB */}
          {activeTab === 'habits' && (
            <div className="animate-up">
              {allHabits.length === 0 && (
                <div className="empty-state">
                  <div className="empty-state-icon">✅</div>
                  <h3>No habits set up</h3>
                  <p>Help {student.firstName} set up habits in your next session.</p>
                </div>
              )}

              {habits.categories.map((cat) => (
                <div key={cat.name} style={{ marginBottom: 20 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 10, display: 'flex', gap: 6, alignItems: 'center' }}>
                    {cat.emoji} {cat.name}
                  </div>
                  {cat.items.map((habit) => {
                    const doneToday = habit.completedDays.includes('0')
                    const last7 = ['0', '1', '2', '3', '4', '5', '6']
                    const completedCount = last7.filter((d) => habit.completedDays.includes(d)).length

                    return (
                      <div key={habit.id} className="card" style={{ marginBottom: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                          <div
                            style={{
                              width: 10,
                              height: 10,
                              borderRadius: '50%',
                              background: doneToday ? 'var(--success)' : 'var(--border)',
                              flexShrink: 0,
                            }}
                          />
                          <span style={{ fontSize: 14, fontWeight: 500, flex: 1 }}>{habit.text}</span>
                          <span style={{ fontSize: 12, color: 'var(--warning)', fontWeight: 700 }}>
                            🔥 {habit.streak}
                          </span>
                        </div>
                        {/* 7-day completion dots */}
                        <div style={{ display: 'flex', gap: 4 }}>
                          {last7.reverse().map((day) => (
                            <div
                              key={day}
                              style={{
                                flex: 1,
                                height: 6,
                                borderRadius: 3,
                                background: habit.completedDays.includes(day) ? 'var(--success)' : 'var(--border)',
                              }}
                              title={`${parseInt(day) === 0 ? 'Today' : `${day} days ago`}`}
                            />
                          ))}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 4 }}>
                          {completedCount}/7 days this week
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          )}

          {/* GOALS TAB */}
          {activeTab === 'goals' && (
            <div className="animate-up">
              {allGoals.length === 0 && (
                <div className="empty-state">
                  <div className="empty-state-icon">🎯</div>
                  <h3>No goals set</h3>
                  <p>Help {student.firstName} set goals in your next session.</p>
                </div>
              )}

              {goals.shortTerm?.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                  <div className="section-title" style={{ marginBottom: 10 }}>This Week</div>
                  {goals.shortTerm.map((goal) => (
                    <div key={goal.id} className="card" style={{ marginBottom: 8, opacity: goal.completed ? 0.7 : 1 }}>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                        <div
                          style={{
                            width: 20,
                            height: 20,
                            borderRadius: '50%',
                            background: goal.completed ? 'var(--success)' : 'var(--border)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: 11,
                            flexShrink: 0,
                            marginTop: 2,
                          }}
                        >
                          {goal.completed ? '✓' : ''}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 14, fontWeight: 500, textDecoration: goal.completed ? 'line-through' : 'none', color: goal.completed ? 'var(--text-secondary)' : 'var(--text)' }}>
                            {goal.text}
                          </div>
                          <span className="badge badge-gray" style={{ fontSize: 11, marginTop: 4 }}>{goal.category}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {goals.longTerm?.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                  <div className="section-title" style={{ marginBottom: 10 }}>Bigger Goals</div>
                  {goals.longTerm.map((goal) => (
                    <div key={goal.id} className="card" style={{ marginBottom: 8 }}>
                      <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 8 }}>{goal.text}</div>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 8 }}>
                        <span className="badge badge-gray" style={{ fontSize: 11 }}>{goal.category}</span>
                        {goal.completed && <span className="badge badge-success" style={{ fontSize: 11 }}>Done ✓</span>}
                      </div>
                      {typeof goal.progress === 'number' && !goal.completed && (
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Progress</span>
                            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>{goal.progress}%</span>
                          </div>
                          <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${goal.progress}%` }} />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Message shortcut */}
          <div style={{ marginTop: 8 }}>
            <button
              className="btn btn-primary btn-full"
              onClick={() => navigate(`/coach/messages?student=${id}`)}
            >
              💬 Message {student.firstName}
            </button>
          </div>
        </div>
      </div>

      <CoachBottomNav />
    </div>
  )
}
