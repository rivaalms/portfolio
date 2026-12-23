<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '~/data/site'

// The portrait starts so close that only printed dots show, and becomes a face as you scroll.
const portrait = useTemplateRef<HTMLImageElement>('portrait')
let motion: gsap.MatchMedia | undefined
onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  motion = gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo(portrait.value, { scale: 5 }, {
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger: portrait.value!.parentElement, start: 'top bottom', end: 'center center', scrub: true },
    })
  })
})
onUnmounted(() => motion?.revert())
</script>

<template>
  <section id="about" class="about" aria-labelledby="about-title">
    <h2 id="about-title">About me</h2>
    <p class="statement">{{ site.statement }}</p>

    <figure class="portrait">
      <div><img ref="portrait" :src="site.portrait.image" :alt="site.portrait.alt" width="1600" height="1000"></div>
      <figcaption class="meta">{{ site.portrait.caption }}</figcaption>
    </figure>

    <div class="prose">
      <p v-for="text in site.about" :key="text">{{ text }}</p>
    </div>

    <div class="interview">
      <h3>The interview</h3>
      <div>
        <details v-for="(item, i) in site.interview" :key="item.question" name="interview" :open="i === 0">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </div>

    <div class="columns">
      <div>
        <h3>Services offered</h3>
        <dl>
          <div v-for="s in site.services" :key="s.name"><dt>{{ s.name }}</dt><dd>{{ s.detail }}</dd></div>
        </dl>
      </div>
      <div>
        <h3>Tools of the trade</h3>
        <ul>
          <li v-for="tool in site.tools" :key="tool">{{ tool }}</li>
        </ul>
      </div>
      <div v-if="site.press.length">
        <h3>In the press</h3>
        <dl>
          <div v-for="p in site.press" :key="p.year + p.title">
            <dt><a v-if="p.url" :href="p.url">{{ p.title }}</a><template v-else>{{ p.title }}</template></dt>
            <dd>{{ p.where }}, {{ p.year }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
