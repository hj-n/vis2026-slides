<script setup>
import { useSlideContext } from '@slidev/client'
const { $page } = useSlideContext()
const assetBase = import.meta.env.BASE_URL
const commitUrl = 'https://github.com/hyungkwonko/umato/commit/4f6ce2c72e948dccadc88fc5ae0d4d6328a42c3f'
</script>

<template>
  <section class="project-origins">
    <h1>This work was initiated in 2020.</h1>
    <p class="subtitle">Not by me. By <strong>Kwon Ko</strong></p>
    <a class="commit-screenshot" :href="commitUrl" target="_blank" rel="noopener noreferrer">
      <img :src="`${assetBase}figs/history/initial-commit-2020.png`" alt="GitHub initial commit 4f6ce2c in hyungkwonko/umato, authored by Hyung-Kwon Ko on June 20, 2020." />
      <svg class="date-highlight" viewBox="0 0 1478 445" aria-hidden="true"><rect x="455" y="102" width="185" height="52" rx="13" fill="none" stroke="#d93636" stroke-width="5" /></svg>
    </a>
    <a class="commit-source" :href="commitUrl" target="_blank" rel="noopener noreferrer">hyungkwonko/umato · Initial commit · June 20, 2020</a>
    <span class="page-number">{{ $page }} / <SlidesTotal /></span>
  </section>
</template>

<style scoped>
.project-origins { position: relative; width: 100%; height: 100%; background: #fff; color: #111; font-family: Arial, sans-serif; }
.project-origins h1 { position: absolute; left: 96px; top: 104px; width: 1728px; margin: 0; font-size: 64px; line-height: 1.3; font-weight: 400; }
.subtitle { position: absolute; left: 96px; top: 220px; margin: 0; font-size: 46px; line-height: 1.4; }
.subtitle strong { font-weight: 700; }
.commit-screenshot { position: absolute; left: 96px; top: 300px; width: 1728px; display: block; }
.commit-screenshot img { width: 100%; height: auto; }
.date-highlight { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.commit-source { position: absolute; left: 96px; top: 900px; font-size: 30px; line-height: 1.4; color: #666; }
.page-number { position: absolute; right: 40px; bottom: 24px; font-size: 24px; line-height: 1; color: #555; }
</style>
