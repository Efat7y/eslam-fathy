import type { ContentOverrides } from '~/types/content-overrides'

export const usePortfolioOverrides = () => {
  const { data, refresh, pending } = useAsyncData('portfolio-overrides', () =>
    $fetch<{ ok: boolean; overrides: ContentOverrides }>('/api/content-overrides')
  )

  return {
    pending,
    refresh,
    overrides: computed(() => data.value?.overrides ?? {})
  }
}
