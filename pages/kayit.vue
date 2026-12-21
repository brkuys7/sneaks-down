<script setup lang="ts">
import { useAuthStore } from '../stores/auth';
import BaseButton from '../components/atoms/BaseButton.vue';

const authStore = useAuthStore();
const router = useRouter();

const name = ref('');
const email = ref('');
const password = ref('');
const errorMsg = ref('');

function handleRegister(): void {
  if (!name.value || !email.value || !password.value) {
    errorMsg.value = 'Tüm alanları doldurun.';
    return;
  }
  errorMsg.value = '';
  authStore.login({
    email: email.value,
    name: name.value,
  });
  router.push('/');
}
</script>

<template>
  <div class="mx-auto max-w-md space-y-6 rounded-xl border border-neutral-200 bg-white p-6">
    <div>
      <h1 class="text-2xl font-black tracking-tight text-neutral-900">Kayıt Ol</h1>
      <p class="mt-1 text-sm text-neutral-500">
        Hızlı sipariş ve favori listesi için hesap oluştur.
      </p>
    </div>

    <form class="space-y-4" @submit.prevent="handleRegister">
      <div>
        <label class="mb-1 block text-xs font-semibold text-neutral-700">Ad Soyad</label>
        <input
          v-model="name"
          type="text"
          placeholder="Ad Soyad"
          class="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
        />
      </div>

      <div>
        <label class="mb-1 block text-xs font-semibold text-neutral-700">E-posta</label>
        <input
          v-model="email"
          type="email"
          placeholder="ornek@mail.com"
          class="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
        />
      </div>

      <div>
        <label class="mb-1 block text-xs font-semibold text-neutral-700">Şifre</label>
        <input
          v-model="password"
          type="password"
          placeholder="••••••••"
          class="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
        />
      </div>

      <p v-if="errorMsg" class="text-xs font-medium text-red-600">{{ errorMsg }}</p>

      <BaseButton type="submit" variant="primary" size="lg" full-width>
        Hesap Oluştur
      </BaseButton>
    </form>

    <p class="text-center text-xs text-neutral-600">
      Zaten hesabın var mı?
      <NuxtLink to="/giris" class="font-semibold text-black underline">
        Giriş Yap
      </NuxtLink>
    </p>
  </div>
</template>