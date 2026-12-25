<template>
  <div class="min-h-screen bg-neutral-50 flex flex-col items-center justify-center p-4">
    <NuxtLink to="/" class="mb-8 text-2xl font-black tracking-tight text-black">
      SNEAKS DOWN
    </NuxtLink>
    <main class="w-full max-w-md bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm">
      <slot />
    </main>
    <NuxtLink to="/" class="mt-6 text-sm text-neutral-500 hover:text-black transition">
      ← Alışverişe dön
    </NuxtLink>
  </div>
</template>