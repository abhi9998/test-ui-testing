import { test, expect } from '@playwright/test'

test('user can add two notes', async ({ page }) => {
  // A made-up account, only for this test
  const email = 'test-user@example.com'
  const password = 'test1234'

  // 1. Open the website
  await page.goto('/')

  // 2. Create an account
  await page.getByRole('button', { name: 'Sign up' }).click()
  const signupForm = page.getByRole('form', { name: 'Sign up form' })
  await signupForm.getByLabel('Email').fill(email)
  await signupForm.getByLabel('Password').fill(password)
  await signupForm.getByRole('button', { name: 'Sign up' }).click()

  // 3. Log in
  const loginForm = page.getByRole('form', { name: 'Log in form' })
  await loginForm.getByLabel('Email').fill(email)
  await loginForm.getByLabel('Password').fill(password)
  await loginForm.getByRole('button', { name: 'Log in' }).click()

  // 4. Add the first note
  await page.getByLabel('New note').fill('Buy milk')
  await page.getByRole('button', { name: 'Add note' }).click()

  // 5. Add the second note
  await page.getByLabel('New note').fill('go for hiking')
  await page.getByRole('button', { name: 'Add note' }).click()

  // 6. Check: there are exactly 2 notes, with the newest one on top
  const notes = page.getByRole('list', { name: 'Notes' }).getByRole('listitem')
  await expect(notes).toHaveText(['go for hiking', 'Buy milk'])
})
