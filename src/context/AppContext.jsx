import { createContext, useContext, useState } from 'react'
import {
  users,
  checkIns as initialCheckIns,
  habits as initialHabits,
  goals as initialGoals,
  messages as initialMessages,
} from '../data/mockData'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [checkIns, setCheckIns] = useState(initialCheckIns)
  const [habits, setHabits] = useState(initialHabits)
  const [goals, setGoals] = useState(initialGoals)
  const [messages, setMessages] = useState(initialMessages)

  // --- Auth ---
  const login = (userId, role) => {
    if (role === 'student') {
      const student = users.students.find((s) => s.id === userId)
      if (student) setCurrentUser({ ...student, role: 'student' })
    } else if (role === 'coach') {
      const coach = users.coaches.find((c) => c.id === userId)
      if (coach) setCurrentUser({ ...coach, role: 'coach' })
    } else if (role === 'admin') {
      setCurrentUser({ ...users.admin, role: 'admin' })
    }
  }

  const logout = () => setCurrentUser(null)

  // --- Onboarding ---
  const completeOnboarding = (focusAreas) => {
    setCurrentUser((prev) => ({ ...prev, onboarded: true, focusAreas }))
  }

  // --- Check-ins ---
  const addCheckIn = (studentId, checkIn) => {
    setCheckIns((prev) => ({
      ...prev,
      [studentId]: [checkIn, ...(prev[studentId] || [])],
    }))
    setCurrentUser((prev) => ({
      ...prev,
      streak: (prev.streak || 0) + 1,
      totalCheckIns: (prev.totalCheckIns || 0) + 1,
    }))
  }

  const hasCheckedInToday = (studentId) => {
    const today = new Date().toISOString().split('T')[0]
    const studentCheckIns = checkIns[studentId] || []
    return studentCheckIns.some((ci) => ci.date === today)
  }

  // --- Habits ---
  const toggleHabit = (studentId, habitId) => {
    setHabits((prev) => {
      const studentHabits = prev[studentId]
      if (!studentHabits) return prev
      return {
        ...prev,
        [studentId]: {
          ...studentHabits,
          categories: studentHabits.categories.map((cat) => ({
            ...cat,
            items: cat.items.map((item) => {
              if (item.id !== habitId) return item
              const today = '0'
              const isChecked = item.completedDays.includes(today)
              const newDays = isChecked
                ? item.completedDays.filter((d) => d !== today)
                : [...item.completedDays, today]
              return {
                ...item,
                completedDays: newDays,
                streak: isChecked ? Math.max(0, item.streak - 1) : item.streak + 1,
              }
            }),
          })),
        },
      }
    })
  }

  // --- Goals ---
  const addGoal = (studentId, goal, termType) => {
    setGoals((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [termType]: [...(prev[studentId]?.[termType] || []), goal],
      },
    }))
  }

  const toggleGoal = (studentId, goalId, termType) => {
    setGoals((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [termType]: (prev[studentId]?.[termType] || []).map((g) =>
          g.id === goalId ? { ...g, completed: !g.completed } : g
        ),
      },
    }))
  }

  // --- Messages ---
  const sendMessage = (threadId, senderId, senderName, text) => {
    const newMsg = {
      id: `msg-${Date.now()}`,
      senderId,
      senderName,
      text,
      timestamp: new Date().toISOString(),
    }
    setMessages((prev) => ({
      ...prev,
      [threadId]: [...(prev[threadId] || []), newMsg],
    }))
  }

  // --- Lookups ---
  const getStudent = (id) => users.students.find((s) => s.id === id)
  const getCoach = (id) => users.coaches.find((c) => c.id === id)
  const getStudentCheckIns = (id) => checkIns[id] || []
  const getStudentHabits = (id) => habits[id] || { categories: [] }
  const getStudentGoals = (id) => goals[id] || { shortTerm: [], longTerm: [] }
  const getThread = (threadId) => messages[threadId] || []

  const getStudentThreadId = (studentId) => {
    const student = users.students.find((s) => s.id === studentId)
    if (!student) return null
    return `${studentId}-${student.coachId}`
  }

  const getFlaggedCheckIns = (coachId) => {
    const coach = users.coaches.find((c) => c.id === coachId)
    if (!coach) return []
    return coach.studentIds.flatMap((sId) => {
      const student = users.students.find((s) => s.id === sId)
      const sCIs = checkIns[sId] || []
      return sCIs
        .filter((ci) => ci.flagged)
        .slice(0, 2)
        .map((ci) => ({ ...ci, studentName: student?.name, studentId: sId, studentAvatar: student?.avatar }))
    })
  }

  const getHabitCompletionRate = (studentId) => {
    const studentHabits = habits[studentId]
    if (!studentHabits) return 0
    const allItems = studentHabits.categories.flatMap((c) => c.items)
    if (allItems.length === 0) return 0
    const completed = allItems.filter((i) => i.completedDays.includes('0')).length
    return Math.round((completed / allItems.length) * 100)
  }

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        login,
        logout,
        completeOnboarding,
        checkIns,
        habits,
        goals,
        messages,
        addCheckIn,
        hasCheckedInToday,
        toggleHabit,
        addGoal,
        toggleGoal,
        sendMessage,
        getStudent,
        getCoach,
        getStudentCheckIns,
        getStudentHabits,
        getStudentGoals,
        getThread,
        getStudentThreadId,
        getFlaggedCheckIns,
        getHabitCompletionRate,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
