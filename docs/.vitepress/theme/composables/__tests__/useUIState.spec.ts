// docs/.vitepress/theme/composables/__tests__/useUIState.spec.ts
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useUIState } from '../useUIState'
import { nextTick } from 'vue'

describe('useUIState', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  it('should initialize with default mode "personal"', () => {
    const { mode } = useUIState()
    expect(mode.value).toBe('personal')
  })

  it('should toggle mode', () => {
    const { mode, toggleMode } = useUIState()
    toggleMode()
    expect(mode.value).toBe('focus')
    toggleMode()
    expect(mode.value).toBe('personal')
  })

  it('should persist mode to localStorage', async () => {
    const { mode, toggleMode } = useUIState()
    toggleMode()
    await nextTick()
    expect(localStorage.getItem('maya-blog-ui-mode')).toBe('focus')
  })
})
