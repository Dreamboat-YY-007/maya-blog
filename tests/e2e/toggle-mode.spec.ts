// tests/e2e/toggle-mode.spec.ts
import { test, expect } from '@playwright/test'

test('toggle mode and persist in localStorage', async ({ page }) => {
  await page.goto('/')

  // Initial mode should be personal (anime layer visible)
  const animeLayer = page.locator('.anime-layer')
  await expect(animeLayer).toBeVisible()

  // Click toggle button
  const toggleBtn = page.locator('.mode-toggle')
  await toggleBtn.click()

  // Anime layer should be hidden (display: none via CSS)
  // Note: .anime-layer has display: var(--maya-anime-display)
  // and [data-theme='focus'] sets --maya-anime-display: none
  await expect(animeLayer).not.toBeVisible()

  // Refresh page
  await page.reload()

  // Mode should still be focus (anime layer hidden)
  await expect(animeLayer).not.toBeVisible()
})
