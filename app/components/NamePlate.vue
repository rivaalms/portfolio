<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const props = defineProps<{ name: string }>()
const letters = useTemplateRef<SVGTextElement>('letters')
// textLength makes a name of any length fill the block exactly; 41 is the average width of an Imbue capital.
const width = computed(() => props.name.length * 41)

let motion: gsap.MatchMedia | undefined
onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  motion = gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo(letters.value, { fontWeight: 800 }, {
      fontWeight: 100,
      ease: 'none',
      scrollTrigger: { trigger: letters.value!.ownerSVGElement, start: 'top 25%', end: 'bottom top', scrub: true },
    })
  })
})
onUnmounted(() => motion?.revert())
</script>

<template>
  <h1 class="nameplate">
    <svg :viewBox="`0 0 ${width} 74`" role="img" :aria-label="name">
      <text ref="letters" x="0" y="72" :textLength="width" lengthAdjust="spacingAndGlyphs">{{ name.toUpperCase() }}</text>
    </svg>
  </h1>
</template>
