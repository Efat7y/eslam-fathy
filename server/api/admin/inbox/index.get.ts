import { requireAdminAccess } from '../../../utils/admin-auth'
import { listInboxMessages } from '../../../utils/storage'

export default defineEventHandler(async (event) => {
  requireAdminAccess(event)
  const messages = await listInboxMessages()
  return { ok: true, messages }
})
