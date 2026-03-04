export type LocaleOverrideFields = {
  title?: string
  subtitle?: string
  p1?: string
  p2?: string
}

export type ProjectLocaleOverride = {
  type?: string
  title?: string
  description?: string
  challenge?: string
  solution?: string
  impact?: string
}

export type ContentOverrides = {
  hero?: { en?: LocaleOverrideFields; ar?: LocaleOverrideFields }
  about?: { en?: LocaleOverrideFields; ar?: LocaleOverrideFields }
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
