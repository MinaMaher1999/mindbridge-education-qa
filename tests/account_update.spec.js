import { test, expect } from '@playwright/test'

const BASE_URL = 'http://localhost:3000'
const TEST_EMAIL = 'qa.user@mindbridge.local'
const TEST_PASSWORD = process.env.TEST_PASSWORD

test('Account Update happy path', async ({ page }) => {
  await page.goto(BASE_URL + '/login')

  await page.locator('#email').fill(TEST_EMAIL)
  await page.locator('#password').fill(TEST_PASSWORD)

  await page.getByRole('button', {name: 'Sign in'}).click()

  await page.waitForURL('**/dashboard')

  await page.goto(BASE_URL + '/account')

  await page.getByTestId('account-region').fill('APAC')

  await page.getByTestId('account-save-btn').click()

  await expect(

    page.getByTestId('account-save-success')
  ).toBeVisible()

})
