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
          <span class="text-white">Kontak</span>
        </nav>
        <h1 class="text-4xl font-extrabold uppercase tracking-wide text-white md:text-5xl">Hubungi Kami</h1>
        <div class="banner-divider mt-4"></div>
        <p class="mt-4 text-blue-200">Kami siap membantu. Isi formulir di bawah atau gunakan informasi kontak kami.</p>
      </div>
    </div>

    <div class="section-container">
      <div class="mx-auto max-w-5xl">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px]">
          <!-- Contact Form -->
          <div class="contact-form-card p-8 md:p-10">
            <div class="form-top-bar mb-6"></div>
            <h2 class="mb-6 text-2xl font-extrabold uppercase tracking-wide text-slate-900">Kirim Pesan</h2>
            <form @submit.prevent="submitForm" class="space-y-5">
              <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label class="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Nama Lengkap *</label>
                  <input v-model="form.name" type="text" required placeholder="John Doe"
                    class="contact-input" />
                </div>
                <div>
                  <label class="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Email *</label>
                  <input v-model="form.email" type="email" required placeholder="john@company.com"
                    class="contact-input" />
                </div>
              </div>
              <div>
                <label class="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Nomor Telepon</label>
                <input v-model="form.phone" type="tel" placeholder="+62 812 3456 7890"
                  class="contact-input" />
              </div>
              <div>
                <label class="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Subjek *</label>
                <input v-model="form.subject" type="text" required placeholder="Konsultasi layanan..."
                  class="contact-input" />
              </div>
              <div>
                <label class="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Pesan *</label>
                <textarea v-model="form.message" required rows="5" placeholder="Ceritakan kebutuhan Anda..."
                  class="contact-input resize-none"></textarea>
              </div>
              <button type="submit" :disabled="isSubmitting" class="btn-primary w-full justify-center">
                <span v-if="isSubmitting"><i class="fas fa-spinner fa-spin mr-2"></i>Mengirim...</span>
                <span v-else><i class="fas fa-paper-plane mr-2"></i>Kirim Pesan</span>
              </button>
              <p v-if="successMsg" class="border-l-4 border-green-500 bg-green-50 p-3 text-sm font-medium text-green-700">
                <i class="fas fa-check-circle mr-2"></i>{{ successMsg }}
              </p>
              <p v-if="errorMsg" class="border-l-4 border-red-500 bg-red-50 p-3 text-sm font-medium text-red-600">
                <i class="fas fa-exclamation-circle mr-2"></i>{{ errorMsg }}
              </p>
            </form>
          </div>

          <!-- Info sidebar -->
          <aside class="space-y-4">
            <div class="info-card relative overflow-hidden p-6">
              <svg class="absolute right-0 top-0 h-20 w-20 pointer-events-none" viewBox="0 0 80 80">
                <polygon points="80,0 20,0 80,60" fill="#fff" opacity="0.06"/>
              </svg>
              <div class="relative">
                <div class="form-top-bar mb-4"></div>
                <h3 class="mb-4 font-extrabold uppercase tracking-wide text-sm text-white">Informasi Kontak</h3>
                <div class="space-y-4">
                  <div v-for="info in contactInfo" :key="info.label" class="flex items-start gap-3">
                    <div class="info-icon flex h-10 w-10 flex-shrink-0 items-center justify-center text-white">
                      <i :class="info.icon" class="text-sm"></i>
                    </div>
                    <div>
                      <p class="text-xs font-bold uppercase tracking-wide text-blue-300">{{ info.label }}</p>
                      <a v-if="info.href" :href="info.href" class="mt-0.5 block text-sm text-white hover:text-blue-300 transition-colors">{{ info.value }}</a>
                      <p v-else class="mt-0.5 text-sm text-blue-100">{{ info.value }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="hours-card p-6">
              <div class="form-top-bar mb-4"></div>
              <h3 class="mb-3 font-extrabold uppercase tracking-wide text-sm text-slate-900">Jam Operasional</h3>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between text-slate-600">
                  <span>Senin – Jumat</span>
                  <span class="font-bold text-blue-800">08.00 – 17.00</span>
                </div>
                <div class="flex justify-between text-slate-600">
                  <span>Sabtu</span>
                  <span class="font-bold text-blue-800">09.00 – 13.00</span>
                </div>
                <div class="flex justify-between text-slate-400">
                  <span>Minggu</span>
                  <span>Tutup</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const form = ref({ name: '', email: '', phone: '', subject: '', message: '' });
const isSubmitting = ref(false);
const successMsg = ref('');
const errorMsg = ref('');

const contactInfo = [
  { icon: 'fas fa-phone', label: 'Telepon', value: '+62 812 3456 7890', href: 'tel:+6281234567890' },
  { icon: 'fas fa-envelope', label: 'Email', value: 'hello@companyprofile.com', href: 'mailto:hello@companyprofile.com' },
  { icon: 'fas fa-map-marker-alt', label: 'Alamat', value: 'Jakarta Selatan, DKI Jakarta, Indonesia', href: null },
];

const submitForm = async () => {
  isSubmitting.value = true;
  successMsg.value = '';
  errorMsg.value = '';
  try {
    await new Promise(resolve => setTimeout(resolve, 1200));
    successMsg.value = 'Pesan Anda berhasil dikirim! Tim kami akan segera menghubungi Anda.';
    form.value = { name: '', email: '', phone: '', subject: '', message: '' };
  } catch {
    errorMsg.value = 'Terjadi kesalahan. Silakan coba lagi atau hubungi kami langsung.';
  } finally {
    isSubmitting.value = false;
  }
};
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

.form-top-bar {
  width: 40px;
  height: 3px;
  background: #1d4ed8;
}

.contact-form-card {
  background: #fff;
  border: 1px solid rgba(29,78,216,0.12);
  border-top: 3px solid #1d4ed8;
}

.contact-input {
  width: 100%;
  border: 1px solid #e2e8f0;
  background: #f8faff;
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  color: #1e293b;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.contact-input:focus {
  border-color: #1d4ed8;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(29,78,216,0.08);
}

.info-card {
  background: linear-gradient(135deg, #0f1e3d, #1e3a8a);
  border-left: 4px solid #3b82f6;
}

.info-icon {
  background: rgba(59,130,246,0.2);
  border: 1px solid rgba(59,130,246,0.3);
}

.hours-card {
  background: #f8faff;
  border: 1px solid rgba(29,78,216,0.12);
  border-top: 3px solid #1d4ed8;
}
</style>
