// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/a11y'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    telegramBotToken: '',
    telegramChatId: '',
    resendApiKey: '',
    contactEmailFrom: 'Portfolio Contact <onboarding@resend.dev>',
    contactEmailTo: '',
    adminToken: '',
    supabaseUrl: '',
    supabaseServiceKey: '',
    supabaseMessagesTable: 'portfolio_inbox'
  }
})
