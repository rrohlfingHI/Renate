import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { onboardingQuestions } from '../../data/mockData'

// Determine focus areas from answers
function computeFocusAreas(answers) {
  const areas = new Set()
  onboardingQuestions.forEach((q) => {
    const answer = answers[q.id]
    if (answer && q.flagValues.includes(answer)) {
      areas.add(q.focusArea)
    }
  })
  // Always add at least one for new users
  if (areas.size === 0) areas.add('Goal Setting')
  return Array.from(areas)
}

const TOTAL = onboardingQuestions.length

export default function Onboarding() {
  const { currentUser, completeOnboarding, getCoach } = useApp()
  const [step, setStep] = useState(0) // 0 = welcome, 1..N = questions, N+1 = results
  const [answers, setAnswers] = useState({})
  const [focusAreas, setFocusAreas] = useState([])

  const coach = getCoach(currentUser?.coachId)
  const isWelcome = step === 0
  const isResults = step === TOTAL + 1
  const questionIndex = step - 1 // 0-based when step >= 1
  const currentQ = !isWelcome && !isResults ? onboardingQuestions[questionIndex] : null
  const progress = isWelcome ? 0 : isResults ? 100 : Math.round((questionIndex / TOTAL) * 100)

  const selectAnswer = (value) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: value }))
  }

  const handleNext = () => {
    if (isWelcome) {
      setStep(1)
    } else if (questionIndex < TOTAL - 1) {
      setStep(step + 1)
    } else {
      // Last question — compute results
      const areas = computeFocusAreas(answers)
      setFocusAreas(areas)
      setStep(TOTAL + 1)
    }
  }

  const handleBack = () => {
    if (step > 0) setStep(step - 1)
  }

  const handleFinish = () => {
    completeOnboarding(focusAreas)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      {/* Progress bar (hidden on welcome) */}
      {!isWelcome && (
        <div style={{ height: 4, background: 'var(--border)' }}>
          <div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, var(--primary), #8B5CF6)',
              width: `${progress}%`,
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      )}

      <div style={{ flex: 1, padding: '24px 20px', display: 'flex', flexDirection: 'column' }}>
        {/* WELCOME SCREEN */}
        {isWelcome && (
          <div className="animate-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>🎯</div>
              <h1 style={{ marginBottom: 12 }}>Welcome, {currentUser?.firstName}!</h1>
              <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 320, margin: '0 auto' }}>
                Let's take 2 minutes to learn about how you work best — so we can set you up for success.
              </p>
            </div>

            {coach && (
              <div className="card-lg" style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="avatar avatar-lg avatar-teal">{coach.avatar}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{coach.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Your Focus Coach</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{coach.bio}</div>
                </div>
              </div>
            )}

            <div className="card" style={{ background: 'var(--primary-light)', border: '1.5px solid var(--primary-mid)', marginBottom: 24 }}>
              <p style={{ fontSize: 14, color: 'var(--primary)', fontWeight: 500 }}>
                💡 This isn't a test — there are no wrong answers. Just answer honestly about how things actually feel for you.
              </p>
            </div>

            <button className="btn btn-primary btn-full btn-lg" onClick={handleNext}>
              Let's go! →
            </button>
          </div>
        )}

        {/* QUESTION SCREENS */}
        {currentQ && (
          <div className="animate-up" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {/* Step indicator */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
              <button
                onClick={handleBack}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: 13, fontWeight: 600, fontFamily: 'inherit', padding: '4px 0' }}
              >
                ← Back
              </button>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
                {questionIndex + 1} of {TOTAL}
              </span>
            </div>

            <h2 style={{ fontSize: 20, lineHeight: 1.4, marginBottom: 24, color: 'var(--text)' }}>
              {currentQ.question}
            </h2>

            <div style={{ flex: 1 }}>
              {currentQ.options.map((opt) => (
                <button
                  key={opt.value}
                  className={`onboarding-option ${answers[currentQ.id] === opt.value ? 'selected' : ''}`}
                  onClick={() => selectAnswer(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              className="btn btn-primary btn-full btn-lg"
              onClick={handleNext}
              disabled={!answers[currentQ.id]}
              style={{
                marginTop: 16,
                opacity: answers[currentQ.id] ? 1 : 0.45,
                cursor: answers[currentQ.id] ? 'pointer' : 'not-allowed',
              }}
            >
              {questionIndex === TOTAL - 1 ? 'See my results →' : 'Next →'}
            </button>
          </div>
        )}

        {/* RESULTS SCREEN */}
        {isResults && (
          <div className="animate-up" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <div style={{ fontSize: 56, marginBottom: 12 }}>🌟</div>
              <h1 style={{ marginBottom: 8 }}>Here's your focus profile</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>
                Based on your answers, these are the areas we'll work on together:
              </p>
            </div>

            <div style={{ marginBottom: 24 }}>
              {focusAreas.map((area, i) => (
                <div
                  key={area}
                  className="card"
                  style={{
                    marginBottom: 10,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    animationDelay: `${i * 0.1}s`,
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: 'var(--primary-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      flexShrink: 0,
                    }}
                  >
                    {areaEmoji(area)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{area}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{areaDesc(area)}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="card" style={{ background: 'var(--success-light)', border: '1.5px solid #6EE7B7', marginBottom: 24 }}>
              <p style={{ fontSize: 14, color: '#065F46', fontWeight: 500 }}>
                ✅ Your coach {coach?.name} can already see your focus areas and will use them to personalize your coaching sessions.
              </p>
            </div>

            <button className="btn btn-primary btn-full btn-lg" onClick={handleFinish}>
              Go to my dashboard →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function areaEmoji(area) {
  const map = {
    'Getting Started': '🚀',
    'Long-term Projects': '📅',
    'Managing Distractions': '🎯',
    'Organization': '🗂️',
    'Staying Focused': '🧠',
    'Managing Overwhelm': '🌬️',
    'Time Management': '⏰',
    'Goal Setting': '⭐',
  }
  return map[area] || '✨'
}

function areaDesc(area) {
  const map = {
    'Getting Started': 'Building momentum and beating procrastination',
    'Long-term Projects': 'Planning ahead and breaking big tasks into steps',
    'Managing Distractions': 'Creating focused environments and managing interruptions',
    'Organization': 'Keeping track of materials, assignments, and deadlines',
    'Staying Focused': 'Sustaining attention and getting into a flow state',
    'Managing Overwhelm': 'Calming the mental load and tackling tasks one at a time',
    'Time Management': 'Estimating time, scheduling tasks, and staying on track',
    'Goal Setting': 'Setting meaningful goals and tracking progress',
  }
  return map[area] || 'Building skills and strategies that work for you'
}
