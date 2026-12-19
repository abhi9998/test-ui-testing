import { test, expect } from '@playwright/test'

test('user can sign up, log in and create a note', async ({ page }) => {
  // Unique email per run so repeated local runs never collide in localStorage.
  const email = `user-${Date.now()}@example.com`
  const password = 'secret123'

  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible()

  // Go to signup and create an account
  await page.getByRole('button', { name: 'Sign up' }).click()
  await expect(page.getByRole('heading', { name: 'Create account' })).toBeVisible()

  const signupForm = page.getByRole('form', { name: 'Sign up form' })
  await signupForm.getByLabel('Email').fill(email)
  await signupForm.getByLabel('Password').fill(password)
  await signupForm.getByRole('button', { name: 'Sign up' }).click()

  // Signup sends us back to login
  await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible()

  const loginForm = page.getByRole('form', { name: 'Log in form' })
  await loginForm.getByLabel('Email').fill(email)
  await loginForm.getByLabel('Password').fill(password)
  await loginForm.getByRole('button', { name: 'Log in' }).click()

  // Todo page
  await expect(page.getByRole('heading', { name: 'My notes' })).toBeVisible()
  await expect(page.getByText(`Signed in as ${email}`)).toBeVisible()
  await expect(page.getByText('No notes yet')).toBeVisible()

  // Create a note
  const noteText = 'Buy milk'
  await page.getByLabel('New note').fill(noteText)
  await page.getByRole('button', { name: 'Add note' }).click()

  const notes = page.getByRole('list', { name: 'Notes' })
  await expect(notes.getByRole('listitem')).toHaveCount(1)
  await expect(notes.getByRole('listitem').first()).toHaveText(noteText)

  // Input is cleared after adding
  await expect(page.getByLabel('New note')).toHaveValue('')
})

test('login with wrong password shows an error', async ({ page }) => {
  await page.goto('/')
  const loginForm = page.getByRole('form', { name: 'Log in form' })
  await loginForm.getByLabel('Email').fill('nobody@example.com')
  await loginForm.getByLabel('Password').fill('wrong')
  await loginForm.getByRole('button', { name: 'Log in' }).click()

  await expect(page.getByRole('alert')).toHaveText('Invalid email or password')
})
