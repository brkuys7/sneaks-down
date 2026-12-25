<template>
  <div class="min-h-screen bg-neutral-50 flex flex-col">
    <header class="bg-white border-b border-neutral-200">
      <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <NuxtLink to="/" class="text-xl font-black tracking-tight text-black">
          SNEAKS DOWN
        </NuxtLink>
        <NuxtLink to="/" class="text-sm text-neutral-600 hover:text-black transition">
          Mağazaya Dön
        </NuxtLink>
      </div>
    </header>
    <div class="flex-1 max-w-6xl w-full mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
      <aside class="bg-white border border-neutral-200 rounded-xl p-4 h-fit">
        <h2 class="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-3">
          Hesabım
        </h2>
        <nav class="flex flex-col gap-1 text-sm">
          <NuxtLink
            to="/hesabim"
            class="px-3 py-2 rounded-lg hover:bg-neutral-100 transition"
            active-class="bg-black text-white hover:bg-black"
            exact
          >
            Profilim
          </NuxtLink>
          <NuxtLink
            to="/hesabim/siparisler"
            class="px-3 py-2 rounded-lg hover:bg-neutral-100 transition"
            active-class="bg-black text-white hover:bg-black"
          >
            Siparişlerim
          </NuxtLink>
          <NuxtLink
            to="/hesabim/favoriler"
            class="px-3 py-2 rounded-lg hover:bg-neutral-100 transition"
            active-class="bg-black text-white hover:bg-black"
          >
            Favorilerim
          </NuxtLink>
        </nav>
      </aside>
      <main class="md:col-span-3">
        <slot />
      </main>
    </div>
  </div>
</template>