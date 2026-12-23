<script setup lang="ts">
import { experience, site } from '~/data/site'

const route = useRoute()
// Set in the browser: a statically generated page would freeze on the build date.
const today = ref('')
onMounted(() => {
  today.value = new Date().toLocaleDateString('en', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })
})
</script>

<template>
  <header class="masthead">
    <p class="masthead-status spot">{{ site.availability }}</p>
    <NuxtLink class="masthead-title" to="/">{{ site.paper }}</NuxtLink>
    <p class="masthead-date">{{ today }}</p>
  </header>
  <nav class="menu" aria-label="Main">
    <template v-if="route.path === '/'">
      <a href="#about">About</a>
      <a v-if="experience.length" href="#experience">Experience</a>
      <a href="#work">Work</a>
      <a href="#contact">Contact</a>
    </template>
    <template v-else>
      <NuxtLink to="/">Front page</NuxtLink>
      <NuxtLink to="/work">All work</NuxtLink>
    </template>
  </nav>
</template>
