import { requireAdminAccess } from '../../../utils/admin-auth'
import { setContentOverrides, type ContentOverrides } from '../../../utils/storage'

export default defineEventHandler(async (event) => {
  requireAdminAccess(event)
  const body = await readBody<{ overrides?: ContentOverrides }>(event)

  if (!body.overrides || typeof body.overrides !== 'object') {
    throw createError({ statusCode: 400, statusMessage: 'Invalid overrides payload' })
  }

  const overrides = await setContentOverrides(body.overrides)
  return { ok: true, overrides }
})
