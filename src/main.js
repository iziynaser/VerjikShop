
import { createApp } from 'vue'

import App from './App.vue'
import router from './router'
import store from './store'

import VueSweetalert2 from 'vue-sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

import './assets/styles/main.css'

import Header from './components/Header.vue'
import Footer from './components/Footer.vue'

const app = createApp(App)

// Plugins
app.use(router)
app.use(store)
app.use(VueSweetalert2)

// Global Components
app.component('Header', Header)
app.component('Footer', Footer)

// Mount Application
app.mount('#app')
