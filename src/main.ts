import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import VueParallaxJs from 'vue-parallax-js';
import '../index.css';

const app = createApp(App);
app.use(router);
app.use(VueParallaxJs);
app.mount('#app');
