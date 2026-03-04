import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

export type InboxMessage = {
  id: string
  createdAt: string
  name: string
  email: string
  message: string
  locale: 'en' | 'ar'
  status: 'new' | 'read'
  providerStatus: 'delivered' | 'simulated'
}

type LocaleOverrides = {
  title?: string
  subtitle?: string
  p1?: string
  p2?: string
}

type ProjectLocaleOverride = {
  type?: string
  title?: string
  description?: string
  challenge?: string
  solution?: string
  impact?: string
}

export type ContentOverrides = {
  hero?: { en?: LocaleOverrides; ar?: LocaleOverrides }
  about?: { en?: LocaleOverrides; ar?: LocaleOverrides }
  projects?: Record<
    string,
    {
      en?: ProjectLocaleOverride
      ar?: ProjectLocaleOverride
      tags?: string[]
    }
  >
  skills?: string[]
}

type DbShape = {
  inbox: InboxMessage[]
  contentOverrides: ContentOverrides
}

const dbPath = resolve(process.cwd(), 'server', 'data', 'db.json')

const defaultDb: DbShape = {
  inbox: [],
  contentOverrides: {}
}

const ensureDb = async () => {
  await mkdir(resolve(process.cwd(), 'server', 'data'), { recursive: true })

  try {
    await readFile(dbPath, 'utf8')
  } catch {
    await writeFile(dbPath, JSON.stringify(defaultDb, null, 2), 'utf8')
  }
}

const readDb = async (): Promise<DbShape> => {
  await ensureDb()
  const raw = await readFile(dbPath, 'utf8')

  try {
    return JSON.parse(raw) as DbShape
  } catch {
    return defaultDb
  }
}

const writeDb = async (db: DbShape) => {
  await ensureDb()
  await writeFile(dbPath, JSON.stringify(db, null, 2), 'utf8')
}

export const saveInboxMessage = async (message: Omit<InboxMessage, 'id' | 'createdAt' | 'status'>) => {
  const db = await readDb()
  const saved: InboxMessage = {
    ...message,
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    status: 'new'
  }

  db.inbox.unshift(saved)
  await writeDb(db)

  return saved
}

export const listInboxMessages = async () => {
  const db = await readDb()
  return db.inbox
}

export const setInboxMessageStatus = async (id: string, status: 'new' | 'read') => {
  const db = await readDb()
  const target = db.inbox.find((item) => item.id === id)

  if (!target) return null

  target.status = status
  await writeDb(db)

  return target
}

export const getContentOverrides = async () => {
  const db = await readDb()
  return db.contentOverrides
}

export const setContentOverrides = async (contentOverrides: ContentOverrides) => {
  const db = await readDb()
  db.contentOverrides = contentOverrides
  await writeDb(db)
  return db.contentOverrides
}
