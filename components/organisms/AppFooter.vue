<template>
  <footer class="mt-16 border-t border-neutral-200 bg-neutral-950 text-neutral-300">
    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
      <div>
        <h2 class="text-lg font-black tracking-tight text-white">SNEAKS DOWN</h2>
        <p class="mt-3 text-sm text-neutral-400">
          Orijinal sneaker ve streetwear koleksiyonları. Hızlı kargo, kolay iade.
        </p>
      </div>

      <div>
        <h3 class="text-sm font-bold uppercase tracking-wider text-white">Kurumsal</h3>
        <ul class="mt-3 space-y-2 text-sm">
          <li><NuxtLink to="/hakkimizda" class="hover:text-white">Hakkımızda</NuxtLink></li>
          <li><NuxtLink to="/iletisim" class="hover:text-white">İletişim</NuxtLink></li>
          <li><NuxtLink to="/kampanyalar" class="hover:text-white">Kampanyalar</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3 class="text-sm font-bold uppercase tracking-wider text-white">Yardım</h3>
        <ul class="mt-3 space-y-2 text-sm">
          <li><NuxtLink to="/sss" class="hover:text-white">Sıkça Sorulan Sorular</NuxtLink></li>
          <li><NuxtLink to="/iade-kosullari" class="hover:text-white">İade Koşulları</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3 class="text-sm font-bold uppercase tracking-wider text-white">Yasal</h3>
        <ul class="mt-3 space-y-2 text-sm">
          <li><NuxtLink to="/gizlilik-politikasi" class="hover:text-white">Gizlilik Politikası</NuxtLink></li>
          <li><NuxtLink to="/kullanim-kosullari" class="hover:text-white">Kullanım Koşulları</NuxtLink></li>
        </ul>
      </div>
    </div>

    <div class="border-t border-neutral-800 py-4 text-center text-xs text-neutral-500">
      © 2026 SNEAKS DOWN. Tüm hakları saklıdır.
    </div>
  </footer>
</template>