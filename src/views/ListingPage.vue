<template>
  <div>
    <!-- Page header banner -->
    <div class="page-banner relative overflow-hidden py-16">
      <svg class="absolute right-0 top-0 h-full w-1/2 pointer-events-none" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice">
        <polygon points="600,0 200,0 600,240" fill="rgba(255,255,255,0.06)"/>
        <polygon points="600,0 380,0 600,100" fill="rgba(255,255,255,0.08)"/>
        <polygon points="600,240 340,300 600,300" fill="rgba(255,255,255,0.05)"/>
      </svg>
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        <nav class="mb-4 flex items-center gap-2 text-xs text-blue-300">
          <router-link to="/" class="hover:text-white">Beranda</router-link>
          <i class="fas fa-chevron-right text-[10px]"></i>
          <span class="text-white">Portofolio</span>
        </nav>
        <h1 class="text-4xl font-extrabold uppercase tracking-wide text-white md:text-5xl">Semua Solusi & Layanan</h1>
        <div class="banner-divider mt-4"></div>
        <p class="mt-4 text-blue-200">Jelajahi seluruh portofolio layanan dan studi kasus kami</p>
      </div>
    </div>

    <div class="section-container">
      <!-- Filters -->
      <div class="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="category in categories"
            :key="category.id"
            @click="selectedCategory = category.id"
            :class="[
              'border px-4 py-2 text-sm font-bold uppercase tracking-wide transition-all',
              selectedCategory === category.id
                ? 'border-blue-800 bg-gradient-to-r from-blue-900 to-blue-700 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-blue-600 hover:text-blue-700'
            ]"
          >
            {{ category.name }}
          </button>
        </div>
        <p class="text-sm text-slate-500 font-semibold">{{ filteredListings.length }} hasil ditemukan</p>
      </div>

      <div v-if="isLoading" class="flex justify-center py-20">
        <div class="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>

      <div v-else-if="filteredListings.length" class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="listing in filteredListings"
          :key="listing.post_id"
          class="listing-card group cursor-pointer overflow-hidden"
          @click="$router.push(`/listing/${listing.post_id}`)"
        >
          <div class="relative h-56 overflow-hidden">
            <img
              :src="listing.post?.thumbnail_url || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80'"
              :alt="listing.post?.title"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
            <div class="absolute right-0 top-4 price-badge px-4 py-1 text-sm font-bold text-white">
              {{ formatPrice(listing.price) }}
            </div>
          </div>
          <div class="p-5">
            <div class="listing-bar mb-3"></div>
            <h3 class="mb-2 text-lg font-bold uppercase tracking-wide text-slate-900 line-clamp-2">{{ listing.post?.title }}</h3>
            <p class="mb-4 text-sm text-slate-500 line-clamp-2">{{ listing.post?.excerpt }}</p>
            <div class="flex items-center justify-between text-sm">
              <span class="flex items-center gap-1.5 text-slate-500">
                <i class="fas fa-map-marker-alt text-blue-600"></i>
                {{ listing.kabupaten }}, {{ listing.provinsi }}
              </span>
              <span class="font-bold uppercase tracking-wide text-blue-700 text-xs">Detail →</span>
            </div>
          </div>
        </article>
      </div>

      <div v-else class="py-20 text-center text-slate-500">
        <i class="fas fa-search mb-4 text-4xl text-slate-300"></i>
        <p>Tidak ada hasil yang ditemukan.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

const listings = ref([]);
const categories = ref([{ id: null, name: 'Semua' }]);
const selectedCategory = ref(null);
const isLoading = ref(true);

const LISTING_TYPE = window.LISTING_TYPE || 1;
const LISTING_DISPLAY_IN = window.LISTING_DISPLAY_IN || 8;

const filteredListings = computed(() => {
  if (!selectedCategory.value) return listings.value;
  return listings.value.filter(l =>
    l.post?.categories?.some(cat => cat.id === selectedCategory.value)
  );
});

const formatPrice = (price) => {
  if (!price) return 'Hubungi Kami';
  const num = parseFloat(price);
  if (isNaN(num)) return price;
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
};

const fetchData = async () => {
  isLoading.value = true;
  try {
    const response = await axios.get(API_ENDPOINTS.listings, { params: { listing_type: LISTING_TYPE } });
    const data = response?.data?.data || response?.data || [];
    const filtered = data.filter(l => l.listing_type === LISTING_TYPE);
    listings.value = filtered;

    const catMap = {};
    filtered.forEach(l => {
      (l.post?.categories || []).forEach(cat => {
        if (cat.display_in === LISTING_DISPLAY_IN) {
          catMap[cat.id] = { id: cat.id, name: cat.name };
        }
      });
    });
    categories.value = [{ id: null, name: 'Semua' }, ...Object.values(catMap)];
  } catch (error) {
    console.warn('Failed to fetch listings', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => { fetchData(); });
</script>

<style scoped>
.page-banner {
  background: linear-gradient(135deg, #0a1628, #0f1e3d, #0d1a38);
  border-bottom: 3px solid #1d4ed8;
}

.banner-divider {
  width: 48px;
  height: 3px;
  background: linear-gradient(90deg, #3b82f6, #60a5fa);
}

.listing-card {
  border: 1px solid #e2e8f0;
  background: #fff;
  transition: box-shadow 0.3s, transform 0.3s;
}
.listing-card:hover {
  box-shadow: 0 16px 40px -12px rgba(29,78,216,0.2);
  transform: translateY(-3px);
}

.price-badge {
  background: #1d4ed8;
  clip-path: polygon(8% 0, 100% 0, 100% 100%, 0 100%);
}

.listing-bar {
  width: 32px;
  height: 2px;
  background: #1d4ed8;
}
</style>
