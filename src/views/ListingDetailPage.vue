<template>
  <div>
    <div v-if="isLoading" class="flex justify-center py-32">
      <div class="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
    </div>

    <div v-else-if="listing">
      <!-- Hero image banner -->
      <div class="detail-hero relative h-72 overflow-hidden md:h-96">
        <img
          :src="listing.post?.thumbnail_url || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80'"
          :alt="listing.post?.title"
          class="h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/40 to-transparent"></div>
        <!-- Geometric overlay -->
        <svg class="absolute right-0 top-0 h-full w-1/3 pointer-events-none" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice">
          <polygon points="300,0 80,0 300,220" fill="#1d4ed8" opacity="0.5"/>
          <polygon points="300,0 180,0 300,100" fill="#1e3a8a" opacity="0.6"/>
          <polygon points="300,220 100,400 300,400" fill="#1d4ed8" opacity="0.5"/>
        </svg>
        <div class="absolute bottom-6 left-6 right-6">
          <nav class="mb-3 flex items-center gap-2 text-xs text-blue-300">
            <router-link to="/" class="hover:text-white">Beranda</router-link>
            <i class="fas fa-chevron-right text-[10px]"></i>
            <router-link to="/listing" class="hover:text-white">Portofolio</router-link>
            <i class="fas fa-chevron-right text-[10px]"></i>
            <span class="text-white line-clamp-1">{{ listing.post?.title }}</span>
          </nav>
          <h1 class="text-2xl font-extrabold uppercase tracking-wide text-white md:text-3xl">{{ listing.post?.title }}</h1>
        </div>
      </div>

      <div class="section-container">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_300px]">
          <!-- Main content -->
          <div>
            <div class="mb-6 flex flex-wrap gap-2">
              <span v-for="cat in listing.post?.categories" :key="cat.id"
                class="border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-800">
                {{ cat.name }}
              </span>
              <span v-if="listing.kabupaten" class="flex items-center gap-1.5 border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600">
                <i class="fas fa-map-marker-alt text-blue-600"></i>
                {{ listing.kabupaten }}, {{ listing.provinsi }}
              </span>
            </div>

            <div class="detail-divider mb-6"></div>

            <div
              class="prose prose-slate max-w-none text-slate-700"
              v-html="listing.post?.content || listing.post?.excerpt || 'Tidak ada deskripsi tersedia.'"
            ></div>
          </div>

          <!-- Sidebar -->
          <aside>
            <div class="detail-sidebar sticky top-28 overflow-hidden">
              <div class="detail-sidebar-header p-5">
                <p class="text-xs font-bold uppercase tracking-widest text-blue-300">Harga</p>
                <p class="mt-1 text-2xl font-extrabold text-white">{{ formatPrice(listing.price) }}</p>
              </div>
              <div class="p-5 space-y-3">
                <router-link to="/contact" class="btn-primary w-full justify-center">
                  Hubungi Kami
                </router-link>
                <a
                  v-if="listing.whatsapp || listing.phone"
                  :href="`https://wa.me/${(listing.whatsapp || listing.phone).replace(/\D/g, '')}`"
                  target="_blank"
                  class="flex w-full items-center justify-center gap-2 border-2 border-green-600 bg-white py-3 text-sm font-bold uppercase tracking-wide text-green-700 transition-colors hover:bg-green-50"
                >
                  <i class="fab fa-whatsapp text-green-600"></i> WhatsApp
                </a>
                <div class="space-y-2 border-t border-slate-100 pt-4 text-sm">
                  <div v-if="listing.kabupaten" class="flex items-center gap-2 text-slate-600">
                    <i class="fas fa-map-marker-alt w-4 text-blue-600"></i>
                    {{ listing.kabupaten }}, {{ listing.provinsi }}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>

    <div v-else class="py-32 text-center section-container">
      <i class="fas fa-exclamation-circle mb-4 text-5xl text-slate-300"></i>
      <h2 class="mb-2 text-2xl font-bold text-slate-700">Data tidak ditemukan</h2>
      <p class="mb-8 text-slate-500">Listing yang Anda cari tidak tersedia.</p>
      <router-link to="/listing" class="btn-primary">Kembali ke Portofolio</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

const route = useRoute();
const listing = ref(null);
const isLoading = ref(true);

const formatPrice = (price) => {
  if (!price) return 'Hubungi Kami';
  const num = parseFloat(price);
  if (isNaN(num)) return price;
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
};

const fetchListing = async () => {
  isLoading.value = true;
  try {
    const response = await axios.get(API_ENDPOINTS.listingDetail(route.params.id));
    listing.value = response?.data?.data || response?.data || null;
  } catch (error) {
    console.warn('Failed to fetch listing detail', error);
    listing.value = null;
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => { fetchListing(); });
</script>

<style scoped>
.detail-divider {
  height: 3px;
  background: linear-gradient(90deg, #1d4ed8, rgba(29,78,216,0.1));
}

.detail-sidebar {
  border: 1px solid rgba(29,78,216,0.15);
  background: #fff;
}

.detail-sidebar-header {
  background: linear-gradient(135deg, #0f1e3d, #1e3a8a);
  border-bottom: 2px solid #1d4ed8;
}
</style>
