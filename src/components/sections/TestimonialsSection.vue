<template>
  <section class="testimonials-shell relative overflow-hidden">
    <!-- Geometric bg -->
    <svg class="absolute left-0 bottom-0 h-48 w-48 pointer-events-none opacity-10" viewBox="0 0 200 200">
      <polygon points="0,200 0,60 140,200" fill="#3b82f6"/>
      <polygon points="0,200 0,120 70,200" fill="#60a5fa"/>
    </svg>

    <div class="relative section-container">
      <div class="section-head">
        <span class="section-kicker">{{ sectionState.badge }}</span>
        <h2 class="section-title">{{ sectionState.title }}</h2>
        <p class="section-subtitle">{{ sectionState.subtitle }}</p>
      </div>

      <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
        <article v-for="testimonial in testimonials" :key="testimonial.id || testimonial.name" class="testimonial-card relative overflow-hidden p-8">
          <!-- Geometric corner accent -->
          <svg class="absolute right-0 top-0 h-16 w-16 pointer-events-none" viewBox="0 0 60 60">
            <polygon points="60,0 15,0 60,45" fill="#1d4ed8" opacity="0.12"/>
          </svg>

          <div class="testimonial-quote mb-5">
            <i class="fas fa-quote-left text-2xl text-blue-200"></i>
          </div>
          <div class="mb-4 flex items-center gap-1">
            <i v-for="star in 5" :key="star" class="fas fa-star text-sm text-yellow-400"></i>
          </div>
          <p class="mb-6 text-sm leading-relaxed text-slate-600 italic">{{ testimonial.content }}</p>
          <div class="flex items-center gap-4 border-t border-slate-100 pt-5">
            <div class="testimonial-avatar flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden text-sm font-bold text-white">
              <img v-if="testimonial.avatar" :src="testimonial.avatar" :alt="testimonial.name" class="h-full w-full object-cover" />
              <span v-else>{{ getInitials(testimonial.name) }}</span>
            </div>
            <div>
              <h4 class="font-bold uppercase tracking-wide text-sm text-slate-900">{{ testimonial.name }}</h4>
              <p class="text-xs text-blue-600 font-semibold">{{ testimonial.role }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

/* global defineProps */
const props = defineProps({ pageData: { type: Object, default: () => ({}) } });

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

const baseSection = {
  badge: 'Testimoni',
  title: 'Apa Kata Mereka?',
  subtitle: 'Kepuasan klien adalah prioritas utama kami. Berikut pengalaman mereka bersama kami.',
};

const sectionState = ref({ ...baseSection });
const testimonials = ref([]);
const isLoading = ref(true);

const fallbackTestimonials = [
  { id: 1, name: 'Budi Santoso', role: 'Direktur Operasional', avatar: null, content: '"Pendekatan tim sangat terstruktur. Dalam beberapa bulan, proses internal kami jadi lebih efisien dan terukur."' },
  { id: 2, name: 'Siti Nurhaliza', role: 'Head of Business Development', avatar: null, content: '"Kami terbantu dalam menyusun strategi ekspansi yang realistis. Insight-nya tajam dan mudah dieksekusi."' },
  { id: 3, name: 'Ahmad Wijaya', role: 'CEO Startup Teknologi', avatar: null, content: '"Kolaborasinya cepat, komunikatif, dan fokus ke hasil. Dampaknya langsung terasa pada performa tim kami."' },
];

const getInitials = (name) => {
  if (!name) return '?';
  const parts = String(name).trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return String(name).slice(0, 2).toUpperCase();
};

const getCachedHomeData = () => {
  if (typeof window === 'undefined') return null;
  try { const raw = localStorage.getItem(HOME_STORAGE_KEY); return raw ? JSON.parse(raw) : null; }
  catch (error) { console.warn('Failed to read cached home data', error); return null; }
};

const parse = (data) => {
  if (!data) return null;
  if (typeof data === 'string') { try { return JSON.parse(data); } catch (err) { return null; } }
  return data;
};

const getItemByTag = (tag, allData) => {
  const section = allData?.[tag];
  if (!section) return [];
  const parseItem = (item) => parse(item) || {};
  return Array.isArray(section) ? section.map(parseItem) : [parseItem(section)];
};

const stripHtml = (html) => {
  if (!html) return '';
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') return String(html);
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
};

const formatContent = (content) => {
  const text = stripHtml(content).trim();
  return text ? `"${text}"` : '""';
};

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source = (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) || cached || {};
  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');
  const badgeObj = getItemByTag('testimoni_badge20', source)[0] || {};
  const titleObj = getItemByTag('testimoni_title20', source)[0] || {};
  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(titleObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(titleObj, 'content', 'subtitle') || baseSection.subtitle,
  };
};

const fetchTestimonials = async () => {
  isLoading.value = true;
  try {
    const response = await axios.get(API_ENDPOINTS.testimonials);
    const data = response?.data?.data || response?.data || [];
    testimonials.value = (Array.isArray(data) ? data : []).map(item => ({
      id: item.id,
      name: item.author_name || item.title || 'Anonim',
      role: item.author_position || item.excerpt || '',
      avatar: item.thumbnail_url || null,
      content: formatContent(item.content || ''),
    }));
    if (!testimonials.value.length) { testimonials.value = fallbackTestimonials; }
  } catch (error) {
    console.warn('Failed to fetch testimonials, using defaults', error);
    testimonials.value = fallbackTestimonials;
  } finally { isLoading.value = false; }
};

watch(() => props.pageData, () => applyContentFromProps(), { deep: true, immediate: true });
onMounted(() => { applyContentFromProps(); fetchTestimonials(); });
</script>

<style scoped>
.testimonials-shell {
  background: #f0f4ff;
  border-top: 3px solid rgba(29,78,216,0.12);
  border-bottom: 3px solid rgba(29,78,216,0.12);
}

.testimonial-card {
  background: #fff;
  border: 1px solid rgba(29, 78, 216, 0.1);
  border-top: 3px solid #1d4ed8;
  transition: box-shadow 0.3s, transform 0.3s;
}

.testimonial-card:hover {
  box-shadow: 0 16px 40px -12px rgba(29,78,216,0.2);
  transform: translateY(-3px);
}

.testimonial-avatar {
  background: linear-gradient(135deg, #1e3a8a, #2563eb);
}
</style>
