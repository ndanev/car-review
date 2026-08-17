// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxtjs/color-mode',
    '@vueuse/nuxt',
  ],

  colorMode: {
    classSuffix: '',
    preference: 'dark',
    fallback: 'dark',
  },

  // MVP: no backend, no DB, no external API calls.
  // All content is read from static JSON files under /data at build time.
  ssr: true,

  app: {
    head: {
      htmlAttrs: { lang: 'sr' },
    },
  },

  // SEO meta (title/description/OG/Twitter/JSON-LD) is set per-page via
  // useSeoMeta()/useHead() in each pages/*.vue — no extra SEO module needed.
  // The canonical domain (https://carvault.example.com) is hardcoded in those
  // per-page calls; replace it there (or centralize into runtimeConfig) once
  // you have a real domain.

  image: {
    quality: 82,
    format: ['webp', 'avif'],
  },

  typescript: {
    strict: true,
  },

  css: ['~/assets/css/main.css'],

  experimental: {
    payloadExtraction: true,
  },

  nitro: {
    prerender: {
      crawlLinks: true,
    },
  },
})
