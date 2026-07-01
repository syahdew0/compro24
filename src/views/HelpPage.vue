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
          <span class="text-white">Bantuan</span>
        </nav>
        <h1 class="text-4xl font-extrabold uppercase tracking-wide text-white md:text-5xl">Pusat Bantuan</h1>
        <div class="banner-divider mt-4"></div>
        <p class="mt-4 text-blue-200">Temukan jawaban atas pertanyaan Anda atau hubungi tim support kami</p>
      </div>
    </div>

    <div class="section-container mx-auto max-w-4xl">
      <!-- Search -->
      <div class="relative mx-auto mb-12 max-w-xl">
        <i class="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"></i>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari topik bantuan..."
          class="w-full border border-slate-200 bg-white py-4 pl-12 pr-6 text-sm shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <!-- Category cards -->
      <div class="mb-12 grid grid-cols-2 gap-3 md:grid-cols-4">
        <button
          v-for="cat in helpCategories"
          :key="cat.id"
          @click="activeCategory = cat.id"
          :class="[
            'border p-5 text-center transition-all',
            activeCategory === cat.id
              ? 'border-blue-700 bg-gradient-to-br from-blue-900 to-blue-700 text-white'
              : 'border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-700'
          ]"
        >
          <i :class="cat.icon" class="mb-2 text-2xl"></i>
          <p class="text-xs font-bold uppercase tracking-wide">{{ cat.name }}</p>
        </button>
      </div>

      <!-- FAQ list -->
      <div class="space-y-2">
        <div v-for="(faq, index) in filteredFaqs" :key="index"
          class="help-item overflow-hidden">
          <button @click="openIndex = openIndex === index ? null : index"
            class="flex w-full items-center justify-between gap-4 p-5 text-left hover:bg-blue-50 transition-colors">
            <h3 class="font-bold uppercase tracking-wide text-sm text-slate-900">{{ faq.question }}</h3>
            <div class="help-icon flex h-7 w-7 flex-shrink-0 items-center justify-center" :class="openIndex === index ? 'help-icon-open' : 'help-icon-closed'">
              <i :class="['fas text-xs', openIndex === index ? 'fa-minus' : 'fa-plus']"></i>
            </div>
          </button>
          <div v-show="openIndex === index" class="border-t border-slate-100 px-5 pb-5 pt-4 text-sm leading-relaxed text-slate-600">
            {{ faq.answer }}
          </div>
        </div>
      </div>

      <!-- Still need help CTA -->
      <div class="help-cta relative mt-16 overflow-hidden p-10 text-center">
        <svg class="absolute right-0 top-0 h-24 w-24 pointer-events-none" viewBox="0 0 90 90">
          <polygon points="90,0 20,0 90,70" fill="#fff" opacity="0.07"/>
        </svg>
        <svg class="absolute left-0 bottom-0 h-24 w-24 pointer-events-none" viewBox="0 0 90 90">
          <polygon points="0,90 70,90 0,20" fill="#fff" opacity="0.07"/>
        </svg>
        <div class="relative">
          <i class="fas fa-headset mb-4 text-4xl text-blue-300"></i>
          <h2 class="mb-2 text-2xl font-extrabold uppercase tracking-wide text-white">Masih butuh bantuan?</h2>
          <p class="mb-6 text-blue-200">Tim support kami siap membantu Anda setiap hari kerja.</p>
          <router-link to="/contact" class="contact-btn inline-flex items-center gap-2 px-8 py-3 text-sm font-bold uppercase tracking-wide">
            <i class="fas fa-headset"></i> Hubungi Support
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const searchQuery = ref('');
const activeCategory = ref(null);
const openIndex = ref(null);

const helpCategories = [
  { id: null, icon: 'fas fa-th-large', name: 'Semua' },
  { id: 'layanan', icon: 'fas fa-briefcase', name: 'Layanan' },
  { id: 'pembayaran', icon: 'fas fa-credit-card', name: 'Pembayaran' },
  { id: 'teknis', icon: 'fas fa-tools', name: 'Teknis' },
];

const faqs = [
  { category: 'layanan', question: 'Layanan apa saja yang tersedia?', answer: 'Kami menyediakan konsultasi strategi, pendampingan eksekusi, manajemen proyek, analisis kinerja, pelatihan tim, dan dukungan berkelanjutan.' },
  { category: 'layanan', question: 'Bagaimana cara memulai kerja sama?', answer: 'Hubungi kami melalui form kontak atau telepon. Tim kami akan mengatur sesi konsultasi awal secara gratis untuk memahami kebutuhan Anda.' },
  { category: 'layanan', question: 'Apakah layanan bisa dikustomisasi?', answer: 'Ya, setiap engagement dirancang sesuai kebutuhan spesifik klien. Kami tidak menggunakan pendekatan satu ukuran untuk semua.' },
  { category: 'pembayaran', question: 'Metode pembayaran apa yang diterima?', answer: 'Kami menerima transfer bank, kartu kredit, dan pembayaran melalui platform digital yang disepakati.' },
  { category: 'pembayaran', question: 'Apakah ada biaya konsultasi awal?', answer: 'Konsultasi awal (discovery session) kami berikan secara gratis untuk memahami kebutuhan Anda sebelum memulai kerja sama.' },
  { category: 'teknis', question: 'Bagaimana cara mengakses laporan dan dokumen proyek?', answer: 'Setiap klien mendapatkan akses ke portal klien kami di mana semua dokumen, laporan, dan progress proyek dapat dipantau.' },
  { category: 'teknis', question: 'Apakah data perusahaan saya aman?', answer: 'Keamanan data adalah prioritas kami. Semua informasi klien disimpan dengan enkripsi dan tidak dibagikan kepada pihak ketiga tanpa izin.' },
];

const filteredFaqs = computed(() => {
  let result = faqs;
  if (activeCategory.value) {
    result = result.filter(f => f.category === activeCategory.value);
  }
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase();
    result = result.filter(f => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q));
  }
  return result;
});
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

.help-item {
  border: 1px solid #e2e8f0;
  background: #fff;
  border-left: 3px solid #1d4ed8;
  transition: border-color 0.2s;
}
.help-item:hover {
  border-color: #1d4ed8;
}

.help-icon {
  transition: background 0.2s, color 0.2s;
}
.help-icon-open {
  background: linear-gradient(135deg, #1e3a8a, #1d4ed8);
  color: #fff;
}
.help-icon-closed {
  background: #f1f5f9;
  color: #64748b;
}

.help-cta {
  background: linear-gradient(135deg, #0a1628, #0f1e3d, #1e3a8a);
  border-top: 3px solid #1d4ed8;
}

.contact-btn {
  background: linear-gradient(135deg, #1d4ed8, #3b82f6);
  color: #fff;
  transition: opacity 0.2s;
}
.contact-btn:hover {
  opacity: 0.9;
}
</style>
