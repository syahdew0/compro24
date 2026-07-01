<template>
  <section class="section-container">
    <div class="about-shell relative overflow-hidden p-8 md:p-12 lg:p-14">
      <!-- Geometric accent top-right -->
      <svg class="about-geo absolute right-0 top-0 h-48 w-48 pointer-events-none opacity-60" viewBox="0 0 200 200">
        <polygon points="200,0 60,0 200,140" fill="#1d4ed8" opacity="0.15"/>
        <polygon points="200,0 120,0 200,60" fill="#3b82f6" opacity="0.2"/>
      </svg>

      <div class="relative">
        <div class="mb-10 flex items-center gap-4">
          <span class="section-kicker">{{ sectionState.badge }}</span>
          <div class="about-divider flex-1"></div>
        </div>

        <div class="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">

          <!-- Kolom Kiri -->
          <div>
            <h2 class="about-title text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              {{ sectionState.title }}
            </h2>
            <p class="mt-5 mb-8 text-base leading-relaxed text-slate-600 md:text-lg max-w-lg">
              {{ sectionState.content }}
            </p>

            <div class="about-image-wrap relative overflow-hidden">
              <img
                :src="sectionState.image"
                :alt="sectionState.title"
                class="h-[340px] w-full object-cover md:h-[420px]"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent"></div>
              <!-- Geometric overlay on image -->
              <svg class="absolute right-0 bottom-0 h-32 w-32 pointer-events-none" viewBox="0 0 120 120">
                <polygon points="120,0 30,120 120,120" fill="#1d4ed8" opacity="0.7"/>
                <polygon points="120,40 70,120 120,120" fill="#3b82f6" opacity="0.8"/>
              </svg>
              <div class="absolute bottom-4 left-4 right-4 border-l-4 border-blue-500 bg-white/90 px-4 py-3">
                <p class="text-[10px] uppercase tracking-widest text-blue-700 font-bold">Core Value</p>
                <p class="mt-0.5 text-sm font-semibold text-slate-800">Integrity · Innovation · Impact</p>
              </div>
            </div>

            <!-- Stats row -->
            <div class="mt-4 grid grid-cols-3 gap-px bg-slate-200">
              <div
                v-for="(attr, index) in sectionState.attributes.slice(0,3)"
                :key="'stat-' + index"
                class="about-stat-chip bg-white text-center py-4 px-2"
              >
                <p class="about-stat-val text-2xl font-extrabold text-blue-800">{{ attr.value }}</p>
                <p class="mt-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{{ attr.label }}</p>
              </div>
            </div>
          </div>

          <!-- Kolom Kanan: Feature Cards -->
          <div class="flex flex-col gap-3 pt-2 lg:pt-14">
            <div
              v-for="(attr, index) in sectionState.attributes"
              :key="index"
              class="about-feature-card p-5"
            >
              <div class="flex items-start gap-4">
                <div class="about-feature-icon flex h-10 w-10 flex-shrink-0 items-center justify-center text-white font-bold text-lg">
                  {{ index + 1 }}
                </div>
                <div>
                  <h4 class="font-bold text-slate-900 uppercase tracking-wide text-sm">{{ attr.title }}</h4>
                  <p class="mt-1 text-sm text-slate-500">{{ attr.content }}</p>
                </div>
              </div>
            </div>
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
const props = defineProps({
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

const baseSection = {
  badge: 'Profil Perusahaan',
  title: 'Mitra Strategis untuk Pertumbuhan Bisnis',
  content: 'Kami adalah perusahaan profesional yang berfokus pada solusi bisnis end-to-end. Dengan pendekatan berbasis data dan eksekusi yang disiplin, kami membantu organisasi meningkatkan efisiensi, mempercepat inovasi, dan mencapai target pertumbuhan.',
  image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1800&q=80',
  attributes: [
    { title: 'Integritas', content: 'Komitmen pada standar kerja yang etis', value: '10+', label: 'Tahun' },
    { title: 'Inovasi', content: 'Strategi adaptif untuk tantangan modern', value: '150+', label: 'Klien' },
    { title: 'Kolaboratif', content: 'Bekerja sebagai perpanjangan tim Anda', value: '98%', label: 'Puas' },
    { title: 'Berorientasi Hasil', content: 'Fokus pada dampak bisnis yang nyata', value: '50+', label: 'Proyek' },
  ],
};

const sectionState = ref({ ...baseSection });

const getCachedHomeData = () => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(HOME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn('Failed to read cached home data', error);
    return null;
  }
};

const parse = (data) => {
  if (!data) return null;
  if (typeof data === 'string') {
    try { return JSON.parse(data); } catch (err) { return null; }
  }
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
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) ||
    cached ||
    {};

  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  const badgeObj = getItemByTag('about_badge20', source)[0] || {};
  const mainObj = getItemByTag('about_main20', source)[0] || {};
  const atributObjs = getItemByTag('about_atribut20', source);

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    content: getField(mainObj, 'content', 'subtitle') || baseSection.content,
    image: getField(mainObj, 'image', 'url') || baseSection.image,
    attributes: atributObjs.length > 0
      ? atributObjs.map(attr => ({
          title: getField(attr, 'title', 'name'),
          content: getField(attr, 'content', 'description'),
          value: getField(attr, 'value', 'title'),
          label: getField(attr, 'label', 'content'),
        }))
      : baseSection.attributes,
  };
};

watch(
  () => props.pageData,
  () => applyContentFromProps(),
  { deep: true, immediate: true }
);

onMounted(() => {
  applyContentFromProps();
});
</script>

<style scoped>
.about-shell {
  background: #f8faff;
  border: 1px solid rgba(29, 78, 216, 0.12);
  box-shadow: 0 20px 60px -40px rgba(29, 78, 216, 0.15);
}

.about-divider {
  height: 2px;
  background: linear-gradient(90deg, #1d4ed8, rgba(29,78,216,0.1));
}

.about-title {
  font-family: 'Outfit', 'Manrope', sans-serif;
  letter-spacing: -0.02em;
}

.about-image-wrap {
  border-left: 4px solid #1d4ed8;
}

.about-feature-card {
  background: #fff;
  border: 1px solid rgba(29, 78, 216, 0.12);
  border-left: 4px solid #1d4ed8;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.about-feature-card:hover {
  border-left-color: #3b82f6;
  box-shadow: 0 4px 20px -8px rgba(29, 78, 216, 0.2);
}

.about-feature-icon {
  background: linear-gradient(135deg, #1e3a8a, #1d4ed8);
  font-family: 'Outfit', sans-serif;
}
</style>
