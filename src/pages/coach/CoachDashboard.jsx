import { useNavigate } from 'react-router-dom'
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

function relativeTime(dateStr) {
  if (!dateStr) return 'No check-ins yet'
  const today = new Date().toISOString().split('T')[0]
  if (dateStr === today) return 'Today'
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  if (dateStr === yesterday.toISOString().split('T')[0]) return 'Yesterday'
  const d = new Date(dateStr)
  const diff = Math.round((new Date() - d) / (1000 * 60 * 60 * 24))
  return `${diff} days ago`
}

export default function CoachDashboard() {
  const navigate = useNavigate()
  const { currentUser, users, getStudentCheckIns, getHabitCompletionRate, getFlaggedCheckIns, getThread } = useApp()

  const myStudents = users.students.filter((s) => currentUser.studentIds?.includes(s.id))
  const flaggedCIs = getFlaggedCheckIns(currentUser.id)

  // Stats
  const totalActive = myStudents.filter((s) => {
    const cis = getStudentCheckIns(s.id)
    if (!cis.length) return false
    const last = new Date(cis[0].date)
    const diff = (new Date() - last) / (1000 * 60 * 60 * 24)
    return diff <= 3
  }).length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <TopBar />

      <div className="page-scroll page-scroll-no-nav" style={{ paddingBottom: 'calc(var(--nav-height) + 16px)' }}>
        {/* Header */}
        <div className="gradient-header">
          <p style={{ opacity: 0.8, fontSize: 13, marginBottom: 4 }}>Coach Dashboard</p>
          <h1 style={{ fontSize: 22, marginBottom: 4 }}>Hey, {currentUser.firstName}! 👋</h1>
          <p style={{ opacity: 0.85, fontSize: 14 }}>{myStudents.length} students · {totalActive} active this week</p>
        </div>

        <div className="page-pad" style={{ paddingTop: 24 }}>
          {/* Flagged check-ins alert */}
          {flaggedCIs.length > 0 && (
            <div style={{ marginBottom: 20 }}>
              <div className="section-header">
                <span className="section-title" style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>🚩</span> Needs Attention
                </span>
                <span className="badge badge-danger">{flaggedCIs.length}</span>
              </div>
              {flaggedCIs.map((ci) => (
                <div
                  key={ci.id}
                  className="flag-banner"
                  style={{ marginBottom: 10, cursor: 'pointer' }}
                  onClick={() => navigate(`/coach/student/${ci.studentId}`)}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--primary), #8B5CF6)',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: 13,
                      flexShrink: 0,
                    }}
                  >
                    {ci.studentAvatar}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--danger)', marginBottom: 2 }}>
                      {ci.studentName} — feeling {ci.moodLabel}
                    </div>
                    <div style={{ fontSize: 12, color: '#991B1B' }}>
                      {ci.note || `Energy level: ${ci.energy}/5`}
                    </div>
                    <div style={{ fontSize: 11, color: '#991B1B', marginTop: 3 }}>
                      {relativeTime(ci.date)} · Tap to view →
                    </div>
                  </div>
                  <span style={{ fontSize: 18 }}>{ci.moodEmoji}</span>
                </div>
              ))}
            </div>
          )}

          {/* Overview stats */}
          <div className="stat-row" style={{ marginBottom: 20 }}>
            <div className="stat-card">
              <div className="stat-number">{myStudents.length}</div>
              <div className="stat-label">Students</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{flaggedCIs.length}</div>
              <div className="stat-label" style={{ color: flaggedCIs.length > 0 ? 'var(--danger)' : undefined }}>
                Flagged
              </div>
            </div>
          </div>

          {/* Student cards */}
          <div className="section-header">
            <span className="section-title">Your Students</span>
          </div>

          {myStudents.map((student) => {
            const checkIns = getStudentCheckIns(student.id)
            const latestCI = checkIns[0]
            const streak = student.streak
            const habitRate = getHabitCompletionRate(student.id)
            const threadId = `${student.id}-${student.coachId}`
            const thread = getThread(threadId)
            const lastMsg = thread[thread.length - 1]
            const hasFlagged = checkIns.some((ci) => ci.flagged && ci.date >= new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0])

            return (
              <div
                key={student.id}
                className={`student-card ${hasFlagged ? 'flagged' : ''}`}
                onClick={() => navigate(`/coach/student/${student.id}`)}
              >
                {/* Student header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div className="avatar avatar-lg">{student.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <h3 style={{ fontSize: 16, margin: 0 }}>{student.name}</h3>
                      {hasFlagged && <div className="flag-dot" />}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{student.grade}</div>
                  </div>
                  <span style={{ color: 'var(--text-secondary)', fontSize: 18 }}>›</span>
                </div>

                {/* Focus areas */}
                {student.focusAreas?.length > 0 && (
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                    {student.focusAreas.slice(0, 3).map((area) => (
                      <span key={area} className="badge badge-primary" style={{ fontSize: 11 }}>
                        {area}
                      </span>
                    ))}
                  </div>
                )}

                {/* Stats row */}
                <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                  <div style={{ flex: 1, textAlign: 'center', padding: '8px', background: 'var(--bg)', borderRadius: 8 }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>{streak}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600 }}>STREAK 🔥</div>
                  </div>
                  <div style={{ flex: 1, textAlign: 'center', padding: '8px', background: 'var(--bg)', borderRadius: 8 }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>{checkIns.length}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600 }}>CHECK-INS</div>
                  </div>
                  <div style={{ flex: 1, textAlign: 'center', padding: '8px', background: 'var(--bg)', borderRadius: 8 }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: habitRate > 0 ? 'var(--success)' : 'var(--text-secondary)' }}>
                      {habitRate}%
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600 }}>HABITS</div>
                  </div>
                </div>

                {/* Latest check-in */}
                {latestCI ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      background: MOOD_COLORS[latestCI.mood] + '12',
                      borderRadius: 10,
                      border: `1px solid ${MOOD_COLORS[latestCI.mood]}30`,
                      marginBottom: 10,
                    }}
                  >
                    <span style={{ fontSize: 20 }}>{latestCI.moodEmoji}</span>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: MOOD_COLORS[latestCI.mood] }}>
                        {latestCI.moodLabel}
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--text-secondary)', marginLeft: 8 }}>
                        {relativeTime(latestCI.date)}
                      </span>
                    </div>
                    {latestCI.flagged && <span className="badge badge-danger" style={{ fontSize: 11 }}>Flagged</span>}
                  </div>
                ) : (
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 10 }}>
                    No check-ins yet
                  </div>
                )}

                {/* Action buttons */}
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/coach/student/${student.id}`)
                    }}
                  >
                    View Progress
                  </button>
                  <button
                    className="btn btn-ghost btn-sm"
                    style={{ flex: 1 }}
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/coach/messages?student=${student.id}`)
                    }}
                  >
                    💬 Message
                  </button>
                </div>
              </div>
            )
          })}

          {myStudents.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon">👥</div>
              <h3>No students assigned yet</h3>
              <p>Students will appear here once they're assigned to you.</p>
            </div>
          )}
        </div>
      </div>

      <CoachBottomNav />
    </div>
  )
}
