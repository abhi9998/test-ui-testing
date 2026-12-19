import { useState, type FormEvent } from 'react'
import { login } from '../storage'

interface Props {
  onLoggedIn: (email: string) => void
  onGoToSignup: () => void
}

export function LoginPage({ onLoggedIn, onGoToSignup }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = email.trim()
    const result = login(trimmed, password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    onLoggedIn(trimmed)
  }

  return (
    <main className="card">
      <h1>Log in</h1>
      <form onSubmit={handleSubmit} aria-label="Log in form">
        <label>
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        <button type="submit">Log in</button>
      </form>
      <p className="muted">
        No account yet?{' '}
        <button type="button" className="link" onClick={onGoToSignup}>
          Sign up
        </button>
      </p>
    </main>
  )
}
