<template>
  <section class="section admin-shell section-fade is-visible">
    <p class="eyebrow">Admin</p>
    <h1 class="section-title">Inbox + Content Manager</h1>

    <div class="token-row">
      <input v-model.trim="adminToken" type="password" placeholder="Admin token" />
      <button class="btn btn-primary" :disabled="loading" @click="loadAll">Connect</button>
    </div>

    <p v-if="statusMessage" class="status">{{ statusMessage }}</p>

    <div class="panels">
      <article class="panel">
        <h2>Inbox</h2>
        <p class="panel-copy">Messages from contact form are stored here.</p>

        <div v-if="inbox.length" class="inbox-list">
          <div v-for="item in inbox" :key="item.id" class="inbox-card" :class="item.status">
            <div class="inbox-head">
              <strong>{{ item.name }}</strong>
              <span>{{ formatDate(item.createdAt) }}</span>
            </div>
            <p>{{ item.email }} - {{ item.locale.toUpperCase() }} - {{ item.providerStatus }}</p>
            <p>{{ item.message }}</p>
            <button class="btn btn-ghost" @click="toggleStatus(item)">
              Mark as {{ item.status === 'new' ? 'read' : 'new' }}
            </button>
          </div>
        </div>

        <p v-else class="empty">No messages yet.</p>
      </article>

      <article class="panel">
        <h2>Content</h2>
        <p class="panel-copy">Edit site content in both EN and AR.</p>

        <div class="form-grid">
          <label>
            Hero Title (EN)
            <input v-model="editable.hero.en.title" type="text" />
          </label>
          <label>
            Hero Title (AR)
            <input v-model="editable.hero.ar.title" type="text" />
          </label>
          <label>
            Hero Subtitle (EN)
            <textarea v-model="editable.hero.en.subtitle" rows="2"></textarea>
          </label>
          <label>
            Hero Subtitle (AR)
            <textarea v-model="editable.hero.ar.subtitle" rows="2"></textarea>
          </label>

          <label>
            About Title (EN)
            <input v-model="editable.about.en.title" type="text" />
          </label>
          <label>
            About Title (AR)
            <input v-model="editable.about.ar.title" type="text" />
          </label>
          <label>
            About Paragraph 1 (EN)
            <textarea v-model="editable.about.en.p1" rows="2"></textarea>
          </label>
          <label>
            About Paragraph 1 (AR)
            <textarea v-model="editable.about.ar.p1" rows="2"></textarea>
          </label>
          <label>
            About Paragraph 2 (EN)
            <textarea v-model="editable.about.en.p2" rows="2"></textarea>
          </label>
          <label>
            About Paragraph 2 (AR)
            <textarea v-model="editable.about.ar.p2" rows="2"></textarea>
          </label>

          <label class="full">
            Skills (comma separated)
            <input v-model="skillsCsv" type="text" />
          </label>
        </div>

        <h3>Projects</h3>
        <div v-for="project in editableProjects" :key="project.slug" class="project-editor">
          <p class="project-slug">{{ project.slug }}</p>
          <label>
            Title (EN)
            <input v-model="project.en.title" type="text" />
          </label>
          <label>
            Title (AR)
            <input v-model="project.ar.title" type="text" />
          </label>
          <label>
            Description (EN)
            <textarea v-model="project.en.description" rows="2"></textarea>
          </label>
          <label>
            Description (AR)
            <textarea v-model="project.ar.description" rows="2"></textarea>
          </label>
          <label>
            Challenge (EN)
            <textarea v-model="project.en.challenge" rows="2"></textarea>
          </label>
          <label>
            Challenge (AR)
            <textarea v-model="project.ar.challenge" rows="2"></textarea>
          </label>
          <label>
            Solution (EN)
            <textarea v-model="project.en.solution" rows="2"></textarea>
          </label>
          <label>
            Solution (AR)
            <textarea v-model="project.ar.solution" rows="2"></textarea>
          </label>
          <label>
            Impact (EN)
            <textarea v-model="project.en.impact" rows="2"></textarea>
          </label>
          <label>
            Impact (AR)
            <textarea v-model="project.ar.impact" rows="2"></textarea>
          </label>
          <label class="full">
            Tags (comma separated)
            <input v-model="project.tagsCsv" type="text" />
          </label>
        </div>

        <button class="btn btn-primary" :disabled="loading" @click="saveContent">Save Content</button>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ContentOverrides } from '~/types/content-overrides'

