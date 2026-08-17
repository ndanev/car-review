<template>
  <div class="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
    <p class="eyebrow mb-1.5">O projektu</p>
    <h1 class="mb-6 font-display text-3xl font-bold text-mist sm:text-4xl">Zašto CarVault postoji</h1>

    <div class="space-y-5 text-mist-dim leading-relaxed">
      <p>
        Kupovina automobila, posebno polovnog, danas znači satima skrolovanja kroz forume, Reddit teme i oglasnike da bi se sastavila realna slika o jednom modelu.
        CarVault objedinjuje ta iskustva na jednom mestu — strukturirano, pregledno i brzo.
      </p>
      <p>
        Ne kopiramo tuđe recenzije. Umesto toga, prikazujemo strukturirani pregled i AI sažetak najčešćih tema koje vlasnici pominju,
        uz jasno navedene izvore za svakog ko želi da pročita originalan tekst.
      </p>
      <p>
        Ovo je prva, MVP verzija projekta — bez baze podataka i bez servera, sav sadržaj dolazi iz lokalnih JSON fajlova.
        Arhitektura je namerno napravljena tako da se u budućnosti lako doda backend, AI obrada podataka u realnom vremenu i automatsko ažuriranje sadržaja.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'O projektu',
  description: 'Saznaj zašto CarVault postoji i kako objedinjujemo iskustva vlasnika automobila na jednom mestu.',
})
</script>
