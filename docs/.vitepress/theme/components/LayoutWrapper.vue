<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import Countdown from './Countdown.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #home-features-after>
      <Countdown />
    </template>
  </Layout>
</template>
