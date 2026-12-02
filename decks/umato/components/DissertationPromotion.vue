<script setup>
import { useSlideContext } from '@slidev/client'
const { $page } = useSlideContext()
const base = import.meta.env.BASE_URL
const thesis = 'https://arxiv.org/abs/2512.18230'
const areas = [
  { title: 'Algorithms', purpose: 'Choose DR for the data', works: [
    { title: 'Dataset-Adaptive\nDimensionality Reduction', detail: 'IEEE VIS 2025 / TVCG', url: 'https://www.hyeonjeon.com/assets/pdf/jeon25tvcg.pdf' },
  ] },
  { title: 'Metrics', purpose: 'Evaluate what is preserved', works: [
    { title: 'Classes are not Clusters', detail: 'IEEE VIS 2023 / TVCG', url: 'https://arxiv.org/abs/2308.00278' },
    { title: 'Steadiness & Cohesiveness', detail: 'IEEE VIS 2021 / TVCG', url: 'https://arxiv.org/abs/2107.07859' },
    { title: 'CLAMS', detail: 'IEEE VIS 2023 / TVCG', url: 'https://arxiv.org/abs/2308.00284' },
    { title: 'ZADU', detail: 'IEEE VIS 2023 Short Paper', url: 'https://github.com/hj-n/zadu' },
  ] },
  { title: 'Interaction techniques', purpose: 'Support reliable analysis', works: [
    { title: 'Distortion-aware\nBrushing', detail: 'IEEE VIS 2026 / TVCG', url: 'https://www.hyeonjeon.com/assets/pdf/jeon25tvcg3.pdf' },
  ] },
  { title: 'Community outreach', purpose: 'Change research and practice', works: [
    { title: 'Stop Misusing t-SNE and UMAP', detail: 'IEEE VIS 2026 / TVCG', url: 'https://www.hyeonjeon.com/assets/pdf/jeon26vis.pdf' },
    { title: 'Unveiling High-dimensional\nBackstage', detail: 'ACM CHI 2025', url: 'https://www.hyeonjeon.com/assets/pdf/jeon25chi.pdf' },
    { title: 'DR Tutorial', detail: 'EuroVis 2025 Tutorial', url: 'https://hyeonword.com/dr-tutorial/' },
  ] },
]
</script>

<template>
  <section class="dissertation-promotion">
    <h1><a :href="thesis" target="_blank" rel="noopener noreferrer">Dimensionality Reduction<br />Considered Harmful <span>(Some of the Time)</span></a></h1>
    <a class="award" href="https://www.virtual-data.ieeevis.org/year/2026/info/awards/vgtc-awards/" target="_blank" rel="noopener noreferrer">
      <p>2026 IEEE VGTC VIS Dissertation Award — <strong>Honorable Mention</strong></p>
    </a>
    <a class="thesis-qr" :href="thesis" target="_blank" rel="noopener noreferrer">
      <img :src="`${base}figs/dissertation/dissertation-qr.svg`" alt="QR code to Hyeon Jeon's dissertation on arXiv" width="240" height="240" />
      <span>Read my dissertation</span>
    </a>
    <div class="areas">
      <article v-for="area in areas" :key="area.title" class="area">
        <h2>{{ area.title }}</h2>
        <p class="purpose">{{ area.purpose }}</p>
        <div class="works">
          <a v-for="work in area.works" :key="work.title" :href="work.url" target="_blank" rel="noopener noreferrer" class="work">
            <h3>{{ work.title }}</h3>
            <p>{{ work.detail }}</p>
          </a>
        </div>
      </article>
    </div>
    <span class="page-number">{{ $page }} / <SlidesTotal /></span>
  </section>
</template>

<style scoped>
.dissertation-promotion { position: relative; width: 100%; height: 100%; color: #111; background: #fff; font-family: Arial, sans-serif; }
h1 { position: absolute; left: 96px; top: 64px; width: 1400px; font-size: 68px !important; font-weight: 700 !important; line-height: 1.22; }
h1 span { font-size: 52px; font-weight: 400; }
a { color: inherit; text-decoration: none; }
.award { position: absolute; left: 96px; top: 264px; line-height: 1.3; }
.award p { font-size: 32px; white-space: nowrap; }
.award strong { color: #bd2835; font-size: inherit; }
.thesis-qr { position: absolute; right: 96px; top: 44px; width: 260px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.thesis-qr img { width: 240px; height: 240px; }
.thesis-qr span { font-size: 26px; white-space: nowrap; }
.areas { position: absolute; left: 96px; right: 96px; top: 350px; display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 48px; }
.area h2 { color: #2771c9; font-size: 34px; line-height: 1.25; font-weight: 700; white-space: nowrap; }
.purpose { margin-top: 12px; font-size: 25px; line-height: 1.3; }
.works { margin-top: 28px; display: grid; grid-auto-rows: 104px; gap: 16px; }
.work h3 { font-size: 29px; font-weight: 700; line-height: 34px; white-space: pre-line; }
.work p { margin-top: 6px; font-size: 22px; line-height: 28px; }
.page-number { position: absolute; right: 40px; bottom: 24px; font-size: 24px; line-height: 1; color: #555; }
</style>
