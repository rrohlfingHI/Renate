import { Link, useLocation } from 'react-router-dom'

// Icons
const HomeIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    {!filled && <polyline points="9 22 9 12 15 12 15 22" />}
  </svg>
)

const GridIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" fill={filled ? 'currentColor' : 'none'} />
    <rect x="14" y="3" width="7" height="7" fill={filled ? 'currentColor' : 'none'} />
    <rect x="3" y="14" width="7" height="7" fill={filled ? 'currentColor' : 'none'} />
    <rect x="14" y="14" width="7" height="7" fill={filled ? 'currentColor' : 'none'} />
  </svg>
)

const ClipboardIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
    <rect x="9" y="3" width="6" height="4" rx="2" fill={filled ? 'currentColor' : 'none'} />
    <path d="M9 12l2 2 4-4" />
  </svg>
)

const ListIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="9" y1="6" x2="20" y2="6" />
    <line x1="9" y1="12" x2="20" y2="12" />
    <line x1="9" y1="18" x2="20" y2="18" />
    <circle cx="4" cy="6" r={filled ? 2 : 1.5} fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'} />
    <circle cx="4" cy="12" r={filled ? 2 : 1.5} fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'} />
    <circle cx="4" cy="18" r={filled ? 2 : 1.5} fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'} />
  </svg>
)

const ChatIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
  </svg>
)

const PeopleIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" fill={filled ? 'currentColor' : 'none'} />
    <path d="M23 21v-2a4 4 0 00-3-3.87" />
    <path d="M16 3.13a4 4 0 010 7.75" />
  </svg>
)

// Student nav items
const STUDENT_ITEMS = [
  { path: '/dashboard', label: 'Home', Icon: HomeIcon },
  { path: '/tools', label: 'Tools', Icon: GridIcon },
  { path: '/checkin', label: 'Check-In', Icon: ClipboardIcon },
  { path: '/habits', label: 'Habits', Icon: ListIcon },
  { path: '/messages', label: 'Messages', Icon: ChatIcon },
]

// Coach nav items
const COACH_ITEMS = [
  { path: '/coach', label: 'Students', Icon: PeopleIcon },
  { path: '/coach/messages', label: 'Messages', Icon: ChatIcon },
]

export function StudentBottomNav({ hasUnreadMessages }) {
  const { pathname } = useLocation()

  return (
    <nav className="bottom-nav">
      {STUDENT_ITEMS.map(({ path, label, Icon }) => {
        const active = pathname === path
        return (
          <Link key={path} to={path} className={`nav-item ${active ? 'active' : ''}`}>
            <span className="nav-icon-wrapper">
              <Icon filled={active} />
              {label === 'Messages' && hasUnreadMessages && <span className="nav-badge" />}
            </span>
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

export function CoachBottomNav({ hasUnreadMessages }) {
  const { pathname } = useLocation()

  return (
    <nav className="bottom-nav">
      {COACH_ITEMS.map(({ path, label, Icon }) => {
        const active = pathname.startsWith(path) && (path === '/coach' ? pathname === '/coach' || pathname.startsWith('/coach/student') : true)
        return (
          <Link key={path} to={path} className={`nav-item ${active ? 'active' : ''}`}>
            <span className="nav-icon-wrapper">
              <Icon filled={active} />
              {label === 'Messages' && hasUnreadMessages && <span className="nav-badge" />}
            </span>
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
