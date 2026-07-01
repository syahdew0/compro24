<template>
  <section id="services" class="services-shell relative overflow-hidden">
    <!-- Dark background with geometric shapes -->
    <svg class="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
      <polygon points="0,0 300,0 0,280" fill="rgba(255,255,255,0.04)"/>
      <polygon points="0,0 150,0 0,120" fill="rgba(255,255,255,0.05)"/>
      <polygon points="1200,600 900,600 1200,360" fill="rgba(255,255,255,0.04)"/>
      <polygon points="1200,600 1050,600 1200,480" fill="rgba(255,255,255,0.05)"/>
      <polygon points="600,0 800,0 700,200" fill="rgba(59,130,246,0.08)"/>
    </svg>

    <div class="relative section-container">
      <div class="section-head">
        <span class="section-kicker-light">{{ sectionState.badge }}</span>
        <h2 class="mt-4 text-4xl font-extrabold leading-tight text-white md:text-5xl" style="font-family:'Outfit',sans-serif;letter-spacing:-0.02em">{{ sectionState.title }}</h2>
        <p class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-blue-200 md:text-lg">{{ sectionState.subtitle }}</p>
      </div>

      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(service, index) in sectionState.items"
          :key="index"
          class="service-card group relative overflow-hidden p-8"
        >
          <!-- Card geometric accent -->
          <svg class="absolute right-0 top-0 h-20 w-20 pointer-events-none opacity-40" viewBox="0 0 80 80">
            <polygon points="80,0 20,0 80,60" fill="#3b82f6"/>
          </svg>

          <div class="relative">
            <div class="service-icon mb-6 flex h-14 w-14 items-center justify-center text-white">
              <i :class="service.icon || 'fas fa-home'" class="text-2xl"></i>
            </div>
            <div class="service-num absolute right-0 top-0 text-6xl font-extrabold text-white/5 leading-none select-none">
              {{ String(index + 1).padStart(2,'0') }}
            </div>
            <h3 class="mb-3 text-lg font-bold uppercase tracking-wide text-white">{{ service.title }}</h3>
            <div class="service-divider mb-3"></div>
            <p class="text-sm leading-relaxed text-blue-200">{{ service.content }}</p>
          </div>
        </article>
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
  badge: 'Layanan Kami',
  title: 'Solusi Bisnis Terintegrasi',
  subtitle: 'Layanan kami dirancang untuk membantu perusahaan bertumbuh lebih cepat dan berkelanjutan',
  items: [
    { icon: 'fas fa-lightbulb', title: 'Konsultasi Strategi', content: 'Menyusun arah bisnis berbasis data, tren pasar, dan prioritas organisasi' },
    { icon: 'fas fa-handshake', title: 'Pendampingan Eksekusi', content: 'Membantu implementasi inisiatif agar berjalan efektif, terukur, dan tepat waktu' },
    { icon: 'fas fa-diagram-project', title: 'Manajemen Proyek', content: 'Perencanaan, koordinasi, dan monitoring proyek lintas tim secara terstruktur' },
    { icon: 'fas fa-chart-line', title: 'Analisis Kinerja', content: 'Mengukur performa bisnis dengan dashboard KPI dan insight yang actionable' },
    { icon: 'fas fa-users-gear', title: 'Pelatihan Tim', content: 'Program pelatihan praktis untuk meningkatkan kapabilitas tim internal' },
    { icon: 'fas fa-headset', title: 'Dukungan Berkelanjutan', content: 'Tim kami siap mendampingi evaluasi dan optimasi setelah implementasi' },
  ],
};

const sectionState = ref({ ...baseSection });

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
  const badgeObj = getItemByTag('service_badge20', source)[0] || {};
  const mainObj = getItemByTag('service_main20', source)[0] || {};
  const itemObjs = getItemByTag('service_item20', source);
  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    items: itemObjs.length > 0
      ? itemObjs.map(item => ({ icon: getField(item, 'icon', 'iconClass'), title: getField(item, 'title', 'name'), content: getField(item, 'content', 'description') }))
      : baseSection.items,
  };
};

watch(() => props.pageData, () => applyContentFromProps(), { deep: true, immediate: true });
onMounted(() => { applyContentFromProps(); });
</script>

<style scoped>
.services-shell {
  background: linear-gradient(160deg, #0a1628 0%, #0f1e3d 50%, #0d1a38 100%);
}

.section-kicker-light {
  display: inline-block;
  border-left: 4px solid #60a5fa;
  background: rgba(59, 130, 246, 0.15);
  padding: 0.25rem 1rem 0.25rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: #93c5fd;
}

.service-card {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(59, 130, 246, 0.2);
  transition: background 0.3s, border-color 0.3s, transform 0.3s;
}

.service-card:hover {
  background: rgba(29, 78, 216, 0.15);
  border-color: rgba(59, 130, 246, 0.5);
  transform: translateY(-3px);
}

.service-icon {
  background: linear-gradient(135deg, #1e3a8a, #2563eb);
  clip-path: polygon(0 0, 100% 0, 100% 75%, 75% 100%, 0 100%);
}

.service-divider {
  width: 32px;
  height: 2px;
  background: #3b82f6;
}
</style>
