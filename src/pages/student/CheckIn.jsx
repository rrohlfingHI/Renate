import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import TopBar from '../../components/TopBar'
import { StudentBottomNav } from '../../components/BottomNav'

const MOODS = [
  { value: 'great', emoji: '😄', label: 'Great' },
  { value: 'good', emoji: '🙂', label: 'Good' },
  { value: 'okay', emoji: '😐', label: 'Okay' },
  { value: 'stressed', emoji: '😕', label: 'Stressed' },
  { value: 'overwhelmed', emoji: '😫', label: 'Overwhelmed' },
]

const ENERGY_LEVELS = [
  { value: 1, label: '😴 Very Low' },
  { value: 2, label: '😪 Low' },
  { value: 3, label: '😊 Moderate' },
  { value: 4, label: '⚡ Good' },
  { value: 5, label: '🚀 Energized' },
]

const MOOD_COLORS = {
  great: '#10B981',
  good: '#60A5FA',
  okay: '#F59E0B',
  stressed: '#F97316',
  overwhelmed: '#EF4444',
}

export default function CheckIn() {
  const { currentUser, addCheckIn, hasCheckedInToday, getStudentCheckIns } = useApp()
  const alreadyDone = hasCheckedInToday(currentUser.id)
  const checkIns = getStudentCheckIns(currentUser.id)
  const todayCI = checkIns[0] // most recent

  const [step, setStep] = useState(1) // 1=mood, 2=energy, 3=priority, 4=win, 5=note, 6=done
  const [formData, setFormData] = useState({
    mood: '',
    moodEmoji: '',
    moodLabel: '',
    energy: null,
    priority: '',
    win: '',
    note: '',
  })

  const canNext = () => {
    if (step === 1) return !!formData.mood
    if (step === 2) return !!formData.energy
    if (step === 3) return formData.priority.trim().length > 0
    if (step === 4) return true // optional
    return true
  }

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1)
    } else {
      // Submit
      const today = new Date().toISOString().split('T')[0]
      const flagged = formData.mood === 'overwhelmed' || (formData.mood === 'stressed' && formData.energy === 1)
      const newCI = {
        id: `ci-${Date.now()}`,
        date: today,
        mood: formData.mood,
        moodEmoji: formData.moodEmoji,
        moodLabel: formData.moodLabel,
        energy: formData.energy,
        priority: formData.priority,
        win: formData.win,
        note: formData.note,
        flagged,
      }
      addCheckIn(currentUser.id, newCI)
      setStep(6)
    }
  }

  const setMood = (m) => {
    setFormData((prev) => ({ ...prev, mood: m.value, moodEmoji: m.emoji, moodLabel: m.label }))
  }

  // Show today's completed check-in if already done (and not in new submission flow)
  if (alreadyDone && step !== 6) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <TopBar title="Daily Check-In" />
        <div className="page-scroll">
          <div className="page-pad" style={{ paddingTop: 20 }}>
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div style={{ fontSize: 48, marginBottom: 8 }}>✅</div>
              <h2 style={{ marginBottom: 4 }}>All done for today!</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Come back tomorrow for your next check-in.</p>
            </div>

            {todayCI && (
              <div className="card-lg" style={{ marginBottom: 16 }}>
                <h3 style={{ marginBottom: 16 }}>Today's Entry</h3>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      background: MOOD_COLORS[todayCI.mood] + '20',
                      border: `3px solid ${MOOD_COLORS[todayCI.mood]}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 28,
                    }}
                  >
                    {todayCI.moodEmoji}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>Feeling {todayCI.moodLabel}</div>
                    <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                      Energy: {ENERGY_LEVELS.find((e) => e.value === todayCI.energy)?.label}
                    </div>
                  </div>
                </div>

                <div className="divider" />

                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>
                    Today's Priority
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--text)' }}>{todayCI.priority || '—'}</p>
                </div>

                {todayCI.win && (
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>
                      Yesterday's Win
                    </div>
                    <p style={{ fontSize: 14, color: 'var(--text)' }}>{todayCI.win}</p>
                  </div>
                )}

                {todayCI.note && (
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>
                      Note
                    </div>
                    <p style={{ fontSize: 14, color: 'var(--text)' }}>{todayCI.note}</p>
                  </div>
                )}

                {todayCI.flagged && (
                  <div className="flag-banner" style={{ marginTop: 14 }}>
                    <span style={{ fontSize: 18 }}>🚩</span>
                    <p style={{ fontSize: 13, color: 'var(--danger)', fontWeight: 500 }}>
                      Your coach has been notified and will check in with you soon.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Past check-ins */}
            {checkIns.length > 1 && (
              <div>
                <div className="section-header">
                  <span className="section-title">Recent Check-Ins</span>
                </div>
                {checkIns.slice(1, 6).map((ci) => (
                  <div key={ci.id} className="card" style={{ marginBottom: 10, display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={{ fontSize: 24 }}>{ci.moodEmoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{ci.moodLabel}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{ci.date} · Energy {ci.energy}/5</div>
                    </div>
                    {ci.flagged && <span className="badge badge-danger" style={{ fontSize: 11 }}>Flagged</span>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <StudentBottomNav />
      </div>
    )
  }

  // Step 6: completion screen
  if (step === 6) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <TopBar title="Daily Check-In" />
        <div className="page-scroll">
          <div className="page-pad" style={{ paddingTop: 48, textAlign: 'center' }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
            <h2 style={{ marginBottom: 8 }}>Check-in complete!</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 24 }}>
              Your coach can see your update. Keep up the great work!
            </p>
            {formData.mood === 'overwhelmed' && (
              <div className="flag-banner" style={{ marginBottom: 20, textAlign: 'left' }}>
                <span style={{ fontSize: 20 }}>💙</span>
                <p style={{ fontSize: 14, color: 'var(--danger)', fontWeight: 500 }}>
                  It sounds like today is tough. Your coach has been notified and will reach out soon. You're not alone in this.
                </p>
              </div>
            )}
            <div
              className="card"
              style={{
                background: MOOD_COLORS[formData.mood] + '10',
                border: `1.5px solid ${MOOD_COLORS[formData.mood]}40`,
                marginBottom: 24,
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 32 }}>{formData.moodEmoji}</span>
                <div>
                  <div style={{ fontWeight: 700 }}>Today's vibe: {formData.moodLabel}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    {ENERGY_LEVELS.find((e) => e.value === formData.energy)?.label} energy
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                className="btn btn-secondary btn-full"
                onClick={() => setStep(1)}
                style={{ flex: 1 }}
              >
                View entry
              </button>
            </div>
          </div>
        </div>
        <StudentBottomNav />
      </div>
    )
  }

  // Step 1–5: form flow
  const stepLabels = ['Mood', 'Energy', 'Priority', "Yesterday's Win", 'Anything Else?']
  const progress = ((step - 1) / 5) * 100

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <TopBar title="Daily Check-In" />
      {/* Progress */}
      <div style={{ height: 4, background: 'var(--border)', flexShrink: 0 }}>
        <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, var(--primary), #8B5CF6)', transition: 'width 0.3s ease' }} />
      </div>

      <div className="page-scroll">
        <div className="page-pad" style={{ paddingTop: 20 }}>
          {/* Step indicator */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <div style={{ display: 'flex', gap: 4 }}>
              {stepLabels.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: i < step ? 'var(--primary)' : 'var(--border)',
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>
              Step {step} of 5
            </span>
          </div>

          {/* STEP 1: Mood */}
          {step === 1 && (
            <div className="animate-up">
              <h2 style={{ marginBottom: 6 }}>How are you feeling?</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: 14 }}>Be honest — this helps your coach support you better.</p>
              <div className="mood-grid">
                {MOODS.map((m) => (
                  <button
                    key={m.value}
                    className={`mood-btn ${formData.mood === m.value ? 'selected' : ''}`}
                    onClick={() => setMood(m)}
                  >
                    <span className="mood-emoji">{m.emoji}</span>
                    <span className="mood-label">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Energy */}
          {step === 2 && (
            <div className="animate-up">
              <h2 style={{ marginBottom: 6 }}>What's your energy level?</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: 14 }}>How much fuel do you have in the tank today?</p>
              <div className="energy-row" style={{ flexDirection: 'column', gap: 10 }}>
                {ENERGY_LEVELS.map((e) => (
                  <button
                    key={e.value}
                    className={`energy-btn ${formData.energy === e.value ? 'selected' : ''}`}
                    onClick={() => setFormData((p) => ({ ...p, energy: e.value }))}
                    style={{ padding: '14px 18px', textAlign: 'left' }}
                  >
                    {e.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Priority */}
          {step === 3 && (
            <div className="animate-up">
              <h2 style={{ marginBottom: 6 }}>What's your top priority today?</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: 14 }}>Just one thing — the most important thing you want to accomplish.</p>
              <textarea
                className="input"
                placeholder="e.g., Finish the history essay outline"
                value={formData.priority}
                onChange={(e) => setFormData((p) => ({ ...p, priority: e.target.value }))}
                rows={3}
                autoFocus
              />
            </div>
          )}

          {/* STEP 4: Yesterday's Win */}
          {step === 4 && (
            <div className="animate-up">
              <h2 style={{ marginBottom: 6 }}>What was a win yesterday?</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: 14 }}>Even small ones count! Getting to school, finishing homework, being kind to someone...</p>
              <textarea
                className="input"
                placeholder="e.g., I actually started my homework before dinner"
                value={formData.win}
                onChange={(e) => setFormData((p) => ({ ...p, win: e.target.value }))}
                rows={3}
                autoFocus
              />
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 8 }}>Optional — skip if nothing comes to mind</p>
            </div>
          )}

          {/* STEP 5: Note */}
          {step === 5 && (
            <div className="animate-up">
              <h2 style={{ marginBottom: 6 }}>Anything else on your mind?</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: 14 }}>Share anything you want your coach to know — totally optional.</p>
              <textarea
                className="input"
                placeholder="e.g., I've been having trouble sleeping and it's affecting my focus..."
                value={formData.note}
                onChange={(e) => setFormData((p) => ({ ...p, note: e.target.value }))}
                rows={4}
                autoFocus
              />
            </div>
          )}
        </div>
      </div>

      {/* Navigation buttons */}
      <div
        style={{
          padding: '12px 16px 16px',
          background: 'white',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          gap: 10,
          flexShrink: 0,
          paddingBottom: 'calc(var(--nav-height) + 12px)',
        }}
      >
        {step > 1 && (
          <button
            className="btn btn-outline"
            onClick={() => setStep(step - 1)}
            style={{ flex: 0, minWidth: 80 }}
          >
            ← Back
          </button>
        )}
        <button
          className="btn btn-primary btn-full"
          onClick={handleNext}
          disabled={!canNext()}
          style={{ flex: 1, opacity: canNext() ? 1 : 0.45, cursor: canNext() ? 'pointer' : 'not-allowed' }}
        >
          {step === 5 ? 'Submit check-in ✓' : 'Next →'}
        </button>
      </div>

      <StudentBottomNav />
    </div>
  )
}
