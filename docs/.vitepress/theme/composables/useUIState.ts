// docs/.vitepress/theme/composables/useUIState.ts
import { ref, watch, onMounted } from 'vue'

export type UIMode = 'focus' | 'personal'

const MODE_KEY = 'maya-blog-ui-mode'

export function useUIState() {
  const mode = ref<UIMode>('personal')

  const toggleMode = () => {
    mode.value = mode.value === 'focus' ? 'personal' : 'focus'
  }

  // Persist mode to LocalStorage
  watch(mode, (newMode) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(MODE_KEY, newMode)
      document.documentElement.setAttribute('data-theme', newMode)
    }
  })

  onMounted(() => {
    if (typeof window !== 'undefined') {
      const savedMode = localStorage.getItem(MODE_KEY) as UIMode
      if (savedMode) {
        mode.value = savedMode
      }
      document.documentElement.setAttribute('data-theme', mode.value)
    }
  })

  return {
    mode,
    toggleMode
  }
}
