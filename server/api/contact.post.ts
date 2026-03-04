import { saveInboxMessage } from '../utils/storage'

type ContactBody = {
  name?: string
  email?: string
  message?: string
  locale?: string
}

const escapeHtml = (input: string) =>
  input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

export default defineEventHandler(async (event) => {
  const body = await readBody<ContactBody>(event)
  const name = body.name?.trim() || ''
  const email = body.email?.trim() || ''
  const message = body.message?.trim() || ''

  if (!name || !email || !message) {
    throw createError({ statusCode: 400, statusMessage: 'Missing required fields' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailRegex.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid email address' })
  }

  const runtime = useRuntimeConfig()
  const locale = body.locale === 'ar' ? 'ar' : 'en'
  const subject = locale === 'ar' ? '—”«·… ÃœÌœ… „‰ ‰„Ê–Ã «· Ê«’·' : 'New portfolio contact message'

  const messageText = `${subject}\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`
  const messageHtml = `<b>${escapeHtml(subject)}</b><br/><br/><b>Name:</b> ${escapeHtml(name)}<br/><b>Email:</b> ${escapeHtml(email)}<br/><b>Message:</b><br/>${escapeHtml(message).replaceAll('\n', '<br/>')}`

  let delivered = false

  if (runtime.telegramBotToken && runtime.telegramChatId) {
    await $fetch(`https://api.telegram.org/bot${runtime.telegramBotToken}/sendMessage`, {
      method: 'POST',
      body: {
        chat_id: runtime.telegramChatId,
        text: messageText
      }
    })
    delivered = true
  }

  if (runtime.resendApiKey && runtime.contactEmailTo) {
    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${runtime.resendApiKey}`
      },
      body: {
        from: runtime.contactEmailFrom,
        to: runtime.contactEmailTo,
        subject,
        html: messageHtml
      }
    })
    delivered = true
  }

  await saveInboxMessage({
    name,
    email,
    message,
    locale,
    providerStatus: delivered ? 'delivered' : 'simulated'
  })

  if (runtime.supabaseUrl && runtime.supabaseServiceKey && runtime.supabaseMessagesTable) {
    try {
      await $fetch(`${runtime.supabaseUrl}/rest/v1/${runtime.supabaseMessagesTable}`, {
        method: 'POST',
        headers: {
          apikey: runtime.supabaseServiceKey,
          Authorization: `Bearer ${runtime.supabaseServiceKey}`,
          Prefer: 'return=minimal'
        },
        body: {
          name,
          email,
          message,
          locale,
          provider_status: delivered ? 'delivered' : 'simulated',
          created_at: new Date().toISOString()
        }
      })
    } catch (error) {
      console.error('[contact] Supabase mirror failed', error)
    }
  }

  if (!delivered) {
    return {
      ok: true,
      simulated: true,
      message: 'No provider configured'
    }
  }

  return {
    ok: true,
    simulated: false
  }
})
