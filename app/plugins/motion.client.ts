import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { isNavigationFailure, NavigationFailureType, START_LOCATION } from 'vue-router'

export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter()
  let lenis: Lenis | undefined
  let tear: Promise<ReturnType<typeof import('~/lib/tear').createTear> | null> | undefined
  let covering: Promise<void> | undefined
  let leaving: gsap.core.Tween | undefined
  let unlock: gsap.core.Tween | undefined

  gsap.registerPlugin(ScrollTrigger)
  gsap.ticker.lagSmoothing(0)

  // null when WebGL is missing: pages then simply switch.
  const loadTear = () => tear ??= import('~/lib/tear').then(m => m.createTear()).catch(() => null)

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    lenis = new Lenis({ anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => lenis!.raf(time * 1000)
    gsap.ticker.add(raf)
    onNuxtReady(loadTear)
    return () => {
      gsap.ticker.remove(raf)
      lenis!.destroy()
      lenis = undefined
    }
  })

  // The canvas is drawn only from these tweens, so nothing renders between page changes.
  async function cover() {
    const sheet = await loadTear()
    if (!sheet) return
    leaving?.kill()
    sheet.start(false)
    await gsap.fromTo(sheet.progress, { value: 0 }, { value: 1, duration: 0.75, ease: 'power2.inOut', onUpdate: sheet.render })
  }

  /** Tears the full sheet off the screen, upwards. */
  async function tearAway() {
    const sheet = await loadTear()
    if (!sheet) return
    sheet.start(true)
    sheet.progress.value = 0
    sheet.render()
    leaving = gsap.fromTo(sheet.progress, { value: 0 }, { value: 1, duration: 0.85, ease: 'power2.inOut', onUpdate: sheet.render, onComplete: sheet.hide })
  }

  async function uncover() {
    const current = covering
    if (!current) return
    await current
    if (covering !== current) return
    covering = undefined
    // Wait until the router has reset the scroll position, or trackpad momentum drags the old one along.
    unlock = gsap.delayedCall(0.2, () => lenis?.start())
    tearAway()
  }

  router.beforeResolve((to, from) => {
    // document.hidden: browsers pause animation frames there, which would block the page change.
    if (from === START_LOCATION || to.path === from.path || document.hidden) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    unlock?.kill()
    lenis?.stop()
    return covering ??= cover()
  })
  router.afterEach((_to, _from, failure) => {
    if (failure && !isNavigationFailure(failure, NavigationFailureType.cancelled)) uncover()
  })
  router.onError(uncover)
  nuxtApp.hook('page:loading:end', uncover)
  nuxtApp.hook('app:error', uncover)

  return { provide: { loadTear, tearAway, lenis: () => lenis } }
})
