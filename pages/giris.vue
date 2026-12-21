<script setup lang="ts">
import { useAuthStore } from '../stores/auth';
import BaseButton from '../components/atoms/BaseButton.vue';

const authStore = useAuthStore();
const router = useRouter();

const email = ref('');
const password = ref('');
const errorMsg = ref('');

function handleLogin(): void {
  if (!email.value || !password.value) {
    errorMsg.value = 'E-posta ve şifre alanlarını doldurun.';
    return;
  }
  errorMsg.value = '';
  authStore.login({
    email: email.value,
    name: email.value.split('@')[0] || 'Kullanıcı',
  });
  router.push('/');
}
</script>

<template>
  <div class="mx-auto max-w-md space-y-6 rounded-xl border border-neutral-200 bg-white p-6">
    <div>
      <h1 class="text-2xl font-black tracking-tight text-neutral-900">Giriş Yap</h1>
      <p class="mt-1 text-sm text-neutral-500">
        SNEAKS DOWN hesabına giriş yaparak devam et.
      </p>
    </div>

    <form class="space-y-4" @submit.prevent="handleLogin">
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
        Giriş Yap
      </BaseButton>
    </form>

    <p class="text-center text-xs text-neutral-600">
      Hesabın yok mu?
      <NuxtLink to="/kayit" class="font-semibold text-black underline">
        Kayıt Ol
      </NuxtLink>
    </p>
  </div>
</template>