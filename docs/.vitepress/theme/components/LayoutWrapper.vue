<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { defineAsyncComponent } from 'vue'
import { useUIState } from '../composables/useUIState'
import ModeToggle from './ModeToggle.vue'

const { Layout } = DefaultTheme
const { mode } = useUIState()

const Live2DWidget = defineAsyncComponent(() => import('./Live2DWidget.vue'))
</script>

<template>
  <Layout>
    <template #layout-top>
      <div v-if="mode === 'personal'" class="anime-layer">
        <!-- Background elements or widgets will go here -->
        <div class="floating-particles"></div>
      </div>
    </template>
    
    <template #layout-bottom>
      <Live2DWidget v-if="mode === 'personal'" />
    </template>
    
    <template #nav-bar-content-after>
      <ModeToggle />
    </template>
  </Layout>
</template>

<style scoped lang="scss">
.floating-particles {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(255,182,193,0.1) 0%, rgba(255,255,255,0) 70%);
  pointer-events: none;
}
</style>
