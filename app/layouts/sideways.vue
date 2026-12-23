<script setup lang="ts">
import gsap from 'gsap'
import { site } from '~/data/site'

// Scrolling down moves the track sideways, pixel for pixel. Without the script, with reduced motion or on
// a touch screen the track is an ordinary sideways scroller, and on small screens it stacks (see main.css).
const { $lenis } = useNuxtApp()
const outer = useTemplateRef<HTMLDivElement>('outer')
const view = useTemplateRef<HTMLDivElement>('view')
const track = useTemplateRef<HTMLDivElement>('track')
const driven = ref(false)
let motion: gsap.MatchMedia | undefined

function slideTo(x: number) {
  if (driven.value) $lenis()?.scrollTo(x, { duration: 0.9 })
  else view.value?.scrollTo({ left: x })
}
provide('slideTo', slideTo)

// The browser cannot scroll a driven track to what the keyboard has reached, so do it here.
function onFocus(event: FocusEvent) {
  const el = event.target as HTMLElement
  if (!driven.value || !el.matches(':focus-visible')) return
  const box = el.getBoundingClientRect()
  const frame = view.value!.getBoundingClientRect()
  if (box.left < frame.left || box.right > frame.right) slideTo(scrollY + box.left - frame.left - (frame.width - box.width) / 2)
}

onMounted(() => {
  motion = gsap.matchMedia()
  motion.add('(min-width: 44.01rem) and (min-height: 34.01rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const lenis = $lenis()
    if (!lenis) return
    const move = () => gsap.set(track.value, { x: -scrollY })
    const measure = () => {
      outer.value!.style.height = `${track.value!.offsetWidth - view.value!.clientWidth + innerHeight}px`
      move()
    }
    driven.value = true
    view.value!.scrollLeft = 0
    lenis.options.gestureOrientation = 'both' // a sideways swipe on the trackpad works too
    const resize = new ResizeObserver(measure)
    resize.observe(track.value!)
    resize.observe(view.value!)
    addEventListener('scroll', move, { passive: true })
    measure()
    return () => {
      driven.value = false
      lenis.options.gestureOrientation = 'vertical'
      resize.disconnect()
      removeEventListener('scroll', move)
      if (outer.value) outer.value.style.height = ''
    }
  })
})
onBeforeUnmount(() => motion?.revert())
</script>

<template>
  <div ref="outer" class="sideways">
    <SiteHeader />
    <header class="rail">
      <NuxtLink to="/" :aria-label="`${site.paper}, front page`"><SiteLogo /></NuxtLink>
      <nav aria-label="Main">
        <NuxtLink to="/">Front page</NuxtLink>
      </nav>
      <p class="spot">{{ site.availability }}</p>
    </header>
    <div ref="view" class="sideways-view" :class="{ driven }">
      <div ref="track" class="track" @focusin="onFocus">
        <main id="main" tabindex="-1">
          <slot />
        </main>
        <SiteContact />
      </div>
    </div>
  </div>
</template>
