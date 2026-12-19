import { useState, type FormEvent } from 'react'
import { addNote, listNotes, type Note } from '../storage'

interface Props {
  email: string
  onLogout: () => void
}

export function TodoPage({ email, onLogout }: Props) {
  const [notes, setNotes] = useState<Note[]>(() => listNotes(email))
  const [text, setText] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    addNote(email, trimmed)
    setNotes(listNotes(email))
    setText('')
  }

  return (
    <main className="card">
      <header className="row">
        <h1>My notes</h1>
        <button type="button" className="secondary" onClick={onLogout}>
          Log out
        </button>
      </header>
      <p className="muted">Signed in as {email}</p>

      <form onSubmit={handleSubmit} aria-label="Create note form" className="row">
        <input
          type="text"
          name="note"
          placeholder="What needs doing?"
          aria-label="New note"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add note</button>
      </form>

      {notes.length === 0 ? (
        <p className="muted">No notes yet. Add your first one above.</p>
      ) : (
        <ul className="notes" aria-label="Notes">
          {notes.map((note) => (
            <li key={note.id}>{note.text}</li>
          ))}
        </ul>
      )}
    </main>
  )
}
