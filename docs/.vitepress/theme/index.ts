import DefaultTheme from 'vitepress/theme'
import './styles/index.scss'
import LayoutWrapper from './components/LayoutWrapper.vue'

export default {
  extends: DefaultTheme,
  Layout: LayoutWrapper,
}
