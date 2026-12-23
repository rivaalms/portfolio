<script setup lang="ts">
import { site } from '~/data/site'
</script>

<template>
  <footer id="contact" class="contact">
    <SiteLogo />
    <h2>Have a role or a project in mind?</h2>
    <a class="contact-mail" :href="`mailto:${site.email}`">{{ site.email }}</a>
    <ul>
      <li v-if="site.cv"><a :href="site.cv">Download CV</a></li>
      <li v-for="link in site.links" :key="link.url"><a :href="link.url">{{ link.label }}</a></li>
    </ul>
  </footer>
</template>
