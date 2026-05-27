import App from './view/App.vue'

import {createApp} from "vue";

import router from './routes'

// 全局 Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import '@mdi/font/css/materialdesignicons.css'
import './assets/css/main.css'

import {createPinia} from "pinia";
import piniaPluginPersistence from 'pinia-plugin-persistedstate'

import {Geetest} from 'vue3-geetest'

const app = createApp(App)
// Core
app.use(router)
// Core Ex
app.use(createPinia().use(piniaPluginPersistence))
// Utils
app.use(Geetest, {
    captchaId: '7004d5db7d9e37a3fea9bad35edd9fee'
})

app.mount('#app')
