<template>
  <div id="app-root">
    <NavbarApp :settings="siteSettings" />
    <main>
      <router-view />
    </main>
    <FooterPage :site-info="siteSettings" :footer-menu="footerMenu" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import NavbarApp from '@/components/NavbarApp.vue';
import FooterPage from '@/components/FooterPage.vue';
import API_ENDPOINTS from '@/config/api';

const siteSettings = ref({});
const footerMenu = ref([]);

const fetchSiteInfo = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.siteInfo());
    siteSettings.value = response?.data?.data || response?.data || {};
  } catch (error) {
    console.warn('Failed to fetch site info', error);
  }
};

const fetchFooterMenu = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.FOOTER_MENU);
    footerMenu.value = response?.data?.data || response?.data || [];
  } catch (error) {
    console.warn('Failed to fetch footer menu', error);
  }
};

onMounted(() => {
  fetchSiteInfo();
  fetchFooterMenu();
});
</script>
