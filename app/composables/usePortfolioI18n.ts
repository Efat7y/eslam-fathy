export type Locale = 'en' | 'ar'

type LocalizedText = {
  en: string
  ar: string
}

export type UiDictionary = {
  nav: {
    home: string
    about: string
    projects: string
    contact: string
    cta: string
  }
  hero: {
    eyebrow: string
    title: string
    subtitle: string
    viewProjects: string
    hireMe: string
  }
  about: {
    eyebrow: string
    title: string
    p1: string
    p2: string
  }
  projects: {
    eyebrow: string
    title: string
    readCase: string
    allProjects: string
    backToProjects: string
    challenge: string
    solution: string
    impact: string
  }
  skills: {
    eyebrow: string
    title: string
  }
  contact: {
    eyebrow: string
    title: string
    name: string
    email: string
    message: string
    submit: string
    sending: string
    success: string
    missingProvider: string
    error: string
  }
}

const dictionary: Record<Locale, UiDictionary> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      contact: 'Contact',
      cta: "Let's Talk"
    },
    hero: {
      eyebrow: 'Frontend Engineer | Nuxt Specialist',
      title: 'Building interfaces that convert attention into action.',
      subtitle:
        'I design and ship polished web experiences with Nuxt, Vue, and modern UI systems that perform in production.',
      viewProjects: 'View Projects',
      hireMe: 'Hire Me'
    },
    about: {
      eyebrow: 'About',
      title: 'Clean architecture. Sharp motion. Real results.',
      p1: 'I help startups and businesses turn product ideas into memorable digital experiences.',
      p2: 'From component architecture to micro-interactions, each detail is crafted for trust, usability, and conversion.'
    },
    projects: {
      eyebrow: 'Featured Work',
      title: 'Projects with impact, not just pretty screens.',
      readCase: 'Read Case Study',
      allProjects: 'View All Projects',
      backToProjects: 'Back to Projects',
      challenge: 'Challenge',
      solution: 'Solution',
      impact: 'Impact'
    },
    skills: {
      eyebrow: 'Core Stack',
      title: 'What I use to build high-end products.'
    },
    contact: {
      eyebrow: 'Contact',
      title: "Have a project in mind? Let's build it right.",
      name: 'Name',
      email: 'Email',
      message: 'Project Brief',
      submit: 'Send Message',
      sending: 'Sending...',
      success: 'Message delivered successfully.',
      missingProvider: 'Message saved, but no provider is configured yet. Add Telegram or Resend keys.',
      error: 'Something went wrong. Try again in a moment.'
    }
  },
  ar: {
    nav: {
      home: 'ÇáÑÆíÓíÉ',
      about: 'ãä ÃäÇ',
      projects: 'ÇáãÔÇÑíÚ',
      contact: 'ÊæÇÕá',
      cta: 'ÇÈÏÃ ãÔÑæÚß'
    },
    hero: {
      eyebrow: 'ãåäÏÓ æÇÌåÇÊ ÇãÇãíÉ | ãÊÎÕÕ Nuxt',
      title: 'ÃÈäí æÇÌåÇÊ ÊÍæá ÇáÇäÊÈÇå Åáì äÊÇÆÌ.',
      subtitle:
        'ÃÕãã æÃäÝÐ ÊÌÇÑÈ æíÈ ÇÍÊÑÇÝíÉ ÈÇÓÊÎÏÇã Nuxt æ Vue ãÚ ÃÏÇÁ Þæí Ýí ÈíÆÉ ÇáÅäÊÇÌ.',
      viewProjects: 'ÔÇåÏ ÇáãÔÇÑíÚ',
      hireMe: 'ÊæÇÕá ãÚí'
    },
    about: {
      eyebrow: 'äÈÐÉ',
      title: 'åäÏÓÉ äÙíÝÉ. ÍÑßÉ ÏÞíÞÉ. äÊÇÆÌ ÍÞíÞíÉ.',
      p1: 'ÃÓÇÚÏ ÇáÔÑßÇÊ ÇáäÇÔÆÉ æÇáÈíÒäÓ Ýí ÊÍæíá ÇáÃÝßÇÑ Åáì ãäÊÌÇÊ ÑÞãíÉ ãÄËÑÉ.',
      p2: 'ãä åíßáÉ ÇáãßæäÇÊ Åáì ÇáÊÝÇÕíá ÇáÈÕÑíÉ ÇáÏÞíÞÉ¡ ßá ÚäÕÑ ãÕãã áÑÝÚ ÇáËÞÉ æÓåæáÉ ÇáÇÓÊÎÏÇã æÇáÊÍæíá.'
    },
    projects: {
      eyebrow: 'ÃÚãÇá ãÎÊÇÑÉ',
      title: 'ãÔÇÑíÚ ÊÍÞÞ ÊÃËíÑ ÝÚáí¡ æáíÓ ãÌÑÏ Ôßá Ìãíá.',
      readCase: 'ÚÑÖ ÏÑÇÓÉ ÇáÍÇáÉ',
      allProjects: 'ÚÑÖ ßá ÇáãÔÇÑíÚ',
      backToProjects: 'ÇáÚæÏÉ ááãÔÇÑíÚ',
      challenge: 'ÇáÊÍÏí',
      solution: 'ÇáÍá',
      impact: 'ÇáäÊÇÆÌ'
    },
    skills: {
      eyebrow: 'ÇáÊÞäíÇÊ ÇáÃÓÇÓíÉ',
      title: 'ÇáÃÏæÇÊ ÇáÊí ÃÚÊãÏ ÚáíåÇ áÈäÇÁ ãäÊÌÇÊ ÞæíÉ.'
    },
    contact: {
      eyebrow: 'ÊæÇÕá',
      title: 'ÚäÏß ÝßÑÉ ãÔÑæÚ¿ ÎáíäÇ ääÝÐåÇ ÈÇÍÊÑÇÝ.',
      name: 'ÇáÇÓã',
      email: 'ÇáÈÑíÏ ÇáÅáßÊÑæäí',
      message: 'æÕÝ ÇáãÔÑæÚ',
      submit: 'ÅÑÓÇá ÇáÑÓÇáÉ',
      sending: 'ÌÇÑò ÇáÅÑÓÇá...',
      success: 'Êã ÅÑÓÇá ÇáÑÓÇáÉ ÈäÌÇÍ.',
      missingProvider: 'Êã ÍÝÙ ÇáÑÓÇáÉ ãÍáíðÇ¡ áßä áÇ íæÌÏ ãÒæÏ ÅÑÓÇá ãÝÚá ÈÚÏ. ÃÖÝ ãÝÇÊíÍ Telegram Ãæ Resend.',
      error: 'ÍÏË ÎØÃ ÛíÑ ãÊæÞÚ. ÍÇæá ãÑÉ ÃÎÑì.'
    }
  }
}

export const usePortfolioI18n = () => {
  const locale = useState<Locale>('portfolio-locale', () => 'en')
  const text = computed(() => dictionary[locale.value])
  const isArabic = computed(() => locale.value === 'ar')

  const toggleLocale = () => {
    locale.value = locale.value === 'en' ? 'ar' : 'en'
  }

  const localize = (value: LocalizedText) => value[locale.value]

  return {
    locale,
    text,
    isArabic,
    toggleLocale,
    localize
  }
}
