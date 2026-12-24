<script setup lang="ts">
import { site } from '~/data/site'

// One address per page for search engines: /work and /work/ show the same thing.
const route = useRoute()
const address = () => site.address + route.path.replace(/(.)\/$/, '$1')
useHead({ link: [{ rel: 'canonical', href: address }] })
// The picture chat apps show with a link. A story replaces it with its own. Made with art/share.html.
useSeoMeta({
  ogUrl: address,
  ogImage: `${site.address}/share.jpg`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `The front page of ${site.paper}: ${site.name}, ${site.role}`,
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <SiteBumper />
  <NuxtRouteAnnouncer />
  <a class="skip" href="#main">Skip to content</a>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
