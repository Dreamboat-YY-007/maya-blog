<script setup lang="ts">
import { useUIState } from '../composables/useUIState'

const { mode, toggleMode } = useUIState()
</script>

<template>
  <button class="mode-toggle" @click="toggleMode">
    {{ mode === 'focus' ? '🎯 焦点模式' : '🌸 个人模式' }}
  </button>
</template>

<style scoped lang="scss">
.mode-toggle {
  padding: 4px 12px;
  border-radius: 20px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-mute);
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: var(--vp-c-brand);
    color: white;
  }
}
</style>
