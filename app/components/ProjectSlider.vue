<script setup lang="ts">
import emblaCarouselVue from 'embla-carousel-vue'
import type { Project } from '~/data/site'

defineProps<{ projects: Project[] }>()

const [viewport, embla] = emblaCarouselVue({ align: 'start', containScroll: 'trimSnaps' })
const canPrev = ref(false)
const canNext = ref(false)
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

watch(embla, (api) => {
  if (!api) return
  const update = () => {
    canPrev.value = api.canScrollPrev()
    canNext.value = api.canScrollNext()
  }
  api.on('select', update).on('reInit', update)
  // Reduced motion: land on the slide at once instead of gliding to it after a drag.
  api.on('pointerUp', () => reduced() && api.scrollTo(api.selectedScrollSnap(), true))
  update()
})
</script>

<template>
  <section id="work" class="more" aria-labelledby="more-title">
    <div class="more-head">
      <h2 id="more-title">Selected work</h2>
      <NuxtLink class="more-link" to="/work">See all work</NuxtLink>
      <div class="more-buttons">
        <button type="button" :disabled="!canPrev" @click="embla?.scrollPrev(reduced())">Previous</button>
        <button type="button" :disabled="!canNext" @click="embla?.scrollNext(reduced())">Next</button>
      </div>
    </div>
    <div ref="viewport" class="slider">
      <ul>
        <li v-for="p in projects" :key="p.slug">
          <NuxtLink :to="`/work/${p.slug}`" draggable="false">
            <span v-if="p.image" class="print"><NuxtImg format="webp" :src="p.image" :alt="p.alt" sizes="sm:82vw md:40vw 2xl:40vw" loading="lazy" draggable="false" /></span>
            <h3>{{ p.title }}</h3>
            <p>{{ p.summary }}</p>
            <p class="meta">{{ [p.role, p.year].filter(Boolean).join(', ') }}</p>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>
