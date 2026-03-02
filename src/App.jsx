import { Routes, Route, Navigate } from 'react-router-dom'
import { useApp } from './context/AppContext'
import Login from './pages/Login'
import Onboarding from './pages/student/Onboarding'
import StudentDashboard from './pages/student/StudentDashboard'
import ToolLibrary from './pages/student/ToolLibrary'
import CheckIn from './pages/student/CheckIn'
import HabitsGoals from './pages/student/HabitsGoals'
import Messages from './pages/student/Messages'
import CoachDashboard from './pages/coach/CoachDashboard'
import StudentDetail from './pages/coach/StudentDetail'
import CoachMessages from './pages/coach/CoachMessages'
import AdminDashboard from './pages/admin/AdminDashboard'

export default function App() {
  const { currentUser } = useApp()

  if (!currentUser) {
    return (
      <div className="app-shell">
        <Login />
      </div>
    )
  }

  if (currentUser.role === 'student') {
    if (!currentUser.onboarded) {
      return (
        <div className="app-shell">
          <Onboarding />
        </div>
      )
    }
    return (
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<StudentDashboard />} />
          <Route path="/tools" element={<ToolLibrary />} />
          <Route path="/checkin" element={<CheckIn />} />
          <Route path="/habits" element={<HabitsGoals />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    )
  }

  if (currentUser.role === 'coach') {
    return (
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<Navigate to="/coach" replace />} />
          <Route path="/coach" element={<CoachDashboard />} />
          <Route path="/coach/student/:id" element={<StudentDetail />} />
          <Route path="/coach/messages" element={<CoachMessages />} />
          <Route path="*" element={<Navigate to="/coach" replace />} />
        </Routes>
      </div>
    )
  }

  if (currentUser.role === 'admin') {
    return (
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<Navigate to="/admin" replace />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </div>
    )
  }

  return <Navigate to="/" replace />
}
