import './app.css'
import App from './App.svelte'
import { initLocale } from './i18n/i18n.js'

// Initialize locale on app start
initLocale()

const app = new App({
  target: document.getElementById('app'),
})

export default app
