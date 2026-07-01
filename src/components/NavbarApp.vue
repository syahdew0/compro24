<template>
  <header class="navbar-shell sticky top-0 z-50">
    <div class="navbar-top-bar"></div>
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 md:px-8 lg:px-10">
      <!-- Logo -->
      <router-link to="/" class="flex items-center gap-3">
        <img v-if="showLogo" :src="logo" alt="Logo" class="h-10 w-auto object-contain" @error="logoError = true" />
        <div v-else class="navbar-logo-icon flex h-9 w-9 flex-shrink-0 items-center justify-center">
          <i class="fas fa-building text-white text-sm"></i>
        </div>
        <span class="text-xl font-extrabold uppercase tracking-wider text-white">
          {{ siteTitle }}
        </span>
      </router-link>

      <!-- Desktop Nav -->
      <nav class="hidden items-center gap-1 md:flex">
        <router-link
          v-for="item in mainMenus"
          :key="item.id"
          :to="getMenuTo(item)"
          :target="item.target"
          class="navbar-link px-4 py-2 text-sm font-semibold uppercase tracking-wider"
          active-class="navbar-link-active"
        >
          {{ item.title }}
        </router-link>
        <router-link
          v-if="lastMenu"
          :to="getMenuTo(lastMenu)"
          :target="lastMenu.target"
          class="navbar-cta ml-4 px-6 py-2.5 text-sm font-bold uppercase tracking-wide"
        >
          {{ lastMenu.title }}
        </router-link>
      </nav>

      <!-- Mobile hamburger -->
      <button @click="mobileOpen = !mobileOpen" class="flex h-10 w-10 items-center justify-center border border-white/30 md:hidden">
        <i :class="['fas text-white', mobileOpen ? 'fa-times' : 'fa-bars']"></i>
      </button>
    </div>

    <!-- Mobile menu -->
    <div v-show="mobileOpen" class="navbar-mobile border-t border-white/10 px-4 pb-4 md:hidden">
      <nav class="flex flex-col gap-1 pt-2">
        <router-link
          v-for="item in mainMenus"
          :key="`mobile-${item.id}`"
          :to="getMenuTo(item)"
          :target="item.target"
          class="px-4 py-3 text-sm font-semibold uppercase tracking-wider text-white/80 hover:bg-white/10 hover:text-white"
          @click="mobileOpen = false"
        >
          {{ item.title }}
        </router-link>
        <router-link
          v-if="lastMenu"
          :to="getMenuTo(lastMenu)"
          :target="lastMenu.target"
          class="navbar-cta mt-2 justify-center px-6 py-2.5 text-center text-sm font-bold uppercase tracking-wide"
          @click="mobileOpen = false"
        >
          {{ lastMenu.title }}
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import API_ENDPOINTS, { API_URL } from '@/config/api';

/* global defineProps */
const props = defineProps({
  settings: { type: Object, default: () => ({}) },
  menuItems: { type: Array, default: () => [] },
});

const mobileOpen = ref(false);
const logo = ref('');
const logoError = ref(false);
const menus = ref([]);

const siteTitle = computed(() => (
  props.settings?.site_title ||
  props.settings?.siteTitle ||
  props.settings?.title ||
  'Company Profile'
));

const showLogo = computed(() => Boolean(logo.value) && !logoError.value);

const mainMenus = computed(() => menus.value.slice(0, -1));
const lastMenu = computed(() => menus.value[menus.value.length - 1] || null);

const defaultMenuItems = [
  { id: 1, title: 'Beranda', path: '/', target: '_self', parent_id: null },
  { id: 2, title: 'Layanan', path: '/#services', target: '_self', parent_id: null },
  { id: 3, title: 'Portofolio', path: '/listing', target: '_self', parent_id: null },
  { id: 4, title: 'Blog', path: '/blog', target: '_self', parent_id: null },
  { id: 5, title: 'Bantuan', path: '/help', target: '_self', parent_id: null },
];

