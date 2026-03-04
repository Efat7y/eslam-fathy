import { getContentOverrides } from '../utils/storage'

export default defineEventHandler(async () => {
  const overrides = await getContentOverrides()
  return { ok: true, overrides }
})
