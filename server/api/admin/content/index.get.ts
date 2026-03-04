import { requireAdminAccess } from '../../../utils/admin-auth'
import { getContentOverrides } from '../../../utils/storage'

export default defineEventHandler(async (event) => {
  requireAdminAccess(event)
  const overrides = await getContentOverrides()
  return { ok: true, overrides }
})
