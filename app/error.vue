<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const missing = computed(() => props.error.statusCode === 404)
useHead({ title: () => (missing.value ? 'Page not found' : 'Page failed to load') })
</script>

<template>
  <main class="missing">
    <h1>{{ missing ? 'This page was never printed' : 'This page failed to load' }}</h1>
    <p>{{ missing ? 'The address may be mistyped, or the story has moved.' : 'Reload to try again, or start from the front page.' }}</p>
    <button type="button" @click="clearError({ redirect: '/' })">Go to the front page</button>
  </main>
</template>
