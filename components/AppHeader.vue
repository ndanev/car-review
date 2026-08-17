<template>
  <header class="sticky top-0 z-40 glass">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <NuxtLink to="/" class="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-mist">
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <circle cx="13" cy="13" r="11" stroke="#C08552" stroke-width="1.5" />
          <path d="M13 5v3.2M13 17.8V21M5 13h3.2M17.8 13H21" stroke="#C08552" stroke-width="1.5" stroke-linecap="round" />
          <circle cx="13" cy="13" r="3.4" fill="#C08552" />
        </svg>
        CarVault
      </NuxtLink>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Glavna navigacija">
        <NuxtLink to="/cars" class="text-sm text-mist-dim transition-colors hover:text-mist">Automobili</NuxtLink>
        <NuxtLink to="/brands" class="text-sm text-mist-dim transition-colors hover:text-mist">Marke</NuxtLink>
        <NuxtLink to="/compare" class="text-sm text-mist-dim transition-colors hover:text-mist">Uporedi</NuxtLink>
        <NuxtLink to="/about" class="text-sm text-mist-dim transition-colors hover:text-mist">O projektu</NuxtLink>
      </nav>

      <div class="flex items-center gap-3">
        <button
          class="hidden items-center gap-2 rounded-full border border-ink-border px-4 py-2 text-sm text-mist-dim transition-colors hover:border-bronze/50 hover:text-bronze sm:flex"
          aria-label="Pretraži automobile"
          @click="searchOpen = true"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
          Pretraga
        </button>
        <ThemeToggle />
        <button
          class="rounded-full border border-ink-border p-2 text-mist-dim md:hidden"
          aria-label="Otvori meni"
          @click="mobileOpen = !mobileOpen"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" class="border-t border-ink-border px-4 py-4 md:hidden">
      <nav class="flex flex-col gap-4" aria-label="Mobilna navigacija">
        <NuxtLink to="/cars" class="text-mist-dim" @click="mobileOpen = false">Automobili</NuxtLink>
        <NuxtLink to="/brands" class="text-mist-dim" @click="mobileOpen = false">Marke</NuxtLink>
        <NuxtLink to="/compare" class="text-mist-dim" @click="mobileOpen = false">Uporedi</NuxtLink>
        <NuxtLink to="/about" class="text-mist-dim" @click="mobileOpen = false">O projektu</NuxtLink>
        <button class="text-left text-bronze" @click="searchOpen = true; mobileOpen = false">Pretraga</button>
      </nav>
    </div>

    <SearchOverlay v-if="searchOpen" @close="searchOpen = false" />
  </header>
</template>

<script setup lang="ts">
const mobileOpen = ref(false)
const searchOpen = ref(false)
</script>
