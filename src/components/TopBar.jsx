import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

// Back arrow SVG
const BackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
)

// Logout/exit icon
const LogoutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
)

export default function TopBar({ title, showBack, backTo, rightContent, hideLogout }) {
  const navigate = useNavigate()
  const { currentUser, logout } = useApp()

  const handleBack = () => {
    if (backTo) navigate(backTo)
    else navigate(-1)
  }

  return (
    <div className="topbar">
      {/* Left: back button or logo */}
      {showBack ? (
        <button className="topbar-action" onClick={handleBack}>
          <BackIcon />
        </button>
      ) : (
        <span className="topbar-logo">On Track</span>
      )}

      {/* Center: title */}
      {title && (
        <span className="topbar-title" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
          {title}
        </span>
      )}

      {/* Right: custom content or avatar/logout */}
      {rightContent || (
        !hideLogout && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {currentUser && (
              <div
                className="avatar avatar-sm"
                style={{ cursor: 'default', fontSize: 11 }}
                title={currentUser.name}
              >
                {currentUser.avatar}
              </div>
            )}
            <button className="topbar-action" onClick={logout} title="Sign out" style={{ gap: 4 }}>
              <LogoutIcon />
              <span style={{ fontSize: 12 }}>Out</span>
            </button>
          </div>
        )
      )}
    </div>
  )
}
