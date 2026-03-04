export type LocalizedText = {
  en: string
  ar: string
}

export type PortfolioProject = {
  slug: string
  type: LocalizedText
  title: LocalizedText
  description: LocalizedText
  challenge: LocalizedText
  solution: LocalizedText
  impact: LocalizedText
  tags: string[]
}

const projects: PortfolioProject[] = [
  {
    slug: 'pulseboard-analytics',
    type: {
      en: 'SaaS Platform',
      ar: 'ãäÕÉ SaaS'
    },
    title: {
      en: 'Pulseboard Analytics',
      ar: 'áæÍÉ Pulseboard ÇáÊÍáíáíÉ'
    },
    description: {
      en: 'Realtime KPI dashboards with role-based access and custom reports.',
      ar: 'áæÍÇÊ KPIs áÍÙíÉ ãÚ ÕáÇÍíÇÊ ãÊÚÏÏÉ æÊŞÇÑíÑ ãÎÕÕÉ.'
    },
    challenge: {
      en: 'The product team had fragmented reporting and slow decision cycles.',
      ar: 'İÑíŞ ÇáãäÊÌ ßÇä íÚÇäí ãä ÊŞÇÑíÑ ãÊİÑŞÉ æÈØÁ İí ÇÊÎÇĞ ÇáŞÑÇÑ.'
    },
    solution: {
      en: 'Designed a unified dashboard architecture with shared components and smart caching.',
      ar: 'Êã ÊÕãíã åíßá ãæÍÏ ááÏÇÔÈæÑÏ ÈãßæäÇÊ ŞÇÈáÉ áÅÚÇÏÉ ÇáÇÓÊÎÏÇã æÊÎÒíä Ğßí.'
    },
    impact: {
      en: 'Reduced weekly reporting effort by 40% and improved adoption across departments.',
      ar: 'ÊŞáíá æŞÊ ÅÚÏÇÏ ÇáÊŞÇÑíÑ ÇáÃÓÈæÚíÉ ÈäÓÈÉ 40% æÑİÚ ãÚÏá ÇáÇÚÊãÇÏ Èíä ÇáÃŞÓÇã.'
    },
    tags: ['Nuxt 4', 'Vue 3', 'Pinia', 'Chart.js']
  },
  {
    slug: 'nile-storefront',
    type: {
      en: 'E-Commerce',
      ar: 'ÊÌÇÑÉ ÅáßÊÑæäíÉ'
    },
    title: {
      en: 'Nile Storefront',
      ar: 'ãÊÌÑ Nile'
    },
    description: {
      en: 'Conversion-first storefront with dynamic filtering and fast checkout.',
      ar: 'æÇÌåÉ ãÊÌÑ ãæÌåÉ áÑİÚ ÇáÊÍæíá ãÚ İáÇÊÑ ÏíäÇãíßíÉ æÊÌÑÈÉ ÏİÚ ÓÑíÚÉ.'
    },
    challenge: {
      en: 'High cart abandonment and inconsistent UX across mobile and desktop.',
      ar: 'ÇÑÊİÇÚ ãÚÏá ÇáÊÎáí Úä ÇáÓáÉ æÚÏã ÇÊÓÇŞ ÊÌÑÈÉ ÇáãÓÊÎÏã Èíä ÇáãæÈÇíá æÇáÏíÓßÊæÈ.'
    },
    solution: {
      en: 'Rebuilt the storefront flow with streamlined product pages and optimized images.',
      ar: 'ÅÚÇÏÉ ÈäÇÁ ÑÍáÉ ÇáÊÓæŞ ÈÕİÍÇÊ ãäÊÌÇÊ ãÈÓØÉ æÊÍÓíä ßÇãá ááÕæÑ æÇáÃÏÇÁ.'
    },
    impact: {
      en: 'Increased checkout completion by 26% within two months of launch.',
      ar: 'ÒíÇÏÉ ÅÊãÇã ÚãáíÇÊ ÇáÔÑÇÁ ÈäÓÈÉ 26% ÎáÇá Ãæá ÔåÑíä ãä ÇáÅØáÇŞ.'
    },
    tags: ['Nuxt', 'Headless CMS', 'Stripe', 'SEO']
  },
  {
    slug: 'creator-portfolio-pro',
    type: {
      en: 'Personal Brand',
      ar: 'åæíÉ ÔÎÕíÉ'
    },
    title: {
      en: 'Creator Portfolio Pro',
      ar: 'ãäÕÉ Creator Portfolio Pro'
    },
    description: {
      en: 'Motion-rich portfolio with case studies and lead capture funnels.',
      ar: 'ãæŞÚ ÃÚãÇá Ûäí ÈÇáÍÑßÉ ãÚ ÏÑÇÓÇÊ ÍÇáÉ æãÓÇÑÇÊ æÇÖÍÉ áÌãÚ ÇáÚãáÇÁ ÇáãÍÊãáíä.'
    },
    challenge: {
      en: 'The client needed a premium brand presence without sacrificing speed.',
      ar: 'ÇáÚãíá ÇÍÊÇÌ ÍÖæÑğÇ ÈÕÑíğÇ İÎãğÇ ÈÏæä ÇáÊÃËíÑ Úáì ÓÑÚÉ ÇáãæŞÚ.'
    },
    solution: {
      en: 'Built a component-driven design system with lightweight animation primitives.',
      ar: 'ÅäÔÇÁ äÙÇã ÊÕãíã ŞÇÆã Úáì ÇáãßæäÇÊ ãÚ ÍÑßÇÊ ÎİíİÉ æãÍÓäÉ.'
    },
    impact: {
      en: 'Doubled qualified inbound leads in the first quarter after launch.',
      ar: 'ãÖÇÚİÉ ÚÏÏ ÇáÚãáÇÁ ÇáãÍÊãáíä ÇáãÄåáíä ÎáÇá Ãæá ÑÈÚ ÓäÉ ÈÚÏ ÇáÅØáÇŞ.'
    },
    tags: ['Nuxt', 'TypeScript', 'Motion', 'A11y']
  }
]

const skills = [
  'Nuxt / Vue',
  'TypeScript',
  'UI Engineering',
  'Design Systems',
  'Performance',
  'SEO',
  'API Integration',
  'Testing'
]

export const usePortfolioData = () => {
  return {
    projects,
    skills
  }
}
