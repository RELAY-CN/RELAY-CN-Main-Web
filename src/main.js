import App from './view/App.vue'

import {createApp} from "vue";

import router from './routes'

import './assets/css/main.css'

const app = createApp(App)
// Core
app.use(router)

app.mount('#app')