type InboxMessage = {
  id: string
  createdAt: string
  name: string
  email: string
  message: string
  locale: 'en' | 'ar'
  status: 'new' | 'read'
  providerStatus: 'delivered' | 'simulated'
}

type EditableProject = {
  slug: string
  en: Record<'title' | 'description' | 'challenge' | 'solution' | 'impact', string>
  ar: Record<'title' | 'description' | 'challenge' | 'solution' | 'impact', string>
  tagsCsv: string
}

const { projects, skills } = usePortfolioData()

const loading = ref(false)
const statusMessage = ref('')
const inbox = ref<InboxMessage[]>([])
const adminToken = ref('')

const editable = reactive({
  hero: {
    en: { title: '', subtitle: '' },
    ar: { title: '', subtitle: '' }
  },
  about: {
    en: { title: '', p1: '', p2: '' },
    ar: { title: '', p1: '', p2: '' }
  }
})

const skillsCsv = ref('')
const editableProjects = ref<EditableProject[]>([])

const authHeaders = () => ({
  'x-admin-token': adminToken.value
})

const formatDate = (iso: string) => new Date(iso).toLocaleString()

const hydrateForm = (overrides: ContentOverrides) => {
  editable.hero.en.title = overrides.hero?.en?.title || ''
  editable.hero.en.subtitle = overrides.hero?.en?.subtitle || ''
  editable.hero.ar.title = overrides.hero?.ar?.title || ''
  editable.hero.ar.subtitle = overrides.hero?.ar?.subtitle || ''

  editable.about.en.title = overrides.about?.en?.title || ''
  editable.about.en.p1 = overrides.about?.en?.p1 || ''
  editable.about.en.p2 = overrides.about?.en?.p2 || ''
  editable.about.ar.title = overrides.about?.ar?.title || ''
  editable.about.ar.p1 = overrides.about?.ar?.p1 || ''
  editable.about.ar.p2 = overrides.about?.ar?.p2 || ''

  skillsCsv.value = (overrides.skills?.length ? overrides.skills : skills).join(', ')

  editableProjects.value = projects.map((project) => ({
    slug: project.slug,
    en: {
      title: overrides.projects?.[project.slug]?.en?.title || project.title.en,
      description: overrides.projects?.[project.slug]?.en?.description || project.description.en,
      challenge: overrides.projects?.[project.slug]?.en?.challenge || project.challenge.en,
      solution: overrides.projects?.[project.slug]?.en?.solution || project.solution.en,
      impact: overrides.projects?.[project.slug]?.en?.impact || project.impact.en
    },
    ar: {
      title: overrides.projects?.[project.slug]?.ar?.title || project.title.ar,
      description: overrides.projects?.[project.slug]?.ar?.description || project.description.ar,
      challenge: overrides.projects?.[project.slug]?.ar?.challenge || project.challenge.ar,
      solution: overrides.projects?.[project.slug]?.ar?.solution || project.solution.ar,
      impact: overrides.projects?.[project.slug]?.ar?.impact || project.impact.ar
    },
    tagsCsv: (overrides.projects?.[project.slug]?.tags?.length
      ? overrides.projects?.[project.slug]?.tags
      : project.tags
    ).join(', ')
  }))
}

