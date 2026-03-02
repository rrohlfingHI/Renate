import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import TopBar from '../../components/TopBar'
import { StudentBottomNav } from '../../components/BottomNav'

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function formatDate() {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

const MOOD_COLORS = {
  great: '#10B981',
  good: '#60A5FA',
  okay: '#F59E0B',
  stressed: '#F97316',
  overwhelmed: '#EF4444',
}

export default function StudentDashboard() {
  const navigate = useNavigate()
  const {
    currentUser,
    getStudentCheckIns,
    getStudentHabits,
    getThread,
    getStudentThreadId,
    hasCheckedInToday,
    getCoach,
    getHabitCompletionRate,
  } = useApp()

  const checkIns = getStudentCheckIns(currentUser.id)
  const todayDone = hasCheckedInToday(currentUser.id)
  const recentCI = checkIns[0]
  const habitRate = getHabitCompletionRate(currentUser.id)
  const studentHabits = getStudentHabits(currentUser.id)
  const todayHabits = studentHabits.categories.flatMap((c) => c.items).slice(0, 4)
  const coach = getCoach(currentUser.coachId)
  const threadId = getStudentThreadId(currentUser.id)
  const thread = getThread(threadId)
  const lastMsg = thread[thread.length - 1]
  const hasUnread = lastMsg && lastMsg.senderId !== currentUser.id

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <TopBar />

      <div className="page-scroll">
        {/* Gradient header */}
        <div className="gradient-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ opacity: 0.8, fontSize: 13, marginBottom: 2 }}>{formatDate()}</p>
              <h1 style={{ fontSize: 24, marginBottom: 8 }}>
                {greeting()}, {currentUser.firstName}! 👋
              </h1>
            </div>
            {currentUser.streak > 0 && (
              <div
                className="streak-badge"
                style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
              >
                🔥 {currentUser.streak}
              </div>
            )}
          </div>

          {/* Focus areas */}
          {currentUser.focusAreas?.length > 0 && (
            <div className="chips-scroll" style={{ marginTop: 12 }}>
              {currentUser.focusAreas.map((area) => (
                <span
                  key={area}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 100,
                    background: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    fontSize: 12,
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {area}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="page-pad" style={{ paddingTop: 24 }}>
          {/* Check-in banner if not done */}
          {!todayDone && (
            <div className="checkin-banner" onClick={() => navigate('/checkin')}>
              <div style={{ fontSize: 28 }}>📋</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>Daily check-in ready</div>
                <div style={{ fontSize: 13, opacity: 0.9 }}>Take 2 minutes to reflect on your day</div>
              </div>
              <span style={{ fontSize: 18, opacity: 0.9 }}>→</span>
            </div>
          )}

          {/* Check-in done card */}
          {todayDone && recentCI && (
            <div className="card" style={{ marginBottom: 20, border: '1.5px solid var(--success-light)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>Today's Check-In</span>
                <span className="badge badge-success">Done ✓</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 28 }}>{recentCI.moodEmoji}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>Feeling {recentCI.moodLabel}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Energy {recentCI.energy}/5</div>
                </div>
              </div>
              {recentCI.priority && (
                <div style={{ marginTop: 10, padding: '8px 12px', background: 'var(--bg)', borderRadius: 8 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600 }}>TODAY'S PRIORITY </span>
                  <span style={{ fontSize: 13 }}>{recentCI.priority}</span>
                </div>
              )}
            </div>
          )}

          {/* Stats row */}
          <div className="stat-row section-gap">
            <div className="stat-card">
              <div className="stat-number">{currentUser.streak}</div>
              <div className="stat-label">Day Streak 🔥</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{habitRate}%</div>
              <div className="stat-label">Habits Today</div>
            </div>
          </div>

          {/* Habits preview */}
          {todayHabits.length > 0 && (
            <div className="section-gap">
              <div className="section-header">
                <span className="section-title">Today's Habits</span>
                <button
                  onClick={() => navigate('/habits')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontSize: 13, fontWeight: 600, fontFamily: 'inherit' }}
                >
                  See all →
                </button>
              </div>
              {todayHabits.map((habit) => {
                const checked = habit.completedDays.includes('0')
                return (
                  <div
                    key={habit.id}
                    className="habit-item"
                    style={{ marginBottom: 8, opacity: checked ? 0.7 : 1 }}
                  >
                    <div className={`habit-check ${checked ? 'checked' : ''}`}>
                      {checked && '✓'}
                    </div>
                    <span
                      style={{
                        fontSize: 14,
                        flex: 1,
                        textDecoration: checked ? 'line-through' : 'none',
                        color: checked ? 'var(--text-secondary)' : 'var(--text)',
                      }}
                    >
                      {habit.text}
                    </span>
                    {habit.streak > 0 && (
                      <span style={{ fontSize: 12, color: 'var(--warning)', fontWeight: 700 }}>
                        🔥{habit.streak}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* Quick actions */}
          <div className="section-gap">
            <span className="section-title" style={{ display: 'block', marginBottom: 10 }}>Quick Actions</span>
            <div className="quick-actions">
              <button className="quick-action-btn" onClick={() => navigate('/tools')}>
                <div className="quick-action-icon" style={{ background: '#EDE9FE' }}>🧰</div>
                <span>Tool Library</span>
              </button>
              <button className="quick-action-btn" onClick={() => navigate('/checkin')}>
                <div className="quick-action-icon" style={{ background: '#D1FAE5' }}>📋</div>
                <span>{todayDone ? 'View Check-In' : 'Check In'}</span>
              </button>
              <button className="quick-action-btn" onClick={() => navigate('/habits')}>
                <div className="quick-action-icon" style={{ background: '#FEF3C7' }}>✅</div>
                <span>Habits</span>
              </button>
              <button className="quick-action-btn" onClick={() => navigate('/messages')}>
                <div className="quick-action-icon" style={{ background: hasUnread ? '#FEE2E2' : '#EEF2FF' }}>
                  {hasUnread ? '🔔' : '💬'}
                </div>
                <span>{hasUnread ? 'New message!' : 'Messages'}</span>
              </button>
            </div>
          </div>

          {/* Coach message preview */}
          {lastMsg && coach && (
            <div className="section-gap">
              <div className="section-header">
                <span className="section-title">From Your Coach</span>
              </div>
              <div className="coach-preview" onClick={() => navigate('/messages')}>
                <div className="avatar avatar-teal" style={{ flexShrink: 0 }}>{coach.avatar}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, fontSize: 14 }}>{coach.name}</span>
                    {hasUnread && <span className="badge badge-danger" style={{ fontSize: 11 }}>New</span>}
                  </div>
                  <p
                    style={{
                      fontSize: 13,
                      color: 'var(--text-secondary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      maxWidth: '100%',
                    }}
                  >
                    {lastMsg.senderId === currentUser.id ? 'You: ' : ''}{lastMsg.text}
                  </p>
                </div>
                <span style={{ color: 'var(--text-secondary)', fontSize: 16 }}>›</span>
              </div>
            </div>
          )}

          {/* Recent mood history */}
          {checkIns.length > 0 && (
            <div className="section-gap">
              <div className="section-header">
                <span className="section-title">Recent Moods</span>
              </div>
              <div className="card">
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {checkIns.slice(0, 7).reverse().map((ci) => (
                    <div
                      key={ci.id}
                      style={{ textAlign: 'center' }}
                      title={`${ci.date}: ${ci.moodLabel}`}
                    >
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: '50%',
                          background: MOOD_COLORS[ci.mood] + '20',
                          border: `2px solid ${MOOD_COLORS[ci.mood]}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 16,
                          marginBottom: 3,
                        }}
                      >
                        {ci.moodEmoji}
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--text-secondary)' }}>
                        {new Date(ci.date).toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <StudentBottomNav />
    </div>
  )
}
