export const useRevealOnScroll = (selector = '[data-reveal]') => {
  onMounted(() => {
    const elements = document.querySelectorAll<HTMLElement>(selector)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.2 }
    )

    elements.forEach((item, index) => {
      item.style.transitionDelay = `${index * 80}ms`
      observer.observe(item)
    })
  })
}
