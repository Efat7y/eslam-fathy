import { requireAdminAccess } from '../../../utils/admin-auth'
import { setInboxMessageStatus } from '../../../utils/storage'

export default defineEventHandler(async (event) => {
  requireAdminAccess(event)

  const id = getRouterParam(event, 'id')
  const body = await readBody<{ status?: 'new' | 'read' }>(event)

  if (!id || !body.status || !['new', 'read'].includes(body.status)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid payload' })
  }

  const updated = await setInboxMessageStatus(id, body.status)

  if (!updated) {
    throw createError({ statusCode: 404, statusMessage: 'Message not found' })
  }

  return { ok: true, message: updated }
})
