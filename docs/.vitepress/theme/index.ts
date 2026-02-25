import DefaultTheme from 'vitepress/theme'
import './styles/index.scss'
import LayoutWrapper from './components/LayoutWrapper.vue'
import HiLegalSearch from './components/demo/HiLegalSearch.vue'

export default {
  extends: DefaultTheme,
  Layout: LayoutWrapper,
  enhanceApp({ app }) {
    app.component('HiLegalSearch', HiLegalSearch)
  }
}
