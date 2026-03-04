<template>
  <div class="page-shell" :dir="isArabic ? 'rtl' : 'ltr'">
    <div class="grain"></div>
    <div class="orb orb-a"></div>
    <div class="orb orb-b"></div>
    <div class="grid-overlay"></div>

    <header class="top-nav section-fade is-visible">
      <NuxtLink class="brand" to="/">Eslam Fathy</NuxtLink>

      <nav class="nav-links">
        <NuxtLink to="/#home">{{ text.nav.home }}</NuxtLink>
        <NuxtLink to="/#about">{{ text.nav.about }}</NuxtLink>
        <NuxtLink to="/projects">{{ text.nav.projects }}</NuxtLink>
        <NuxtLink to="/#contact">{{ text.nav.contact }}</NuxtLink>
      </nav>

      <div class="nav-actions">
        <button class="lang-switch" type="button" @click="toggleLocale">
          {{ locale === 'en' ? 'AR' : 'EN' }}
        </button>
        <NuxtLink class="nav-cta" to="/#contact">{{ text.nav.cta }}</NuxtLink>
      </div>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const { locale, text, isArabic, toggleLocale } = usePortfolioI18n()

useHead(() => ({
  htmlAttrs: {
    lang: locale.value,
    dir: isArabic.value ? 'rtl' : 'ltr'
  }
}))
</script>
