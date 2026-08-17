<template>
  <div class="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
    <p class="eyebrow mb-1.5">Pravno</p>
    <h1 class="mb-6 font-display text-3xl font-bold text-mist sm:text-4xl">Politika privatnosti</h1>

    <div class="space-y-5 text-mist-dim leading-relaxed">
      <p>
        CarVault u ovoj (MVP) verziji ne prikuplja lične podatke korisnika. Sajt ne koristi bazu podataka niti backend servise —
        sav prikazan sadržaj potiče iz statičkih JSON fajlova koji su deo aplikacije.
      </p>
      <p>
        Ne koristimo kolačiće za praćenje ponašanja korisnika u ovoj verziji sajta. Ukoliko se u budućnosti uvedu dodatne funkcionalnosti
        koje zahtevaju obradu ličnih podataka, ova stranica će biti ažurirana u skladu sa tim.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Politika privatnosti',
  description: 'Politika privatnosti CarVault platforme.',
})
</script>
