<script setup>
import { useSlideContext } from '@slidev/client'
const { $page } = useSlideContext()
const base = import.meta.env.BASE_URL
const links = [
  { label: "Hyeon's website", url: 'https://hyeonjeon.com/', display: 'hyeonjeon.com', qr: 'hyeon-website-qr.svg' },
  { label: 'ggaction', url: 'https://ggaction.github.io/ggaction/', display: 'ggaction.github.io/ggaction', qr: 'ggaction-qr.svg' },
]
</script>

<template>
  <section class="project-links">
    <div class="links-grid">
      <a v-for="link in links" :key="link.url" :href="link.url" target="_blank" rel="noopener noreferrer" class="project-link">
        <h1>{{ link.label }}</h1>
        <img :src="`${base}source-assets/${link.qr}`" :alt="`QR code for ${link.label}`" width="520" height="520" />
        <p>{{ link.display }}</p>
      </a>
    </div>
    <span class="page-number">{{ $page }} / <SlidesTotal /></span>
  </section>
</template>

<style scoped>
.project-links { position: relative; width: 100%; height: 100%; background: white; color: #111; font-family: Arial, sans-serif; }
.links-grid { position: absolute; inset: 160px 120px 150px; display: grid; grid-template-columns: 1fr 1fr; column-gap: 160px; }
.project-link { display: flex; flex-direction: column; align-items: center; color: inherit; text-decoration: none; }
.project-link h1 { margin: 0 0 48px; font-size: 64px; font-weight: 400; line-height: 1.2; }
.project-link img { width: 520px; height: 520px; object-fit: contain; }
.project-link p { margin-top: 36px; font-size: 34px; line-height: 1.3; }
.page-number { position: absolute; right: 40px; bottom: 24px; font-size: 24px; color: #555; }
</style>
