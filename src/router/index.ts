import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import OurGames from '../pages/OurGames.vue';
import Solutions from '../pages/Solutions.vue';
import Partners from '../pages/Partners.vue';
import AboutUs from '../pages/AboutUs.vue';
import Contact from '../pages/Contact.vue';
import GameDetails from '../pages/GameDetails.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/games', name: 'OurGames', component: OurGames },
  { path: '/solutions', name: 'Solutions', component: Solutions },
  { path: '/partners', name: 'Partners', component: Partners },
  { path: '/about', name: 'AboutUs', component: AboutUs },
  { path: '/contact', name: 'Contact', component: Contact },
  { path: '/game/:id', name: 'GameDetails', component: GameDetails, props: true },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;
