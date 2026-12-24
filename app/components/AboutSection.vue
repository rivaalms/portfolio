<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '~/data/site'

// The portrait is taller than its frame (see main.css) and drifts down in it, so it scrolls slower than the page.
const portrait = useTemplateRef<HTMLElement>('portrait')
let motion: gsap.MatchMedia | undefined
onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  if (!portrait.value) return
  motion = gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo(portrait.value, { yPercent: -100 / 6 }, {
      yPercent: 0,
      ease: 'none',
      scrollTrigger: { trigger: portrait.value!.parentElement, scrub: true },
    })
  })
})
onUnmounted(() => motion?.revert())
</script>

<template>
  <section id="about" class="about" aria-labelledby="about-title">
    <h2 id="about-title">About me</h2>
    <p v-if="site.statement" class="statement">{{ site.statement }}</p>

    <div v-if="site.portrait || site.about" class="bio">
      <figure v-if="site.portrait" class="portrait">
        <div><span ref="portrait" class="halftone"><NuxtImg format="webp" :src="site.portrait.image" :alt="site.portrait.alt" sizes="sm:100vw md:60vw xl:60vw" /></span></div>
        <figcaption v-if="site.portraitCaption" class="meta">{{ site.portraitCaption }}</figcaption>
      </figure>
      <div v-if="site.about" class="prose rich" v-html="site.about" />
    </div>

    <div v-if="site.interview.length" class="interview">
      <h3>The interview</h3>
      <div>
        <details v-for="(item, i) in site.interview" :key="item.question" name="interview" :open="i === 0">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </div>

    <div v-if="site.services.length || site.tools.length || site.press.length" class="columns">
      <div v-if="site.services.length">
        <h3>Services offered</h3>
        <dl>
          <div v-for="s in site.services" :key="s.name"><dt>{{ s.name }}</dt><dd>{{ s.detail }}</dd></div>
        </dl>
      </div>
      <div v-if="site.tools.length">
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
