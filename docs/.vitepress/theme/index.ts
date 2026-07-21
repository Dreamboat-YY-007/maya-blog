import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './styles/index.scss'
import LayoutWrapper from './components/LayoutWrapper.vue'
import Countdown from './components/Countdown.vue'

export default {
  extends: DefaultTheme,
  Layout: LayoutWrapper,
  enhanceApp({ app }) {
    app.component('Countdown', Countdown)
  },
} satisfies Theme
