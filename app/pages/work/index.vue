<script setup lang="ts">
import { projects, site } from '~/data/site'

useSeoMeta({ title: `Work, ${site.name}`, description: site.workIntro, ogTitle: `Work, ${site.name}`, ogDescription: site.workIntro })

definePageMeta({ layout: 'sideways' })

// useState, so coming back from a story finds the same project still pulled out.
const open = useState('open-project', () => projects[0]?.slug)
const shelf = useTemplateRef<HTMLDivElement>('shelf')
const slideTo = inject<(x: number) => void>('slideTo')

function pull(slug: string, index: number) {
  if (open.value === slug) return
  open.value = slug
  const list = shelf.value!.querySelector('ul')!
  const item = list.children[index]!
  if (getComputedStyle(list).display === 'flex') {
    // Bring the spine to the left edge. Every spine before it is closed by the time it gets there.
    const spine = item.querySelector('.spine')!.getBoundingClientRect().width + 1
    slideTo?.(list.getBoundingClientRect().left - shelf.value!.getBoundingClientRect().left + index * spine)
    return
  }
  // Stacked: wait until the previous project has folded away above this one.
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  setTimeout(() => item.scrollIntoView({ block: 'nearest', behavior: reduced ? 'instant' : 'smooth' }), reduced ? 50 : 620)
}
</script>

<template>
  <div ref="shelf" class="shelf">
    <div class="shelf-intro prose">
      <NamePlate name="All work" />
      <p>{{ site.workIntro }}</p>
    </div>
    <ul>
      <li v-for="(p, i) in projects" :key="p.slug" :class="{ open: open === p.slug }">
        <h2 class="spine">
          <button type="button" :aria-expanded="open === p.slug" :aria-disabled="open === p.slug" :aria-controls="`pull-${p.slug}`" @click="pull(p.slug, i)">
            {{ p.name }} <span class="meta">{{ p.year }}</span>
          </button>
        </h2>
        <div :id="`pull-${p.slug}`" class="pull">
          <div>
            <div class="pull-text">
              <h3>{{ p.title }}</h3>
              <p>{{ p.summary }}</p>
              <NuxtLink :to="`/work/${p.slug}`">Read the story</NuxtLink>
            </div>
            <img :src="p.image" :alt="p.alt" width="1600" height="1000" :loading="open === p.slug ? 'eager' : 'lazy'">
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>
