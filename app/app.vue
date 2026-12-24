<script setup lang="ts">
import { site } from '~/data/site'

// One address per page for search engines: /work and /work/ show the same thing.
const route = useRoute()
useHead({ link: [{ rel: 'canonical', href: () => site.address + route.path.replace(/(.)\/$/, '$1') }] })
</script>

<template>
  <SiteBumper />
  <NuxtRouteAnnouncer />
  <a class="skip" href="#main">Skip to content</a>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
