<script setup lang="ts">
import gsap from 'gsap'

const { $loadTear, $tearAway } = useNuxtApp()
const root = useTemplateRef<HTMLDivElement>('root')
const done = ref(false)
const wait = (ms: number) => new Promise<null>(resolve => setTimeout(resolve, ms, null))

useHead({ noscript: [{ innerHTML: '<style>.bumper{display:none}</style>' }] })

onMounted(async () => {
  // Hold the logo until the fonts and the tear are ready, but never let a slow connection block the page.
  const ready = Promise.all([$loadTear(), document.fonts.ready, wait(450)]).then(([sheet]) => sheet)
  const sheet = await Promise.race([ready, wait(2500)])

  const el = root.value
  // CSS hides the bumper for reduced motion, and after 6 s in case this script arrives late.
  if (!el || getComputedStyle(el).display === 'none' || getComputedStyle(el).visibility === 'hidden') {
    done.value = true
    return
  }

  const [top, bottom] = el.querySelectorAll('path')
  const screen = innerHeight * 103 / el.querySelector('svg')!.clientWidth // in SVG units
  const away = { duration: 0.85, ease: 'power2.inOut' } // same as the sheet, so the top half stays on it

  const tl = gsap.timeline({ onComplete: () => { done.value = true } })
    .to(bottom!, { x: 3, y: 7, duration: 0.3, ease: 'power4.out' })
    .addLabel('away', '+=0.4')
    .to(top!, { y: -0.8 * screen, ...away }, 'away')
    .to(bottom!, { y: 0.5 * screen + 110, rotation: 24, transformOrigin: '50% 50%', duration: 0.75, ease: 'power2.in' }, 'away')
  if (sheet) {
    tl.call(() => {
      $tearAway()
      el.style.background = 'none' // the canvas sheet takes over
    }, undefined, 'away')
  }
  else {
    tl.to(el, { yPercent: -100, ...away }, 'away')
  }
})
</script>

<template>
  <div v-if="!done" ref="root" class="bumper" aria-hidden="true">
    <SiteLogo whole />
  </div>
</template>