const loadAll = async () => {
  if (!adminToken.value) {
    statusMessage.value = 'Enter admin token first.'
    return
  }

  loading.value = true
  statusMessage.value = ''

  try {
    const [inboxRes, contentRes] = await Promise.all([
      $fetch<{ ok: boolean; messages: InboxMessage[] }>('/api/admin/inbox', { headers: authHeaders() }),
      $fetch<{ ok: boolean; overrides: ContentOverrides }>('/api/admin/content', { headers: authHeaders() })
    ])

    inbox.value = inboxRes.messages
    hydrateForm(contentRes.overrides)

    if (process.client) {
      localStorage.setItem('portfolio_admin_token', adminToken.value)
    }

    statusMessage.value = 'Connected.'
  } catch {
    statusMessage.value = 'Failed to load admin data. Check token and config.'
  } finally {
    loading.value = false
  }
}

const saveContent = async () => {
  if (!adminToken.value) return

  loading.value = true
  statusMessage.value = ''

  const overrides: ContentOverrides = {
    hero: {
      en: { ...editable.hero.en },
      ar: { ...editable.hero.ar }
    },
    about: {
      en: { ...editable.about.en },
      ar: { ...editable.about.ar }
    },
    skills: skillsCsv.value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean),
    projects: {}
  }

  editableProjects.value.forEach((project) => {
    overrides.projects![project.slug] = {
      en: { ...project.en },
      ar: { ...project.ar },
      tags: project.tagsCsv
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
    }
  })

  try {
    await $fetch('/api/admin/content', {
      method: 'PUT',
      headers: authHeaders(),
      body: { overrides }
    })

    statusMessage.value = 'Content saved.'
  } catch {
    statusMessage.value = 'Failed to save content.'
  } finally {
    loading.value = false
  }
}

const toggleStatus = async (item: InboxMessage) => {
  if (!adminToken.value) return

  const nextStatus = item.status === 'new' ? 'read' : 'new'

  try {
    await $fetch(`/api/admin/inbox/${item.id}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: { status: nextStatus }
    })

    item.status = nextStatus
  } catch {
    statusMessage.value = 'Failed to update message status.'
  }
}

onMounted(() => {
  const stored = localStorage.getItem('portfolio_admin_token')

  if (stored) {
    adminToken.value = stored
    loadAll()
  }
})
</script>

<style scoped>
.admin-shell {
  display: grid;
  gap: 1rem;
}

.token-row {
  display: flex;
  gap: 0.6rem;
}

.token-row input {
  flex: 1;
}

.panels {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr 1.2fr;
}

.panel {
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.8);
}

.panel h2,
.panel h3,
.panel p {
  margin: 0;
}

.panel-copy {
  margin-top: 0.35rem;
  color: var(--muted);
}

.status {
  margin: 0;
  font-weight: 600;
}

.empty {
  margin-top: 0.8rem;
  color: var(--muted);
}

.inbox-list {
  display: grid;
  gap: 0.7rem;
  margin-top: 0.7rem;
}

.inbox-card {
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 0.8rem;
  background: #fff;
  display: grid;
  gap: 0.5rem;
}

.inbox-card.read {
  opacity: 0.78;
}

.inbox-head {
  display: flex;
  justify-content: space-between;
  gap: 0.7rem;
}

.inbox-head span {
  color: var(--muted);
  font-size: 0.8rem;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.7rem;
  margin-top: 0.8rem;
}

label {
  display: grid;
  gap: 0.35rem;
  font-weight: 500;
}

input,
textarea {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 0.6rem;
  font: inherit;
}

.full {
  grid-column: 1 / -1;
}

.project-editor {
  margin-top: 0.8rem;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 0.8rem;
  display: grid;
  gap: 0.55rem;
  grid-template-columns: 1fr 1fr;
}

.project-slug {
  grid-column: 1 / -1;
  font-family: 'Space Grotesk', sans-serif;
  color: var(--teal);
}

@media (max-width: 980px) {
  .panels,
  .form-grid,
  .project-editor {
    grid-template-columns: 1fr;
  }
}
</style>
