import { test, expect } from './fixtures.js'

test.beforeEach(async ({ page }) => { await page.goto('/') })

test('the homepage shows a tile for each trainer', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Assembly Trainers' })).toBeVisible()
  await expect(page.getByRole('link', { name: /Z80 Trainer/ })).toBeVisible()
  await expect(page.getByRole('link', { name: /Game Boy Trainer/ })).toBeVisible()
  await expect(page.getByRole('link', { name: /6502 Trainer/ })).toBeVisible()
})

for (const [name, hash, tab] of [['Z80 Trainer', 'z80', 'Learn'], ['Game Boy Trainer', 'gameboy', 'Learn'], ['6502 Trainer', '6502', 'Learn']]) {
  test(`${name}: tile opens the app and Home returns to the tiles`, async ({ page }) => {
    await page.getByRole('link', { name: new RegExp(name) }).click()
    await expect(page).toHaveURL(new RegExp(`#/${hash}$`))
    await expect(page.getByRole('tab', { name: tab })).toBeVisible()
    await expect(page).toHaveTitle(name)
    await page.getByRole('button', { name: /all trainers/i }).click()
    await expect(page.getByRole('heading', { name: 'Assembly Trainers' })).toBeVisible()
    await expect(page).toHaveTitle('Assembly Trainers')
  })
}

test('opening a trainer URL directly works, and the browser Back button returns home', async ({ page }) => {
  await page.goto('/#/gameboy')
  await expect(page.getByRole('tab', { name: 'Sandbox' })).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('heading', { name: 'Assembly Trainers' })).toBeVisible()
})

test('progress in one trainer does not leak into the other', async ({ page }) => {
  await page.goto('/#/z80')
  await page.getByRole('tab', { name: 'Sandbox' }).click()
  await page.goto('/#/gameboy')
  await expect(page.getByRole('tab', { name: 'Learn', selected: true })).toBeVisible()
})
