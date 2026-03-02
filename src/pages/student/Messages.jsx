import { useState, useEffect, useRef } from 'react'
import { useApp } from '../../context/AppContext'
import TopBar from '../../components/TopBar'
import { StudentBottomNav } from '../../components/BottomNav'

function formatTime(isoString) {
  const date = new Date(isoString)
  const now = new Date()
  const diffHours = (now - date) / (1000 * 60 * 60)

  if (diffHours < 24) {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  } else if (diffHours < 48) {
    return 'Yesterday'
  } else {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }
}

export default function Messages() {
  const { currentUser, getThread, getStudentThreadId, sendMessage, getCoach } = useApp()
  const [newMessage, setNewMessage] = useState('')
  const scrollRef = useRef(null)

  const threadId = getStudentThreadId(currentUser.id)
  const thread = getThread(threadId)
  const coach = getCoach(currentUser.coachId)

  useEffect(() => {
    // Scroll to bottom when messages change
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [thread.length])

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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Top bar with coach info */}
      <div className="topbar" style={{ flexDirection: 'column', height: 'auto', padding: '10px 16px 10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <span className="topbar-logo">On Track</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="avatar avatar-sm avatar-teal">{coach?.avatar}</div>
            <button
              className="topbar-action"
              onClick={() => {/* logout handled via TopBar */ }}
            />
          </div>
        </div>
        {/* Coach info header */}
        {coach && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              width: '100%',
              padding: '8px 0 2px',
              borderTop: '1px solid var(--border)',
              marginTop: 8,
            }}
          >
            <div className="avatar avatar-teal" style={{ width: 36, height: 36, fontSize: 13 }}>{coach.avatar}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{coach.name}</div>
              <div style={{ fontSize: 12, color: 'var(--success)', fontWeight: 600 }}>● Your Focus Coach</div>
            </div>
          </div>
        )}
      </div>

      {/* Messages scroll area */}
      <div
        ref={scrollRef}
        className="messages-scroll"
        style={{ flex: 1, overflowY: 'auto', background: 'var(--bg)' }}
      >
        {thread.length === 0 && (
          <div className="empty-state" style={{ marginTop: 40 }}>
            <div className="empty-state-icon">💬</div>
            <h3>Start the conversation</h3>
            <p>Say hi to {coach?.name}! They're here to help you.</p>
          </div>
        )}

        {/* Coach intro disclaimer */}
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
            💬 This is a direct message with your coach. All messages are human — no bots.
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
                    <div className="avatar avatar-teal" style={{ width: 28, height: 28, fontSize: 11, flexShrink: 0 }}>
                      {msg.senderName?.slice(0, 2).toUpperCase()}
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
          placeholder={`Message ${coach?.firstName || 'your coach'}...`}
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

      <StudentBottomNav />
    </div>
  )
}
