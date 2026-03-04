<template>
  <section v-if="project" class="section section-fade is-visible">
    <p class="eyebrow">{{ localize(project.type) }}</p>
    <h1 class="section-title">{{ localize(project.title) }}</h1>
    <p class="subtitle">{{ localize(project.description) }}</p>

    <div class="detail-grid">
      <article>
        <h2>{{ text.projects.challenge }}</h2>
        <p>{{ localize(project.challenge) }}</p>
      </article>
      <article>
        <h2>{{ text.projects.solution }}</h2>
        <p>{{ localize(project.solution) }}</p>
      </article>
      <article>
        <h2>{{ text.projects.impact }}</h2>
        <p>{{ localize(project.impact) }}</p>
      </article>
    </div>

    <div class="project-tags">
      <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
    </div>

    <NuxtLink class="btn btn-ghost" to="/projects">{{ text.projects.backToProjects }}</NuxtLink>
  </section>
</template>

<script setup lang="ts">
const route = useRoute()
const { projects } = usePortfolioData()
const { text, localize, locale } = usePortfolioI18n()
const { overrides } = usePortfolioOverrides()

const applyOverride = (
  slug: string,
  field: 'type' | 'title' | 'description' | 'challenge' | 'solution' | 'impact',
  base: { en: string; ar: string }
) => ({
  en: overrides.value.projects?.[slug]?.en?.[field] || base.en,
  ar: overrides.value.projects?.[slug]?.ar?.[field] || base.ar
})

const resolvedProjects = computed(() =>
  projects.map((project) => ({
    ...project,
    type: applyOverride(project.slug, 'type', project.type),
    title: applyOverride(project.slug, 'title', project.title),
    description: applyOverride(project.slug, 'description', project.description),
    challenge: applyOverride(project.slug, 'challenge', project.challenge),
    solution: applyOverride(project.slug, 'solution', project.solution),
    impact: applyOverride(project.slug, 'impact', project.impact),
    tags: overrides.value.projects?.[project.slug]?.tags?.length
      ? overrides.value.projects[project.slug].tags
      : project.tags
  }))
)

const project = computed(() => resolvedProjects.value.find((item) => item.slug === String(route.params.slug)))

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Project not found'
  })
}

const schema = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: localize(project.value!.title),
  description: localize(project.value!.description),
  inLanguage: locale.value,
  author: {
    '@type': 'Person',
    name: 'Eslam Fathy'
  }
}))

useSeoMeta({
  title: () => `${localize(project.value!.title)} | Eslam Fathy`,
  description: () => localize(project.value!.description),
  ogTitle: () => localize(project.value!.title),
  ogDescription: () => localize(project.value!.description),
  ogType: 'article',
  twitterCard: 'summary_large_image'
})

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify(schema.value)
    }
  ]
}))
</script>

<style scoped>
.subtitle {
  color: var(--muted);
  margin: 0.8rem 0 0;
  max-width: 70ch;
}

.detail-grid {
  margin-top: 1.2rem;
  display: grid;
  gap: 0.8rem;
}

.detail-grid article {
  border: 1px solid var(--line);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.8);
  padding: 1rem;
}

.detail-grid h2 {
  margin: 0;
  font-size: 1.05rem;
}

.detail-grid p {
  margin: 0.55rem 0 0;
  color: var(--muted);
  line-height: 1.7;
}

.project-tags {
  margin: 1rem 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.project-tags span {
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: 0.8rem;
  padding: 0.3rem 0.65rem;
}
</style>