const getMenuTo = (item) => {
  const rawPath = (item?.path || '/').trim();

  if (rawPath === '/') {
    return '#/';
  }

  if (rawPath.startsWith('#') && !rawPath.startsWith('#/')) {
    return { path: '/', hash: rawPath };
  }

  return rawPath;
};

const joinUrl = (base, path) => {
  if (!path) return base;
  const cleanBase = String(base || '').replace(/\/$/, '');
  const cleanPath = String(path).replace(/^\//, '');
  return `${cleanBase}/${cleanPath}`;
};

const fetchLogo = async () => {
  try {
    const res = await axios.get(API_ENDPOINTS.settingLogo);
    const raw = res?.data?.data || res?.data || {};
    const candidate = raw.logo || raw.icon || raw.value;
    logoError.value = false;
    if (candidate) {
      logo.value = /^https?:\/\//i.test(candidate) ? candidate : joinUrl(API_URL, candidate);
    } else {
      logo.value = '';
    }
  } catch (error) {
    console.warn('Failed to fetch logo, using settings', error);
    logoError.value = false;
    logo.value = props.settings?.logo || '';
  }
};

const fetchMenu = async () => {
  try {
    const menuGroup = window.MENU_GROUP_SLUG || 'main';
    const response = await axios.get(API_ENDPOINTS.menuListByGroup(menuGroup));
    const items = response?.data?.data || response?.data || [];

    if (items.length > 0) {
      menus.value = [...items]
        .sort((a, b) => {
          const orderA = Number.isFinite(Number(a?.order)) ? Number(a.order) : Number.MAX_SAFE_INTEGER;
          const orderB = Number.isFinite(Number(b?.order)) ? Number(b.order) : Number.MAX_SAFE_INTEGER;
          if (orderA !== orderB) return orderA - orderB;
          const idA = Number.isFinite(Number(a?.id)) ? Number(a.id) : Number.MAX_SAFE_INTEGER;
          const idB = Number.isFinite(Number(b?.id)) ? Number(b.id) : Number.MAX_SAFE_INTEGER;
          return idA - idB;
        })
        .map((item) => ({
          id: item.id,
          title: item.title || item.label || item.name || 'Tanpa Judul',
          path: item.path || item.url || item.link || '/',
          target: item.target || (item.open_in_new_tab ? '_blank' : '_self'),
          parent_id: item.parent_id || null,
          order: item.order,
        }));
    } else {
      menus.value = defaultMenuItems;
    }
  } catch (error) {
    console.warn('Failed to fetch menu, using defaults', error);
    menus.value = defaultMenuItems;
  }
};

onMounted(() => {
  fetchLogo();
  fetchMenu();
});
</script>

<style scoped>
.navbar-shell {
  background: #0f1e3d;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 4px 24px -8px rgba(10, 22, 60, 0.6);
}

.navbar-top-bar {
  height: 3px;
  background: linear-gradient(90deg, #1d4ed8, #3b82f6, #60a5fa, #1d4ed8);
  background-size: 200% 100%;
}

.navbar-logo-icon {
  background: linear-gradient(135deg, #1d4ed8, #3b82f6);
}

.navbar-link {
  color: rgba(255, 255, 255, 0.75);
  transition: color 0.2s;
  position: relative;
}

.navbar-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 50%;
  right: 50%;
  height: 2px;
  background: #3b82f6;
  transition: left 0.2s, right 0.2s;
}

.navbar-link:hover {
  color: #fff;
}

.navbar-link:hover::after,
.navbar-link-active::after {
  left: 0.75rem;
  right: 0.75rem;
}

.navbar-link-active {
  color: #fff;
}

.navbar-cta {
  background: linear-gradient(135deg, #1d4ed8, #3b82f6);
  color: #fff;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: opacity 0.2s, transform 0.2s;
}

.navbar-cta:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.navbar-mobile {
  background: #0f1e3d;
}
</style>
