import { createSSRApp } from 'vue'
import App from './App.vue'
import { enforceEntryLogin } from '@/utils/authGuard.js'

export function createApp() {
  const app = createSSRApp(App)
  // #ifdef MP-WEIXIN
  app.mixin({
    onShow() {
      if (this.$mpType === 'page') enforceEntryLogin()
    }
  })
  // #endif
  return {
    app
  }
}
