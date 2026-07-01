import { createRouter, createWebHashHistory } from 'vue-router';
import PageManagement from '@/views/PageManagement.vue';
import ListingPage from '@/views/ListingPage.vue';
import ListingDetailPage from '@/views/ListingDetailPage.vue';
import BlogPage from '@/views/BlogPage.vue';
import ContactPage from '@/views/ContactPage.vue';
import HelpPage from '@/views/HelpPage.vue';

const routes = [
  { path: '/', name: 'home', component: PageManagement },
  { path: '/listing', name: 'listing', component: ListingPage },
  { path: '/listing/:id', name: 'listing-detail', component: ListingDetailPage },
  // { path: '/blog', name: 'blog', component: BlogPage },
  { path: '/contact', name: 'contact', component: ContactPage },
  { path: '/help', name: 'help', component: HelpPage },
];

const router = createRouter({
  history: createWebHashHistory(window.PATH_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      };
    }
    return { top: 0 };
  },
});

export default router;
