<script setup lang="ts">
import { experience, projects, site } from '~/data/site'

const highlights = projects.filter(p => p.highlight)
const lead = highlights[0]
const byline = lead && [[lead.role, lead.client && `for ${lead.client}`].filter(Boolean).join(' '), lead.year].filter(Boolean).join(', ')
useSeoMeta({
  title: `${site.name}, ${site.role}`,
  description: site.pitch,
  ogTitle: `${site.name}, ${site.role}`,
  ogDescription: site.pitch,
})
// Tells search engines whose site this is, and which profiles elsewhere are the same person's.
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: site.name,
        jobTitle: site.role,
        description: site.pitch,
        url: site.address,
        image: site.portrait ? site.address + site.portrait.image : undefined,
        sameAs: site.links.map(link => link.url),
      },
    }),
  }],
})
</script>

<template>
  <div>
    <NamePlate :name="site.name" />

    <div class="front">
      <section class="front-intro" aria-label="Introduction">
        <h2>{{ site.role }}</h2>
        <p>{{ site.pitch }}</p>
        <a class="more-link" href="#about">More about me</a>
        <dl>
          <div v-if="site.links.length">
            <dt>Links</dt>
            <dd class="links"><a v-for="link in site.links" :key="link.url" :href="link.url">{{ link.label }}</a></dd>
          </div>
          <div><dt>Write to</dt><dd><a :href="`mailto:${site.email}`">{{ site.email }}</a></dd></div>
          <div v-if="site.cv"><dt>CV</dt><dd><a :href="site.cv">Download</a></dd></div>
        </dl>
      </section>

      <article v-if="lead" class="lead">
        <NuxtLink :to="`/work/${lead.slug}`">
          <h2>{{ lead.title }}</h2>
          <p>{{ lead.result || lead.summary }}</p>
          <p class="meta">{{ byline }}</p>
          <span v-if="lead.image" class="print"><NuxtImg format="webp" :src="lead.image" :alt="lead.alt" sizes="sm:100vw md:70vw 2xl:70vw" /></span>
        </NuxtLink>
      </article>
    </div>

    <AboutSection />

    <section v-if="experience.length" id="experience" class="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ol>
        <li v-for="job in experience" :key="job.company + job.period + job.role">
          <p class="meta">{{ job.period }}</p>
          <h3>{{ job.company }}</h3>
          <div>
            <p class="experience-role">{{ job.role }}</p>
            <div v-if="job.summary" class="rich" v-html="job.summary" />
          </div>
        </li>
      </ol>
    </section>

    <ProjectSlider :projects="highlights" />
  </div>
</template>
