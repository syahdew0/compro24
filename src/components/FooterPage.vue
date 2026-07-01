<template>
  <footer class="footer-shell relative overflow-hidden">
    <!-- Geometric decoration -->
    <svg class="absolute right-0 top-0 h-full w-96 pointer-events-none opacity-10" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
      <polygon points="400,0 100,0 400,260" fill="#3b82f6"/>
      <polygon points="400,0 260,0 400,120" fill="#60a5fa"/>
      <polygon points="400,240 160,400 400,400" fill="#3b82f6"/>
    </svg>

    <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:px-8 lg:px-10">
      <!-- Top accent bar -->
      <div class="footer-accent-bar mb-12"></div>

      <div class="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
        <!-- Brand column -->
        <div class="lg:col-span-2">
          <router-link to="/" class="inline-flex items-center gap-3">
            <div class="footer-logo-icon flex h-10 w-10 items-center justify-center">
              <i class="fas fa-building text-white"></i>
            </div>
            <span v-if="!siteInfo.logo_url" class="text-2xl font-extrabold uppercase tracking-wider text-white">{{ siteInfo.name || 'Company Profile' }}</span>
            <img v-else :src="siteInfo.logo_url" :alt="siteInfo.name" class="h-10 w-auto object-contain" />
          </router-link>
          <div class="footer-kicker-bar mt-5 mb-4"></div>
          <p class="max-w-sm text-sm leading-relaxed text-slate-400">
            {{ siteInfo.description || 'Mitra strategis untuk pertumbuhan bisnis profesional Anda.' }}
          </p>
          <div class="mt-6 flex gap-2">
            <a v-for="social in socialLinks" :key="social.icon" :href="social.url" target="_blank" rel="noopener noreferrer"
               class="footer-social-btn flex h-9 w-9 items-center justify-center">
              <i :class="social.icon" class="text-sm"></i>
            </a>
          </div>
        </div>

        <!-- Nav column -->
        <div>
          <h4 class="footer-heading mb-5 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Navigasi</h4>
          <ul class="space-y-2.5">
            <li v-for="item in mainLinks" :key="item.path">
              <router-link :to="item.path" class="footer-link flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <i class="fas fa-chevron-right text-[10px] text-blue-500"></i>
                {{ item.label }}
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Contact column -->
        <div>
          <h4 class="footer-heading mb-5 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Kontak</h4>
          <ul class="space-y-3">
            <li v-if="siteInfo.phone" class="flex items-center gap-3 text-sm text-slate-400">
              <i class="fas fa-phone w-4 text-blue-500"></i>
              <a :href="`tel:${siteInfo.phone}`" class="hover:text-white transition-colors">{{ siteInfo.phone }}</a>
            </li>
            <li v-if="siteInfo.email" class="flex items-center gap-3 text-sm text-slate-400">
              <i class="fas fa-envelope w-4 text-blue-500"></i>
              <a :href="`mailto:${siteInfo.email}`" class="hover:text-white transition-colors">{{ siteInfo.email }}</a>
            </li>
            <li v-if="siteInfo.address" class="flex items-start gap-3 text-sm text-slate-400">
              <i class="fas fa-map-marker-alt mt-0.5 w-4 text-blue-500"></i>
              <span>{{ siteInfo.address }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
        <p class="text-xs text-slate-500">
          &copy; {{ currentYear }} {{ siteInfo.name || 'Company Profile' }}. All rights reserved.
        </p>
        <div class="flex items-center gap-1 text-xs text-slate-600">
          <span class="inline-block h-1.5 w-1.5 rounded-full bg-blue-500"></span>
          <span>BRANDING</span>
          <span class="inline-block h-1.5 w-1.5 rounded-full bg-blue-500"></span>
          <span>INNOVATION</span>
          <span class="inline-block h-1.5 w-1.5 rounded-full bg-blue-500"></span>
          <span>PURPOSE</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue';

/* global defineProps */
const props = defineProps({
  siteInfo: { type: Object, default: () => ({}) },
  footerMenu: { type: Array, default: () => [] },
});

const currentYear = new Date().getFullYear();

const mainLinks = computed(() => {
  if (props.footerMenu && props.footerMenu.length) {
    return props.footerMenu.map(item => ({ label: item.title || item.name, path: item.url || item.link || '/' }));
  }
  return [
    { label: 'Beranda', path: '/' },
    { label: 'Layanan', path: '/#services' },
    { label: 'Portofolio', path: '/listing' },
    { label: 'Blog', path: '/blog' },
    { label: 'Hubungi Kami', path: '/contact' },
    { label: 'Bantuan', path: '/help' },
  ];
});

const socialLinks = [
  { icon: 'fab fa-instagram', url: '#' },
  { icon: 'fab fa-linkedin-in', url: '#' },
  { icon: 'fab fa-facebook-f', url: '#' },
  { icon: 'fab fa-twitter', url: '#' },
];
</script>

<style scoped>
.footer-shell {
  background: #070f1f;
  border-top: 3px solid #1d4ed8;
}

.footer-accent-bar {
  height: 2px;
  background: linear-gradient(90deg, #1d4ed8, #3b82f6, #60a5fa, transparent);
  opacity: 0.4;
}

.footer-kicker-bar {
  width: 36px;
  height: 3px;
  background: #3b82f6;
}

.footer-logo-icon {
  background: linear-gradient(135deg, #1d4ed8, #3b82f6);
}

.footer-social-btn {
  background: rgba(255,255,255,0.06);
  color: rgb(148, 163, 184);
  border: 1px solid rgba(255,255,255,0.1);
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}

.footer-social-btn:hover {
  background: rgba(29, 78, 216, 0.4);
  color: #93c5fd;
  border-color: rgba(59, 130, 246, 0.4);
}
</style>
