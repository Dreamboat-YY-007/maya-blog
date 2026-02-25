// tests/e2e/projects.spec.ts
import { test, expect } from '@playwright/test'

test('HiLegal project page renders interactive demo', async ({ page }) => {
  await page.goto('/projects/hilegal')

  // Check if the component title is visible
  await expect(page.locator('.hi-legal-search h3')).toContainText('HiLegal Interactive Demo')

  // Interaction: type in search box
  const searchInput = page.locator('.hi-legal-search .search-input')
  await searchInput.fill('Compliance')

  // Check results
  const results = page.locator('.hi-legal-search .result-item')
  await expect(results).toHaveCount(1)
  await expect(results).toContainText('Compliance Check')
})
