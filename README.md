# Eslam Fathy Portfolio (Nuxt 4)

Professional bilingual portfolio built with Nuxt 4, including:
- Arabic/English toggle (`rtl`/`ltr`)
- Dynamic projects + case-study pages
- Contact form API with provider integrations
- Admin dashboard for inbox and content editing
- SEO metadata + JSON-LD for project pages

Repository: `https://github.com/Efat7y/eslam-fathy`

## Tech Stack

- Nuxt 4
- Vue 3 + TypeScript
- Nitro server routes
- File-based local storage for inbox/content overrides

## Local Development

```bash
npm install
npm run dev
```

App runs at `http://localhost:3000`.

## Environment Variables

Create `.env` from `.env.example` and fill what you need.

Required for admin access:
- `NUXT_ADMIN_TOKEN`

Optional contact delivery providers:
- Telegram:
- `NUXT_TELEGRAM_BOT_TOKEN`
- `NUXT_TELEGRAM_CHAT_ID`
- Resend:
- `NUXT_RESEND_API_KEY`
- `NUXT_CONTACT_EMAIL_TO`
- `NUXT_CONTACT_EMAIL_FROM`

Optional Supabase mirror for messages:
- `NUXT_SUPABASE_URL`
- `NUXT_SUPABASE_SERVICE_KEY`
- `NUXT_SUPABASE_MESSAGES_TABLE`

## Admin Dashboard

Route: `/admin`

Use your `NUXT_ADMIN_TOKEN` in the dashboard token input.

Features:
- View incoming contact messages
- Mark messages as `new/read`
- Edit hero/about/projects/skills content in EN/AR

## Build & Preview

```bash
npm run build
npm run preview
```

## Deploy

### Vercel

This repo includes `vercel.json`.

1. Import repo in Vercel.
2. Set environment variables.
3. Deploy.

### Netlify

This repo includes `netlify.toml` with Nitro netlify preset.

1. Import repo in Netlify.
2. Set environment variables.
3. Deploy.

## API Endpoints

Public:
- `POST /api/contact`
- `GET /api/content-overrides`

Admin (requires `x-admin-token`):
- `GET /api/admin/inbox`
- `PATCH /api/admin/inbox/:id`
- `GET /api/admin/content`
- `PUT /api/admin/content`
