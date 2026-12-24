<script setup lang="ts">
import { projects, site } from '~/data/site'

const { slug } = useRoute().params
const index = projects.findIndex(p => p.slug === slug)
const project = projects[index]
if (!project) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const next = projects[(index + 1) % projects.length]!

useSeoMeta({
  // The headline alone often leaves out the project's name, which is what people search for.
  title: `${project.title.includes(project.name) ? '' : `${project.name}: `}${project.title}, ${site.name}`,
  description: project.summary,
  ogTitle: project.title,
  ogDescription: project.summary,
  // JPEG, because not every chat app shows WebP.
  ...project.image && {
    ogImage: site.address + useImage()(project.image, { width: 1200, height: 630, fit: 'cover', format: 'jpeg' }),
    ogImageAlt: project.alt,
  },
})
</script>

<template>
  <div>
    <article class="story">
      <header>
        <h1>{{ project.title }}</h1>
        <p>{{ project.summary }}</p>
      </header>
      <span v-if="project.image" class="print"><NuxtImg format="webp" :src="project.image" :alt="project.alt" sizes="sm:100vw lg:100vw" /></span>
      <div class="story-body">
        <dl>
          <div v-if="project.client"><dt>Client</dt><dd>{{ project.client }}</dd></div>
          <div v-if="project.role"><dt>Role</dt><dd>{{ project.role }}</dd></div>
          <div><dt>Year</dt><dd>{{ project.year }}</dd></div>
          <div v-if="project.stack"><dt>Built with</dt><dd>{{ project.stack }}</dd></div>
          <div v-if="project.url"><dt>Live</dt><dd><a :href="project.url">Visit the site</a></dd></div>
        </dl>
        <div>
          <p v-if="project.result" class="result">{{ project.result }}</p>
          <div v-if="project.story" class="prose rich" v-html="project.story" />
        </div>
      </div>
      <div v-if="project.pictures.length" class="story-pictures">
        <figure v-for="(p, i) in project.pictures" :key="p.image">
          <span class="print"><NuxtImg format="webp" :src="p.image" :alt="p.alt" :sizes="i % 2 === 0 && i === project.pictures.length - 1 ? 'sm:100vw lg:100vw' : 'sm:100vw md:50vw 2xl:50vw'" loading="lazy" /></span>
          <figcaption class="meta" aria-hidden="true">{{ p.alt }}</figcaption>
        </figure>
      </div>
    </article>

    <NuxtLink class="next" :to="`/work/${next.slug}`">
      <span>
        <span class="meta">Next project</span>
        <span class="next-title">{{ next.title }}</span>
      </span>
      <span v-if="next.image" class="print"><NuxtImg format="webp" :src="next.image" alt="" sizes="sm:100vw md:30vw 2xl:30vw" loading="lazy" /></span>
    </NuxtLink>
  </div>
</template>
