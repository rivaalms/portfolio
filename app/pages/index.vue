<script setup lang="ts">
import { experience, projects, site } from '~/data/site'

const highlights = projects.filter(p => p.highlight)
const lead = highlights[0]
useSeoMeta({
  title: `${site.name}, ${site.role}`,
  description: site.pitch,
  ogTitle: `${site.name}, ${site.role}`,
  ogDescription: site.pitch,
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
          <div><dt>Based in</dt><dd>{{ site.location }}</dd></div>
          <div><dt>Write to</dt><dd><a :href="`mailto:${site.email}`">{{ site.email }}</a></dd></div>
          <div v-if="site.cv"><dt>CV</dt><dd><a :href="site.cv">Download</a></dd></div>
        </dl>
      </section>

      <article v-if="lead" class="lead">
        <NuxtLink :to="`/work/${lead.slug}`">
          <h2>{{ lead.title }}</h2>
          <p>{{ lead.result }}</p>
          <p class="meta">{{ lead.role }} for {{ lead.client }}, {{ lead.year }}</p>
          <img :src="lead.image" :alt="lead.alt" width="1600" height="1000">
        </NuxtLink>
      </article>
    </div>

    <AboutSection />

    <section id="experience" class="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ol>
        <li v-for="job in experience" :key="job.company">
          <p class="meta">{{ job.period }}</p>
          <h3>{{ job.company }}</h3>
          <div>
            <p class="experience-role">{{ job.role }}</p>
            <p>{{ job.summary }}</p>
          </div>
        </li>
      </ol>
    </section>

    <ProjectSlider :projects="highlights" />
  </div>
</template>
