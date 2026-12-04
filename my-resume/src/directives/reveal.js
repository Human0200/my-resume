/**
 * Директива v-reveal — плавное появление блока при попадании в зону видимости.
 * Эффект — значение v-reveal="'up'|'down'|'left'|'right'|'zoom'|'flip'|'blocks'|'spin'" (по умолчанию 'up').
 * Задержка в мс — атрибут data-delay="120"
 */
export const vReveal = {
  mounted(el, binding) {
    const effect = binding.value || 'up'
    el.dataset.effect = effect
    el.classList.add('v-reveal')

    if (typeof IntersectionObserver === 'undefined') {
      document.documentElement.classList.add('no-observer')
      el.classList.add('in-view')
      return
    }

    const delay = parseInt(el.dataset.delay || '0', 10)
    if (delay > 0) {
      el.style.transitionDelay = `${delay}ms`
    }

    const reveal = (target, obs) => {
      target.classList.add('in-view')
      obs?.unobserve(target)
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            reveal(entry.target, obs)
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    )

    observer.observe(el)
    el.__revealObserver = observer
  },
  unmounted(el) {
    el.__revealObserver?.disconnect()
  }
}
