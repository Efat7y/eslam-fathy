<template>
  <section id="home" class="section hero section-fade" data-reveal>
    <p class="eyebrow">{{ text.hero.eyebrow }}</p>
    <h1>{{ heroTitle }}</h1>
    <p class="hero-copy">{{ heroSubtitle }}</p>

    <div class="hero-actions">
      <NuxtLink to="/projects" class="btn btn-primary">{{ text.hero.viewProjects }}</NuxtLink>
      <a href="#contact" class="btn btn-ghost">{{ text.hero.hireMe }}</a>
    </div>

    <ul class="metrics">
      <li>
        <strong>20+</strong>
        <span>{{ isArabic ? '„‘—Ê⁄ „‰›–' : 'Shipped Projects' }}</span>
      </li>
      <li>
        <strong>95+</strong>
        <span>{{ isArabic ? '„ Ê”ÿ Lighthouse' : 'Lighthouse Score Avg' }}</span>
      </li>
      <li>
        <strong>4 {{ isArabic ? '”‰Ê« ' : 'yrs' }}</strong>
        <span>{{ isArabic ? 'Œ»—… Ê«ÃÂ« ' : 'Frontend Craft' }}</span>
      </li>
    </ul>
  </section>

  <section id="about" class="section section-fade" data-reveal>
    <p class="eyebrow">{{ text.about.eyebrow }}</p>
    <h2 class="section-title">{{ aboutTitle }}</h2>

    <div class="about-grid">
      <p>{{ aboutP1 }}</p>
      <p>{{ aboutP2 }}</p>
    </div>
  </section>

  <section id="projects" class="section section-fade" data-reveal>
    <p class="eyebrow">{{ text.projects.eyebrow }}</p>
    <h2 class="section-title">{{ text.projects.title }}</h2>

    <div class="project-grid">
      <article v-for="project in previewProjects" :key="project.slug" class="project-card">
        <p class="project-type">{{ localize(project.type) }}</p>
        <h3>{{ localize(project.title) }}</h3>
        <p>{{ localize(project.description) }}</p>
        <div class="project-tags">
          <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
        </div>
        <NuxtLink class="card-link" :to="`/projects/${project.slug}`">{{ text.projects.readCase }}</NuxtLink>
      </article>
    </div>

    <NuxtLink to="/projects" class="btn btn-primary all-projects">{{ text.projects.allProjects }}</NuxtLink>
  </section>

  <section class="section section-fade" data-reveal>
    <p class="eyebrow">{{ text.skills.eyebrow }}</p>
    <h2 class="section-title">{{ text.skills.title }}</h2>

    <div class="skills-wrap">
      <span v-for="skill in resolvedSkills" :key="skill">{{ skill }}</span>
    </div>
  </section>

  <section id="contact" class="section section-fade" data-reveal>
    <p class="eyebrow">{{ text.contact.eyebrow }}</p>
    <h2 class="section-title">{{ text.contact.title }}</h2>

    <form class="contact-form" @submit.prevent="submitContact">
      <label>
        {{ text.contact.name }}
        <input v-model.trim="form.name" type="text" :placeholder="text.contact.name" required />
      </label>
      <label>
        {{ text.contact.email }}
        <input v-model.trim="form.email" type="email" :placeholder="text.contact.email" required />
      </label>
      <label>
        {{ text.contact.message }}
        <textarea
          v-model.trim="form.message"
          rows="5"
          :placeholder="text.contact.message"
          required
        ></textarea>
      </label>
      <button class="btn btn-primary" type="submit" :disabled="isSending">
        {{ isSending ? text.contact.sending : text.contact.submit }}
      </button>
      <p v-if="feedback" class="feedback" :class="feedbackType">{{ feedback }}</p>
    </form>
  </section>
</template>

<script setup lang="ts">
import type { ContentOverrides } from '~/types/content-overrides'

useRevealOnScroll()

const { text, isArabic, localize, locale } = usePortfolioI18n()
const { projects, skills } = usePortfolioData()
const { overrides } = usePortfolioOverrides()

const localizedOverride = <T extends Record<'en' | 'ar', string>>(base: T, field: keyof T, projectSlug?: string) => {
  if (!projectSlug) return base

  const project = (overrides.value as ContentOverrides).projects?.[projectSlug]

  return {
    en: project?.en?.[field as 'title'] || base.en,
    ar: project?.ar?.[field as 'title'] || base.ar
  }
}

const resolvedProjects = computed(() =>
  projects.map((item) => ({
    ...item,
    type: localizedOverride(item.type, 'type', item.slug),
    title: localizedOverride(item.title, 'title', item.slug),
    description: localizedOverride(item.description, 'description', item.slug),
    challenge: localizedOverride(item.challenge, 'challenge', item.slug),
    solution: localizedOverride(item.solution, 'solution', item.slug),
    impact: localizedOverride(item.impact, 'impact', item.slug),
    tags: overrides.value.projects?.[item.slug]?.tags?.length ? overrides.value.projects[item.slug].tags : item.tags
  }))
)

