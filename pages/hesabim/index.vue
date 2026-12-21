<template>
  <div class="mx-auto max-w-3xl space-y-6 py-6">
    <h1 class="text-2xl font-black tracking-tight text-neutral-900">Hesabım</h1>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <NuxtLink to="/hesabim/favoriler" class="rounded-xl border border-neutral-200 bg-white p-5 font-bold text-neutral-900 hover:border-black">
        Favorilerim
      </NuxtLink>
      <NuxtLink to="/hesabim/siparisler" class="rounded-xl border border-neutral-200 bg-white p-5 font-bold text-neutral-900 hover:border-black">
        Siparişlerim
      </NuxtLink>
    </div>
  </div>
</template>