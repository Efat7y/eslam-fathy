import type { H3Event } from 'h3'

export const requireAdminAccess = (event: H3Event) => {
  const runtime = useRuntimeConfig()
  const token = getHeader(event, 'x-admin-token') || (getQuery(event).token as string | undefined)

  if (!runtime.adminToken) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Admin token is not configured'
    })
  }

  if (token !== runtime.adminToken) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }
}