const previewProjects = computed(() => resolvedProjects.value.slice(0, 3))

const heroTitle = computed(() => overrides.value.hero?.[locale.value]?.title || text.value.hero.title)
const heroSubtitle = computed(() => overrides.value.hero?.[locale.value]?.subtitle || text.value.hero.subtitle)
const aboutTitle = computed(() => overrides.value.about?.[locale.value]?.title || text.value.about.title)
const aboutP1 = computed(() => overrides.value.about?.[locale.value]?.p1 || text.value.about.p1)
const aboutP2 = computed(() => overrides.value.about?.[locale.value]?.p2 || text.value.about.p2)
const resolvedSkills = computed(() => overrides.value.skills?.length ? overrides.value.skills : skills)

useSeoMeta({
  title: () => (locale.value === 'ar' ? '«”·«„ › ÕÌ | „ÿÊ— Ê«ÃÂ«  Nuxt' : 'Eslam Fathy | Nuxt Frontend Engineer'),
  description: () => heroSubtitle.value,
  ogTitle: () => heroTitle.value,
  ogDescription: () => heroSubtitle.value,
  ogType: 'website',
  twitterCard: 'summary_large_image'
})

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const isSending = ref(false)
const feedback = ref('')
const feedbackType = ref<'ok' | 'warn' | 'error'>('ok')

const submitContact = async () => {
  if (isSending.value) return

  isSending.value = true
  feedback.value = ''

  try {
    const response = await $fetch<{ ok: boolean; simulated?: boolean; message?: string }>('/api/contact', {
      method: 'POST',
      body: {
        ...form,
        locale: locale.value
      }
    })

    if (response.simulated) {
      feedbackType.value = 'warn'
      feedback.value = text.value.contact.missingProvider
    } else {
      feedbackType.value = 'ok'
      feedback.value = text.value.contact.success
    }

    form.name = ''
    form.email = ''
    form.message = ''
  } catch {
    feedbackType.value = 'error'
    feedback.value = text.value.contact.error
  } finally {
    isSending.value = false
  }
}
</script>

<style scoped>
.hero h1 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2rem, 4vw, 3.8rem);
  line-height: 1.08;
  margin: 0.8rem 0 1rem;
  max-width: 12ch;
}

html[dir='rtl'] .hero h1 {
  font-family: Cairo, sans-serif;
}

.hero-copy {
  margin: 0 0 1.3rem;
  max-width: 60ch;
  color: var(--muted);
  line-height: 1.65;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 1.5rem;
}

.metrics {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.8rem;
}

.metrics li {
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 0.9rem;
  background: rgba(255, 255, 255, 0.85);
}

.metrics strong {
  display: block;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.2rem;
  margin-bottom: 0.25rem;
}

.metrics span {
  color: var(--muted);
  font-size: 0.92rem;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  color: var(--muted);
  margin-top: 1rem;
  line-height: 1.7;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.project-card {
  border-radius: 16px;
  border: 1px solid var(--line);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(242, 246, 252, 0.9));
  padding: 1.1rem;
  display: grid;
  gap: 0.7rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 30px rgba(13, 26, 45, 0.1);
}

.project-type {
  margin: 0;
  color: var(--orange);
  font-size: 0.82rem;
  text-transform: uppercase;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.project-card h3 {
  margin: 0;
  font-size: 1.35rem;
}

.project-card p {
  margin: 0;
  color: var(--muted);
  line-height: 1.6;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.project-tags span,
.skills-wrap span {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: 0.8rem;
  padding: 0.3rem 0.65rem;
}

.card-link {
  color: var(--teal);
  font-weight: 700;
  width: fit-content;
}

.all-projects {
  margin-top: 1rem;
}

.skills-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1rem;
}

.contact-form {
  margin-top: 1rem;
  display: grid;
  gap: 0.75rem;
}

.contact-form label {
  display: grid;
  gap: 0.35rem;
  font-weight: 500;
}

.contact-form input,
.contact-form textarea {
  width: 100%;
  font: inherit;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 0.75rem;
  background: #fff;
}

.contact-form input:focus,
.contact-form textarea:focus {
  outline: 2px solid color-mix(in oklab, var(--teal) 35%, white);
  border-color: var(--teal);
}

.feedback {
  margin: 0;
  font-weight: 600;
}

.feedback.ok {
  color: #0f766e;
}

.feedback.warn {
  color: #a16207;
}

.feedback.error {
  color: #b91c1c;
}

@media (max-width: 920px) {
  .project-grid,
  .about-grid,
  .metrics {
    grid-template-columns: 1fr;
  }
}
</style>
