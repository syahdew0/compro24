<template>
  <div>
    <!-- Page banner -->
    <div class="page-banner relative overflow-hidden py-16">
      <svg class="absolute right-0 top-0 h-full w-1/2 pointer-events-none" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice">
        <polygon points="600,0 200,0 600,240" fill="rgba(255,255,255,0.05)"/>
        <polygon points="600,0 380,0 600,100" fill="rgba(255,255,255,0.07)"/>
        <polygon points="600,240 340,300 600,300" fill="rgba(255,255,255,0.04)"/>
      </svg>
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        <nav class="mb-4 flex items-center gap-2 text-xs text-blue-300">
          <router-link to="/" class="hover:text-white">Beranda</router-link>
          <i class="fas fa-chevron-right text-[10px]"></i>
          <span class="text-white">Blog</span>
        </nav>
        <h1 class="text-4xl font-extrabold uppercase tracking-wide text-white md:text-5xl">Blog & Artikel</h1>
        <div class="banner-divider mt-4"></div>
        <p class="mt-4 text-blue-200">Temukan artikel, tips, dan wawasan bisnis dari tim kami</p>
      </div>
    </div>

    <div class="section-container">
      <!-- Search & Filter -->
      <div class="mb-10 flex flex-wrap items-center gap-4">
        <div class="relative flex-1 min-w-[200px] max-w-md">
          <i class="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari artikel..."
            class="w-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat.id"
            @click="selectedCategory = cat.id"
            :class="[
              'border px-4 py-2 text-sm font-bold uppercase tracking-wide transition-all',
              selectedCategory === cat.id
                ? 'border-blue-800 bg-gradient-to-r from-blue-900 to-blue-700 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-blue-500 hover:text-blue-700'
            ]"
          >
            {{ cat.name }}
          </button>
        </div>
      </div>

      <div v-if="isLoading" class="flex justify-center py-20">
        <div class="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>

      <div v-else-if="filteredPosts.length" class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="post in filteredPosts"
          :key="post.id"
          class="blog-card group cursor-pointer overflow-hidden"
          @click="$router.push(`/blog/${post.slug}`)"
        >
          <div class="relative h-52 overflow-hidden">
            <img
              :src="post.thumbnail_url || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&q=80'"
              :alt="post.title"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent"></div>
          </div>
          <div class="p-5">
            <div class="mb-3 flex flex-wrap gap-2">
              <span v-for="cat in (post.categories || []).slice(0, 2)" :key="cat.id"
                class="border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-blue-800">
                {{ cat.name }}
              </span>
            </div>
            <div class="blog-bar mb-3"></div>
            <h2 class="mb-2 text-base font-bold uppercase tracking-wide text-slate-900 line-clamp-2 group-hover:text-blue-700 transition-colors">
              {{ post.title }}
            </h2>
            <p class="mb-4 text-sm text-slate-500 line-clamp-2">{{ post.excerpt }}</p>
            <div class="flex items-center justify-between text-xs text-slate-400">
              <span>{{ formatDate(post.published_at || post.created_at) }}</span>
              <span class="font-bold uppercase tracking-wide text-blue-700">Baca →</span>
            </div>
          </div>
        </article>
      </div>

      <div v-else class="py-20 text-center text-slate-500">
        <i class="fas fa-newspaper mb-4 text-4xl text-slate-300"></i>
        <p>Belum ada artikel yang tersedia.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

const posts = ref([]);
const categories = ref([{ id: null, name: 'Semua' }]);
const selectedCategory = ref(null);
const searchQuery = ref('');
const isLoading = ref(true);

const filteredPosts = computed(() => {
  let result = posts.value;
  if (selectedCategory.value) {
    result = result.filter(p => p.categories?.some(cat => cat.id === selectedCategory.value));
  }
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase();
    result = result.filter(p => p.title?.toLowerCase().includes(q) || p.excerpt?.toLowerCase().includes(q));
  }
  return result;
});

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

const fetchPosts = async () => {
  isLoading.value = true;
  try {
    const response = await axios.get(API_ENDPOINTS.posts);
    const data = response?.data?.data || response?.data || [];
    posts.value = Array.isArray(data) ? data : [];

    const catMap = {};
    posts.value.forEach(post => {
      (post.categories || []).forEach(cat => {
        catMap[cat.id] = { id: cat.id, name: cat.name };
      });
    });
    categories.value = [{ id: null, name: 'Semua' }, ...Object.values(catMap)];
  } catch (error) {
    console.warn('Failed to fetch posts', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => { fetchPosts(); });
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

.blog-card {
  border: 1px solid #e2e8f0;
  background: #fff;
  transition: box-shadow 0.3s, transform 0.3s;
}
.blog-card:hover {
  box-shadow: 0 16px 40px -12px rgba(29,78,216,0.2);
  transform: translateY(-3px);
}

.blog-bar {
  width: 32px;
  height: 2px;
  background: #1d4ed8;
}
</style>
