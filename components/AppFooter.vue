<template>
  <footer class="mt-24 border-t border-ink-border bg-ink-soft">
    <div class="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
      <div class="col-span-2 md:col-span-1">
        <span class="font-display text-lg font-bold text-mist">CarVault</span>
        <p class="mt-3 text-sm leading-relaxed text-mist-dim">
          Objedinjena, strukturirana iskustva vlasnika automobila — na jednom mestu, bez nagomilanih foruma.
        </p>
      </div>

      <div>
        <h3 class="eyebrow mb-4">Istraži</h3>
        <ul class="space-y-2 text-sm text-mist-dim">
          <li><NuxtLink to="/cars" class="hover:text-bronze">Svi automobili</NuxtLink></li>
          <li><NuxtLink to="/brands" class="hover:text-bronze">Marke</NuxtLink></li>
          <li><NuxtLink to="/compare" class="hover:text-bronze">Uporedi vozila</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3 class="eyebrow mb-4">Projekat</h3>
        <ul class="space-y-2 text-sm text-mist-dim">
          <li><NuxtLink to="/about" class="hover:text-bronze">O projektu</NuxtLink></li>
          <li><NuxtLink to="/privacy" class="hover:text-bronze">Politika privatnosti</NuxtLink></li>
          <li><a href="https://github.com" target="_blank" rel="noopener" class="hover:text-bronze">GitHub</a></li>
        </ul>
      </div>

      <div>
        <h3 class="eyebrow mb-4">Kontakt</h3>
        <ul class="space-y-2 text-sm text-mist-dim">
          <li><a href="mailto:kontakt@carvault.example" class="hover:text-bronze">kontakt@carvault.example</a></li>
        </ul>
      </div>
    </div>

    <div class="border-t border-ink-border px-4 py-6 text-center text-xs text-mist-faint sm:px-6 lg:px-8">
      © {{ new Date().getFullYear() }} CarVault. Sadržaj je AI-generisan sažetak javno dostupnih iskustava vlasnika; originalni izvori su navedeni na stranici svakog vozila.
    </div>
  </footer>
</template>
