<template>
  <section class="section section-fade is-visible">
    <p class="eyebrow">{{ text.projects.eyebrow }}</p>
    <h1 class="section-title">{{ text.projects.allProjects }}</h1>
    <p class="subtitle">
      {{ isArabic ? '«” ⁄—÷ ﬂ· œ—«”«  «·Õ«·… Ê«· ›«’Ì· «·›‰Ì… ·ﬂ· „‘—Ê⁄.' : 'Explore complete case studies with technical details and outcomes.' }}
    </p>

    <div class="project-grid">
      <article v-for="project in resolvedProjects" :key="project.slug" class="project-card">
        <p class="project-type">{{ localize(project.type) }}</p>
        <h3>{{ localize(project.title) }}</h3>
        <p>{{ localize(project.description) }}</p>
        <div class="project-tags">
          <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
        </div>
        <NuxtLink class="card-link" :to="`/projects/${project.slug}`">{{ text.projects.readCase }}</NuxtLink>
      </article>
    </div>

    <NuxtLink class="btn btn-ghost back-home" to="/">{{ text.nav.home }}</NuxtLink>
  </section>
</template>

<script setup lang="ts">
const { text, isArabic, localize, locale } = usePortfolioI18n()
const { projects } = usePortfolioData()
const { overrides } = usePortfolioOverrides()

const withOverrides = (slug: string, field: 'type' | 'title' | 'description', base: { en: string; ar: string }) => ({
  en: overrides.value.projects?.[slug]?.en?.[field] || base.en,
  ar: overrides.value.projects?.[slug]?.ar?.[field] || base.ar
})

const resolvedProjects = computed(() =>
  projects.map((project) => ({
    ...project,
    type: withOverrides(project.slug, 'type', project.type),
    title: withOverrides(project.slug, 'title', project.title),
    description: withOverrides(project.slug, 'description', project.description),
    tags: overrides.value.projects?.[project.slug]?.tags?.length
      ? overrides.value.projects[project.slug].tags
      : project.tags
  }))
)

useSeoMeta({
  title: () => (locale.value === 'ar' ? '«·„‘«—Ì⁄ | «”·«„ › ÕÌ' : 'Projects | Eslam Fathy'),
  description: () =>
    locale.value === 'ar'
      ? '«” ⁄—÷ „‘«—Ì⁄ Nuxt ÊÊ«ÃÂ«  «·«” Œœ«„ „⁄ ‰ «∆Ã ﬁ«»·… ··ﬁÌ«”.'
      : 'Explore Nuxt and frontend case studies with measurable outcomes.',
  ogType: 'website'
})

useRevealOnScroll()
</script>

<style scoped>
.subtitle {
  color: var(--muted);
  margin: 0.7rem 0 0;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1.2rem;
}

.project-card {
  border-radius: 16px;
  border: 1px solid var(--line);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(242, 246, 252, 0.9));
  padding: 1.1rem;
  display: grid;
  gap: 0.7rem;
}

.project-type {
  margin: 0;
  color: var(--orange);
  font-size: 0.82rem;
  text-transform: uppercase;
  font-weight: 700;
}

.project-card h3,
.project-card p {
  margin: 0;
}

.project-card p {
  color: var(--muted);
  line-height: 1.6;
}

.project-tags {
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

.card-link {
  color: var(--teal);
  font-weight: 700;
}

.back-home {
  margin-top: 1rem;
}

@media (max-width: 920px) {
  .project-grid {
    grid-template-columns: 1fr;
  }
}
</style>
