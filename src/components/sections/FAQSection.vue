<template>
  <section class="section-container">
    <div class="grid grid-cols-1 gap-12 lg:grid-cols-[0.88fr_1.12fr]">
      <!-- Left sticky panel -->
      <div class="lg:sticky lg:top-28 lg:h-fit">
        <span class="section-kicker">{{ sectionState.badge }}</span>
        <h2 class="section-title mt-4 text-left">{{ sectionState.title }}</h2>
        <div class="faq-divider my-5"></div>
        <p class="max-w-md text-slate-600">Temukan jawaban cepat untuk pertanyaan paling umum sebelum memulai kerja sama.</p>

        <!-- CTA card -->
        <div class="faq-cta-card mt-8 p-6">
          <svg class="absolute right-0 top-0 h-16 w-16 pointer-events-none" viewBox="0 0 60 60">
            <polygon points="60,0 15,0 60,45" fill="#fff" opacity="0.08"/>
          </svg>
          <i class="fas fa-headset mb-3 text-3xl text-blue-300"></i>
          <p class="font-bold text-white">Masih ada pertanyaan?</p>
          <p class="mt-1 mb-4 text-sm text-blue-200">Tim kami siap membantu Anda.</p>
          <router-link to="/contact" class="faq-btn text-sm font-bold uppercase tracking-wide">
            Hubungi Kami →
          </router-link>
        </div>
      </div>

      <!-- FAQ list -->
      <div class="space-y-3">
        <div v-for="(faq, index) in sectionState.items" :key="index" class="faq-item overflow-hidden">
          <button @click="toggleFaq(index)" class="faq-trigger flex w-full items-center justify-between gap-4 p-5 text-left">
            <h3 class="pr-4 font-bold text-slate-900 uppercase tracking-wide text-sm">{{ faq.question }}</h3>
            <span class="faq-icon flex h-8 w-8 flex-shrink-0 items-center justify-center" :class="openFaq === index ? 'faq-icon-open' : 'faq-icon-closed'">
              <i :class="['fas text-xs', openFaq === index ? 'fa-minus' : 'fa-plus']"></i>
            </span>
          </button>
          <div v-show="openFaq === index" class="faq-answer px-5 pb-5 pt-2 text-sm leading-relaxed text-slate-600 border-t border-slate-100">
            {{ faq.answer }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

/* global defineProps */
const props = defineProps({ pageData: { type: Object, default: () => ({}) } });

const baseSection = {
  badge: 'FAQ',
  title: 'Pertanyaan yang Sering Diajukan',
  items: [
    { question: 'Layanan apa yang paling cocok untuk perusahaan saya?', answer: 'Tim kami akan melakukan asesmen singkat untuk memahami kebutuhan Anda, lalu merekomendasikan paket layanan yang paling relevan.' },
    { question: 'Apakah bisa menyesuaikan layanan dengan kebutuhan internal?', answer: 'Ya. Setiap engagement bersifat fleksibel dan dapat disesuaikan dengan target, proses, dan kapasitas tim internal Anda.' },
    { question: 'Berapa lama proses implementasi berjalan?', answer: 'Durasi bergantung pada ruang lingkup proyek. Secara umum, fase awal analisis hingga rencana aksi memakan waktu 2-6 minggu.' },
    { question: 'Apakah ada pendampingan setelah proyek selesai?', answer: 'Ada. Kami menyediakan support pasca implementasi untuk monitoring, evaluasi, dan optimasi lanjutan.' },
    { question: 'Bagaimana cara memulai kerja sama?', answer: 'Anda bisa menghubungi kami melalui form kontak. Tim kami akan mengatur sesi konsultasi awal untuk menyusun langkah berikutnya.' },
  ],
};

const sectionState = ref({ ...baseSection });
const openFaq = ref(0);
const toggleFaq = (index) => { openFaq.value = openFaq.value === index ? null : index; };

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

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source = (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) || cached || {};
  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');
  const titleObj = getItemByTag('faq_title20', source)[0] || {};
  const itemObjs = getItemByTag('faq_item20', source);
  sectionState.value = {
    badge: getField(titleObj, 'title', 'badge') || baseSection.badge,
    title: getField(titleObj, 'content', 'heading') || baseSection.title,
    items: itemObjs.length > 0
      ? itemObjs.map(item => ({ question: getField(item, 'title', 'question'), answer: getField(item, 'content', 'answer') }))
      : baseSection.items,
  };
};

watch(() => props.pageData, () => applyContentFromProps(), { deep: true, immediate: true });
onMounted(() => { applyContentFromProps(); });
</script>

<style scoped>
.faq-divider {
  width: 48px;
  height: 3px;
  background: linear-gradient(90deg, #1d4ed8, #60a5fa);
}

.faq-cta-card {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #0f1e3d, #1e3a8a);
  padding: 1.5rem;
  border-left: 4px solid #3b82f6;
}

.faq-btn {
  display: inline-block;
  color: #93c5fd;
  transition: color 0.2s;
}
.faq-btn:hover {
  color: #fff;
}

.faq-item {
  border: 1px solid #e2e8f0;
  background: #fff;
  transition: border-color 0.2s;
}
.faq-item:hover {
  border-color: rgba(29,78,216,0.3);
}

.faq-trigger:hover {
  background: #f0f4ff;
}

.faq-icon {
  flex-shrink: 0;
  transition: background 0.2s, color 0.2s;
}
.faq-icon-open {
  background: linear-gradient(135deg, #1e3a8a, #1d4ed8);
  color: #fff;
}
.faq-icon-closed {
  background: #f1f5f9;
  color: #64748b;
}
</style>
