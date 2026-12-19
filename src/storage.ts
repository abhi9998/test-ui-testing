// Tiny localStorage-backed "backend" so the app needs no server to run or test.

export interface User {
  email: string
  password: string
}

export interface Note {
  id: string
  text: string
  createdAt: number
}

const USERS_KEY = 'todo.users'
const SESSION_KEY = 'todo.session'
const NOTES_KEY = 'todo.notes'

function read<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key)
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function signup(email: string, password: string): { ok: true } | { ok: false; error: string } {
  const users = read<User[]>(USERS_KEY, [])
  if (users.some((u) => u.email === email)) {
    return { ok: false, error: 'An account with that email already exists' }
  }
  users.push({ email, password })
  write(USERS_KEY, users)
  return { ok: true }
}

export function login(email: string, password: string): { ok: true } | { ok: false; error: string } {
  const users = read<User[]>(USERS_KEY, [])
  const match = users.find((u) => u.email === email && u.password === password)
  if (!match) {
    return { ok: false, error: 'Invalid email or password' }
  }
  write(SESSION_KEY, email)
  return { ok: true }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

export function currentUser(): string | null {
  return localStorage.getItem(SESSION_KEY)
}

function notesKey(email: string) {
  return `${NOTES_KEY}.${email}`
}

export function listNotes(email: string): Note[] {
  return read<Note[]>(notesKey(email), [])
}

export function addNote(email: string, text: string): Note {
  const notes = listNotes(email)
  const note: Note = { id: crypto.randomUUID(), text, createdAt: Date.now() }
  notes.unshift(note)
  write(notesKey(email), notes)
  return note
}
