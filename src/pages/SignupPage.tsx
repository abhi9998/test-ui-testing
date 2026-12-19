import { useState, type FormEvent } from 'react'
import { signup } from '../storage'

interface Props {
  onSignedUp: () => void
  onGoToLogin: () => void
}

export function SignupPage({ onSignedUp, onGoToLogin }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const result = signup(email.trim(), password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    onSignedUp()
  }

  return (
    <main className="card">
      <h1>Create account</h1>
      <form onSubmit={handleSubmit} aria-label="Sign up form">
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
            autoComplete="new-password"
            required
            minLength={4}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        <button type="submit">Sign up</button>
      </form>
      <p className="muted">
        Already have an account?{' '}
        <button type="button" className="link" onClick={onGoToLogin}>
          Log in
        </button>
      </p>
    </main>
  )
}
