import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { router } from './router'
import { APP_TITLE } from './brand'
import './style.css'

document.title = APP_TITLE

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
