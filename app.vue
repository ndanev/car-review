<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
useSeoMeta({
  titleTemplate: (title) => (title ? `${title} · CarVault` : 'CarVault — Sve o vašem automobilu, na jednom mestu'),
})
</script>
