<template>
  <section class="hero-shell relative overflow-hidden">
    <!-- Background image with dark overlay -->
    <div class="hero-bg absolute inset-0" :style="bgStyle"></div>
    <div class="hero-overlay absolute inset-0"></div>

    <!-- Geometric polygon decoration -->
    <svg class="hero-geo absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <polygon points="1000,0 520,0 1000,380" fill="#1e40af" opacity="0.88"/>
      <polygon points="1000,0 680,0 1000,200" fill="#1e3a8a" opacity="0.95"/>
      <polygon points="560,0 820,0 700,240" fill="#2563eb" opacity="0.65"/>
      <polygon points="420,0 640,0 520,180" fill="#3b82f6" opacity="0.45"/>
      <polygon points="680,0 900,0 840,160" fill="#1d4ed8" opacity="0.75"/>
      <polygon points="1000,360 620,600 1000,600" fill="#1e40af" opacity="0.88"/>
      <polygon points="1000,460 760,600 1000,600" fill="#1e3a8a" opacity="0.95"/>
      <polygon points="700,600 920,360 1000,480" fill="#2563eb" opacity="0.6"/>
      <polygon points="500,600 740,340 880,560" fill="#3b82f6" opacity="0.38"/>
      <polygon points="300,400 520,200 580,440" fill="#60a5fa" opacity="0.22"/>
      <polygon points="200,300 400,120 440,340" fill="#2563eb" opacity="0.18"/>
    </svg>

    <!-- Content -->
    <div class="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:px-8 lg:px-10 lg:py-36">
      <div class="max-w-xl">
        <p class="hero-badge text-xs font-bold uppercase tracking-[0.3em]">
          {{ sectionState.badge }}
        </p>

        <h1 class="hero-title mt-5 text-5xl font-extrabold leading-[1.0] text-white sm:text-6xl lg:text-7xl">
          {{ sectionState.title }}
        </h1>

        <div class="hero-divider my-6"></div>

        <p class="text-base leading-relaxed text-blue-100 sm:text-lg max-w-lg">
          {{ sectionState.subtitle }}
        </p>

        <div class="mt-10 flex flex-wrap gap-4">
          <router-link :to="sectionState.primaryButton.link" class="btn-primary">
            {{ sectionState.primaryButton.text }}
            <i class="fas fa-arrow-right text-xs"></i>
          </router-link>
          <router-link :to="sectionState.secondaryButton.link" class="btn-hero-secondary">
            {{ sectionState.secondaryButton.text }}
          </router-link>
        </div>

        <!-- Attributes bar -->
        <div class="hero-stats mt-14 grid grid-cols-3 gap-px border-t border-white/20 pt-8">
          <div
            v-for="(attr, index) in sectionState.attributes"
            :key="index"
            class="pr-6"
          >
            <p class="text-3xl font-extrabold text-white">{{ attr.value }}</p>
            <p class="mt-1 text-xs font-semibold uppercase tracking-wider text-blue-300">{{ attr.label }}</p>
          </div>
        </div>
      </div>

      <!-- Shield badge -->
      <div class="hero-security absolute bottom-8 right-8 hidden items-center gap-3 rounded-sm border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-sm lg:flex">
        <i class="fas fa-shield-alt text-blue-400 text-xl"></i>
        <p class="text-xs font-bold uppercase tracking-wider text-white">{{ securityLabel }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted, computed } from 'vue';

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
  badge: 'Company Profile',
  title: 'Mendorong Pertumbuhan',
  highlight: 'Bisnis Profesional',
  subtitle: 'Kami membantu perusahaan membangun strategi, mengeksekusi proyek, dan mencapai hasil yang terukur.',
  primaryButton: { text: 'Lihat Layanan', link: '/#services' },
  secondaryButton: { text: 'Hubungi Tim Kami', link: '/contact' },
  image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1800&q=80',
  imageTitle: 'Kolaborasi Tim Profesional',
  attributes: [
    { value: '10+', label: 'Tahun Pengalaman' },
    { value: '150+', label: 'Klien Korporat' },
    { value: '98%', label: 'Kepuasan Klien' },
  ],
};

const sectionState = ref({ ...baseSection });
const securityLabel = 'Keamanan Data Terjamin';

const bgStyle = computed(() => ({
  backgroundImage: `url('${sectionState.value.image}')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
}));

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

  const badgeObj = getItemByTag('home_badge20', source)[0] || {};
  const mainObj = getItemByTag('home_main20', source)[0] || {};
  const primaryBtnObj = getItemByTag('home_buttonDaftar20', source)[0] || {};
  const secondaryBtnObj = getItemByTag('home_buttonKonsul20', source)[0] || {};
  const imageTitleObj = getItemByTag('home_image_title20', source)[0] || {};
  const atributObjs = getItemByTag('home_atribut20', source);

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    highlight: getField(mainObj, 'highlight', 'subtitle') || baseSection.highlight,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    primaryButton: {
      text: getField(primaryBtnObj, 'title', 'text') || baseSection.primaryButton.text,
      link: getField(primaryBtnObj, 'link', 'url') || baseSection.primaryButton.link,
    },
    secondaryButton: {
      text: getField(secondaryBtnObj, 'title', 'text') || baseSection.secondaryButton.text,
      link: getField(secondaryBtnObj, 'link', 'url') || baseSection.secondaryButton.link,
    },
    image: getField(imageTitleObj, 'image', 'url') || baseSection.image,
    imageTitle: getField(imageTitleObj, 'title', 'text') || baseSection.imageTitle,
    attributes: atributObjs.length > 0
      ? atributObjs.map(attr => ({
          value: getField(attr, 'title', 'value'),
          label: getField(attr, 'content', 'label'),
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
.hero-shell {
  min-height: 88vh;
  background: #0a1628;
}

.hero-bg {
  background-color: #0a1628;
  filter: grayscale(30%);
}

.hero-overlay {
  background: linear-gradient(
    105deg,
    rgba(10, 22, 40, 0.92) 0%,
    rgba(15, 30, 61, 0.88) 40%,
    rgba(29, 78, 216, 0.3) 100%
  );
}

.hero-geo {
  mix-blend-mode: normal;
}

.hero-badge {
  color: #93c5fd;
  letter-spacing: 0.28em;
}

.hero-title {
  font-family: 'Outfit', 'Manrope', sans-serif;
  letter-spacing: -0.03em;
  text-shadow: 0 2px 32px rgba(10, 22, 60, 0.5);
}

.hero-divider {
  width: 56px;
  height: 4px;
  background: linear-gradient(90deg, #3b82f6, #60a5fa);
}

.btn-hero-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.75rem;
  border: 2px solid rgba(255,255,255,0.5);
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #fff;
  transition: background 0.2s, border-color 0.2s;
}

.btn-hero-secondary:hover {
  background: rgba(255,255,255,0.12);
  border-color: rgba(255,255,255,0.8);
}

.hero-security {
  font-size: 0.7rem;
}
</style>
