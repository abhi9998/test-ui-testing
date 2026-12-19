import { useState } from 'react'
import './App.css'
import { LoginPage } from './pages/LoginPage'
import { SignupPage } from './pages/SignupPage'
import { TodoPage } from './pages/TodoPage'
import { currentUser, logout } from './storage'

export type Screen = 'login' | 'signup' | 'todo'

export default function App() {
  const [user, setUser] = useState<string | null>(() => currentUser())
  const [screen, setScreen] = useState<Screen>(() => (currentUser() ? 'todo' : 'login'))

  function handleLoggedIn(email: string) {
    setUser(email)
    setScreen('todo')
  }

  function handleLogout() {
    logout()
    setUser(null)
    setScreen('login')
  }

  if (screen === 'todo' && user) {
    return <TodoPage email={user} onLogout={handleLogout} />
  }

  if (screen === 'signup') {
    return <SignupPage onSignedUp={() => setScreen('login')} onGoToLogin={() => setScreen('login')} />
  }

  return <LoginPage onLoggedIn={handleLoggedIn} onGoToSignup={() => setScreen('signup')} />
}
