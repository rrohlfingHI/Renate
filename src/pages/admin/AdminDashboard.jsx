import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import TopBar from '../../components/TopBar'

export default function AdminDashboard() {
  const { users, getStudentCheckIns, getFlaggedCheckIns } = useApp()
  const [activeTab, setActiveTab] = useState('overview')

  const allStudents = users.students
  const allCoaches = users.coaches

  // Compute platform stats
  const totalStudents = allStudents.length
  const totalCoaches = allCoaches.length
  const onboardedStudents = allStudents.filter((s) => s.onboarded).length
  const activeThisWeek = allStudents.filter((s) => {
    const cis = getStudentCheckIns(s.id)
    if (!cis.length) return false
    const last = new Date(cis[0].date)
    return (new Date() - last) / (1000 * 60 * 60 * 24) <= 7
  }).length

  const allFlagged = allCoaches.flatMap((c) => getFlaggedCheckIns(c.id))
  const uniqueFlagged = [...new Map(allFlagged.map((f) => [f.id, f])).values()]

  const totalCheckIns = allStudents.reduce((sum, s) => sum + getStudentCheckIns(s.id).length, 0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <TopBar />

      <div className="page-scroll-no-nav" style={{ flex: 1, overflowY: 'auto', paddingBottom: 32 }}>
        {/* Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 50%, #4338CA 100%)',
            padding: '20px 16px 28px',
            color: 'white',
          }}
        >
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 4 }}>Admin Dashboard</p>
          <h1 style={{ color: 'white', fontSize: 22, marginBottom: 4 }}>Platform Overview</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>On Track · Prototype</p>
        </div>

        <div className="page-pad" style={{ paddingTop: 20 }}>
          {/* Stats grid */}
          <div className="admin-stat-grid">
            <div className="admin-stat">
              <div className="admin-stat-num" style={{ color: 'var(--primary)' }}>{totalStudents}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Total Students</div>
            </div>
            <div className="admin-stat">
              <div className="admin-stat-num" style={{ color: '#0D9488' }}>{totalCoaches}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Coaches</div>
            </div>
            <div className="admin-stat">
              <div className="admin-stat-num" style={{ color: 'var(--success)' }}>{activeThisWeek}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Active This Week</div>
            </div>
            <div className="admin-stat">
              <div className="admin-stat-num" style={{ color: uniqueFlagged.length > 0 ? 'var(--danger)' : 'var(--text-secondary)' }}>
                {uniqueFlagged.length}
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Flagged Check-Ins</div>
            </div>
            <div className="admin-stat">
              <div className="admin-stat-num" style={{ color: 'var(--primary)' }}>{totalCheckIns}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Total Check-Ins</div>
            </div>
            <div className="admin-stat">
              <div className="admin-stat-num" style={{ color: 'var(--success)' }}>{onboardedStudents}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Onboarded</div>
            </div>
          </div>

          {/* Tab bar */}
          <div className="tab-bar" style={{ marginBottom: 16 }}>
            <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
              Overview
            </button>
            <button className={`tab-btn ${activeTab === 'coaches' ? 'active' : ''}`} onClick={() => setActiveTab('coaches')}>
              Coaches
            </button>
            <button className={`tab-btn ${activeTab === 'students' ? 'active' : ''}`} onClick={() => setActiveTab('students')}>
              Students
            </button>
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="animate-up">
              {/* Flagged check-ins */}
              {uniqueFlagged.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                  <div className="section-header" style={{ marginBottom: 10 }}>
                    <span className="section-title" style={{ color: 'var(--danger)' }}>🚩 Flagged Check-Ins</span>
                    <span className="badge badge-danger">{uniqueFlagged.length}</span>
                  </div>
                  {uniqueFlagged.map((ci) => (
                    <div key={ci.id} className="flag-banner" style={{ marginBottom: 8 }}>
                      <div
                        className="avatar avatar-sm"
                        style={{ background: 'linear-gradient(135deg, var(--primary), #8B5CF6)' }}
                      >
                        {ci.studentAvatar}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--danger)' }}>
                          {ci.studentName}
                        </div>
                        <div style={{ fontSize: 12, color: '#991B1B' }}>
                          {ci.moodEmoji} {ci.moodLabel} · {ci.date}
                        </div>
                      </div>
                      <span style={{ fontSize: 20 }}>{ci.moodEmoji}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Engagement summary */}
              <div style={{ marginBottom: 20 }}>
                <div className="section-title" style={{ marginBottom: 12 }}>Student Engagement</div>
                {allStudents.map((student) => {
                  const cis = getStudentCheckIns(student.id)
                  const coach = allCoaches.find((c) => c.id === student.coachId)
                  const lastCI = cis[0]
                  const daysInactive = lastCI
                    ? Math.round((new Date() - new Date(lastCI.date)) / (1000 * 60 * 60 * 24))
                    : null
                  const isAtRisk = !student.onboarded || daysInactive === null || daysInactive > 3

                  return (
                    <div key={student.id} className="card" style={{ marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="avatar avatar-sm">{student.avatar}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: 14 }}>{student.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                            {coach?.name} · {student.grade}
                          </div>
                        </div>
                        {!student.onboarded ? (
                          <span className="badge badge-warning">Not onboarded</span>
                        ) : isAtRisk ? (
                          <span className="badge badge-danger">Inactive</span>
                        ) : (
                          <span className="badge badge-success">Active ✓</span>
                        )}
                      </div>

                      {student.onboarded && (
                        <div style={{ marginTop: 10 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                            <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                              {cis.length} check-ins · {daysInactive !== null ? `Last: ${daysInactive === 0 ? 'today' : `${daysInactive}d ago`}` : 'No check-ins'}
                            </span>
                            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--warning)' }}>
                              🔥 {student.streak}
                            </span>
                          </div>
                          <div className="progress-bar">
                            <div
                              className="progress-fill"
                              style={{
                                width: `${Math.min((student.totalCheckIns / 30) * 100, 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* COACHES TAB */}
          {activeTab === 'coaches' && (
            <div className="animate-up">
              {allCoaches.map((coach) => {
                const coachStudents = allStudents.filter((s) => s.coachId === coach.id)
                const activeStudents = coachStudents.filter((s) => {
                  const cis = getStudentCheckIns(s.id)
                  if (!cis.length) return false
                  return (new Date() - new Date(cis[0].date)) / (1000 * 60 * 60 * 24) <= 7
                }).length

                return (
                  <div key={coach.id} className="card-lg" style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 12 }}>
                      <div className="avatar avatar-lg avatar-teal">{coach.avatar}</div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ marginBottom: 2 }}>{coach.name}</h3>
                        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>{coach.bio}</p>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {coach.specialties.map((s) => (
                            <span key={s} className="badge badge-gray" style={{ fontSize: 11 }}>{s}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="divider" />

                    <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
                      <div>
                        <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)' }}>{coachStudents.length}</div>
                        <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600 }}>STUDENTS</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--success)' }}>{activeStudents}</div>
                        <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600 }}>ACTIVE</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {coachStudents.map((s) => (
                        <div
                          key={s.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            padding: '5px 10px',
                            background: 'var(--bg)',
                            borderRadius: 100,
                            fontSize: 12,
                            fontWeight: 600,
                          }}
                        >
                          <div className="avatar avatar-sm" style={{ width: 20, height: 20, fontSize: 9 }}>{s.avatar}</div>
                          {s.name}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* STUDENTS TAB */}
          {activeTab === 'students' && (
            <div className="animate-up">
              {allStudents.map((student) => {
                const coach = allCoaches.find((c) => c.id === student.coachId)
                const cis = getStudentCheckIns(student.id)
                const lastCI = cis[0]

                return (
                  <div key={student.id} className="card" style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <div className="avatar">{student.avatar}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{student.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>
                          {student.grade} · Coach: {coach?.name}
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {student.onboarded ? (
                            <span className="badge badge-success" style={{ fontSize: 11 }}>Onboarded</span>
                          ) : (
                            <span className="badge badge-warning" style={{ fontSize: 11 }}>Needs onboarding</span>
                          )}
                          {student.focusAreas?.slice(0, 2).map((area) => (
                            <span key={area} className="badge badge-primary" style={{ fontSize: 11 }}>{area}</span>
                          ))}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--warning)' }}>🔥 {student.streak}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{cis.length} check-ins</div>
                      </div>
                    </div>

                    {lastCI && (
                      <div
                        style={{
                          marginTop: 10,
                          padding: '8px 10px',
                          background: 'var(--bg)',
                          borderRadius: 8,
                          display: 'flex',
                          gap: 8,
                          alignItems: 'center',
                        }}
                      >
                        <span style={{ fontSize: 16 }}>{lastCI.moodEmoji}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                          Last check-in: {lastCI.date} — {lastCI.moodLabel}
                        </span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
