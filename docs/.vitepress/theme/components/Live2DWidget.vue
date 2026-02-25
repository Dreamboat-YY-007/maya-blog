<script setup lang="ts">
import { onMounted, ref } from 'vue'

const isLoading = ref(true)

onMounted(async () => {
  // Dynamically import to avoid SSR issues with 'window'
  const { loadOml2d } = await import('oh-my-live2d')
  
  loadOml2d({
    models: [
      {
        path: 'https://model.oml2d.com/Pio/model.json',
        position: [0, 50],
        scale: 0.1
      }
    ],
    parent: '.live2d-container'
  }).then(() => {
    isLoading.value = false
  })
})
</script>

<template>
  <div class="live2d-widget">
    <div v-if="isLoading" class="live2d-placeholder">
      Loading mascot...
    </div>
    <div class="live2d-container"></div>
  </div>
</template>

<style scoped lang="scss">
.live2d-widget {
  position: fixed;
  right: 20px;
  bottom: 20px;
  width: 200px;
  height: 300px;
  pointer-events: none;
  z-index: 100;
  
  .live2d-container {
    width: 100%;
    height: 100%;
    pointer-events: auto;
  }
}

.live2d-placeholder {
  position: absolute;
  bottom: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 12px;
}
</style>
