<template>
  <section class="contact-shell relative overflow-hidden">
    <!-- Geometric background -->
    <svg class="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice">
      <polygon points="0,0 280,0 0,220" fill="rgba(255,255,255,0.04)"/>
      <polygon points="0,0 120,0 0,90" fill="rgba(255,255,255,0.06)"/>
      <polygon points="1200,500 920,500 1200,300" fill="rgba(255,255,255,0.04)"/>
      <polygon points="1200,500 1060,500 1200,400" fill="rgba(255,255,255,0.06)"/>
      <polygon points="600,0 800,0 700,180" fill="rgba(96,165,250,0.08)"/>
    </svg>

    <div class="relative section-container">
      <div class="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <!-- Main CTA card -->
        <div class="contact-main-card relative overflow-hidden p-8 md:p-10">
          <svg class="absolute right-0 top-0 h-32 w-32 pointer-events-none" viewBox="0 0 120 120">
            <polygon points="120,0 30,0 120,90" fill="#fff" opacity="0.06"/>
            <polygon points="120,0 60,0 120,40" fill="#fff" opacity="0.08"/>
          </svg>
          <div class="relative">
            <span class="section-kicker-light">{{ sectionState.badge }}</span>
            <h2 class="mt-5 text-4xl font-extrabold leading-tight text-white md:text-5xl" style="font-family:'Outfit',sans-serif">
              {{ sectionState.title }}
            </h2>
            <div class="contact-divider my-5"></div>
            <p class="max-w-xl text-base leading-relaxed text-blue-100">{{ sectionState.subtitle }}</p>
            <router-link to="/contact" class="contact-btn mt-8 inline-flex items-center gap-2 px-7 py-3 text-sm font-bold uppercase tracking-wide">
              Hubungi Sekarang <i class="fas fa-arrow-right text-xs"></i>
            </router-link>
          </div>
        </div>

        <!-- Info cards -->
        <div class="grid content-start gap-4">
          <div v-for="(info, index) in sectionState.contactInfo" :key="index" class="contact-info-card p-5 md:p-6">
            <div class="flex items-start gap-4">
              <div class="contact-icon flex h-12 w-12 flex-shrink-0 items-center justify-center text-white">
                <i :class="info.icon || 'fas fa-info'" class="text-lg"></i>
              </div>
              <div class="min-w-0">
                <h3 class="font-bold uppercase tracking-wide text-sm text-white">{{ info.title }}</h3>
                <a v-if="info.link || info.Link" :href="info.link || info.Link" class="mt-1 block break-all text-blue-300 text-sm transition-colors hover:text-white">{{ info.link || info.Link }}</a>
                <p v-else class="mt-1 text-blue-200 text-sm">{{ info.content }}</p>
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
const props = defineProps({ pageData: { type: Object, default: () => ({}) } });

const baseSection = {
  badge: 'Hubungi Kami',
  title: 'Mari Diskusikan Kebutuhan Bisnis Anda',
  subtitle: 'Hubungi kami untuk konsultasi awal dan temukan solusi paling tepat untuk perusahaan Anda',
  contactInfo: [
    { icon: 'fas fa-phone', title: 'Telepon', link: 'tel:+6281234567890' },
    { icon: 'fas fa-envelope', title: 'Email', link: 'mailto:hello@companyprofile.com' },
    { icon: 'fas fa-map-marker-alt', title: 'Alamat', content: 'Jakarta, Indonesia' },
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
  const badgeObj = getItemByTag('contact_home_badge20', source)[0] || {};
  const mainObj = getItemByTag('contact_home_main20', source)[0] || {};
  const infoObjs = getItemByTag('contact_home_info20', source);
  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    contactInfo: infoObjs.length > 0
      ? infoObjs.map(info => ({ icon: getField(info, 'icon', 'iconClass'), title: getField(info, 'title', 'name'), link: getField(info, 'link', 'Link'), content: getField(info, 'content', 'description') }))
      : baseSection.contactInfo,
  };
};

watch(() => props.pageData, () => applyContentFromProps(), { deep: true, immediate: true });
onMounted(() => { applyContentFromProps(); });
</script>

<style scoped>
.contact-shell {
  background: linear-gradient(150deg, #0a1628 0%, #0f1e3d 60%, #0d1a38 100%);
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

.contact-main-card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(59, 130, 246, 0.25);
  border-left: 4px solid #3b82f6;
}

.contact-divider {
  width: 48px;
  height: 3px;
  background: linear-gradient(90deg, #3b82f6, #60a5fa);
}

.contact-btn {
  background: linear-gradient(135deg, #1d4ed8, #3b82f6);
  color: #fff;
  transition: opacity 0.2s, transform 0.2s;
}
.contact-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.contact-info-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(59, 130, 246, 0.18);
  border-left: 3px solid #1d4ed8;
  transition: background 0.2s, border-color 0.2s;
}
.contact-info-card:hover {
  background: rgba(29, 78, 216, 0.12);
  border-left-color: #3b82f6;
}

.contact-icon {
  background: linear-gradient(135deg, #1e3a8a, #2563eb);
  clip-path: polygon(0 0, 100% 0, 100% 75%, 75% 100%, 0 100%);
}
</style>
