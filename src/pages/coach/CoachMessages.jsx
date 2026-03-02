import { useState, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import TopBar from '../../components/TopBar'
import { CoachBottomNav } from '../../components/BottomNav'

function formatTime(isoString) {
  const date = new Date(isoString)
  const now = new Date()
  const diffHours = (now - date) / (1000 * 60 * 60)
  if (diffHours < 24) {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  } else if (diffHours < 48) {
    return 'Yesterday'
  }
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function CoachMessages() {
  const { currentUser, users, getThread, sendMessage } = useApp()
  const location = useLocation()
  const scrollRef = useRef(null)

  // Determine which student to show from query param
  const queryStudent = new URLSearchParams(location.search).get('student')
  const myStudents = users.students.filter((s) => currentUser.studentIds?.includes(s.id))
  const initialStudent = queryStudent
    ? myStudents.find((s) => s.id === queryStudent) || myStudents[0]
    : myStudents[0]

  const [selectedStudent, setSelectedStudent] = useState(initialStudent)
  const [newMessage, setNewMessage] = useState('')

  const threadId = selectedStudent ? `${selectedStudent.id}-${selectedStudent.coachId}` : null
  const thread = getThread(threadId)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [thread.length, selectedStudent?.id])

  // Update selected student when query param changes
  useEffect(() => {
    if (queryStudent) {
      const s = myStudents.find((s) => s.id === queryStudent)
      if (s) setSelectedStudent(s)
    }
  }, [queryStudent])

  const handleSend = () => {
    if (!newMessage.trim() || !threadId) return
    sendMessage(threadId, currentUser.id, currentUser.firstName, newMessage.trim())
    setNewMessage('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  // Get last message preview for each student
  const getLastMessage = (studentId) => {
    const tid = `${studentId}-${myStudents.find((s) => s.id === studentId)?.coachId}`
    const t = getThread(tid)
    return t[t.length - 1]
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <TopBar title="Messages" />

      {/* Student selector tabs */}
      <div
        style={{
          background: 'white',
          borderBottom: '1px solid var(--border)',
          padding: '8px 12px',
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
          flexShrink: 0,
        }}
      >
        {myStudents.map((student) => {
          const lastMsg = getLastMessage(student.id)
          const isSelected = selectedStudent?.id === student.id
          return (
            <button
              key={student.id}
              onClick={() => setSelectedStudent(student)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 12px',
                borderRadius: 100,
                border: '1.5px solid',
                borderColor: isSelected ? 'var(--primary)' : 'var(--border)',
                background: isSelected ? 'var(--primary-light)' : 'white',
                cursor: 'pointer',
                fontFamily: 'inherit',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                transition: 'all 0.15s',
              }}
            >
              <div
                className="avatar avatar-sm"
                style={{ background: isSelected ? 'var(--primary)' : undefined }}
              >
                {student.avatar}
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: isSelected ? 'var(--primary)' : 'var(--text)' }}>
                  {student.firstName}
                </div>
                {lastMsg && (
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {lastMsg.senderId === currentUser.id ? 'You: ' : ''}{lastMsg.text}
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {selectedStudent ? (
        <>
          {/* Student info bar */}
          <div
            style={{
              background: 'white',
              borderBottom: '1px solid var(--border)',
              padding: '10px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              flexShrink: 0,
            }}
          >
            <div className="avatar">{selectedStudent.avatar}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{selectedStudent.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{selectedStudent.grade}</div>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="messages-scroll"
            style={{ flex: 1, overflowY: 'auto', background: 'var(--bg)' }}
          >
            {thread.length === 0 && (
              <div className="empty-state" style={{ marginTop: 40 }}>
                <div className="empty-state-icon">💬</div>
                <h3>No messages yet</h3>
                <p>Start the conversation with {selectedStudent.firstName}!</p>
              </div>
            )}

            {thread.length > 0 && (
              <div
                style={{
                  textAlign: 'center',
                  margin: '0 0 16px',
                  padding: '8px 16px',
                  background: 'var(--primary-light)',
                  borderRadius: 10,
                  fontSize: 12,
                  color: 'var(--primary)',
                  fontWeight: 500,
                }}
              >
                💬 Human-only messaging — all responses are from you, the coach.
              </div>
            )}

            {thread.map((msg, index) => {
              const isMe = msg.senderId === currentUser.id
              const showTime =
                index === 0 ||
                new Date(msg.timestamp) - new Date(thread[index - 1].timestamp) > 20 * 60 * 1000

              return (
                <div key={msg.id}>
                  {showTime && (
                    <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-secondary)', margin: '8px 0' }}>
                      {formatTime(msg.timestamp)}
                    </div>
                  )}
                  <div className={`msg-wrapper ${isMe ? 'sent' : 'received'}`}>
                    {!isMe && (
                      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6 }}>
                        <div className="avatar" style={{ width: 28, height: 28, fontSize: 11, flexShrink: 0 }}>
                          {selectedStudent.avatar}
                        </div>
                        <div className="msg-bubble received">{msg.text}</div>
                      </div>
                    )}
                    {isMe && <div className="msg-bubble sent">{msg.text}</div>}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Message input */}
          <div className="msg-input-bar" style={{ paddingBottom: 'calc(var(--nav-height) + 8px)' }}>
            <textarea
              className="input"
              placeholder={`Message ${selectedStudent.firstName}...`}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              style={{ minHeight: 42 }}
            />
            <button
              className="msg-send-btn"
              onClick={handleSend}
              disabled={!newMessage.trim()}
              style={{ opacity: newMessage.trim() ? 1 : 0.5 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        </>
      ) : (
        <div className="empty-state" style={{ flex: 1 }}>
          <div className="empty-state-icon">👥</div>
          <h3>No students yet</h3>
          <p>Students will appear here once assigned to you.</p>
        </div>
      )}

      <CoachBottomNav />
    </div>
  )
}
