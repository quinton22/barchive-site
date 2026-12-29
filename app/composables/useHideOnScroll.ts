/** Scrolls shorter than this don't count, so small jitters change nothing. */
const threshold = 8

/**
 * Whether a sticky header should be hidden: true after scrolling down, false
 * after scrolling up or near the top of the page.
 */
export function useHideOnScroll() {
  const hidden = ref(false)
  let lastY = 0

  function onScroll() {
    // Clamp out the overscroll bounce on iOS, which would otherwise read as
    // scrolling the other way at the top and bottom of the page.
    const maxY = document.documentElement.scrollHeight - window.innerHeight
    const y = Math.max(0, Math.min(window.scrollY, maxY))

    if (y <= threshold) {
      hidden.value = false
      lastY = y
      return
    }
    if (Math.abs(y - lastY) < threshold) return
    hidden.value = y > lastY
    lastY = y
  }

  onMounted(() => {
    lastY = window.scrollY
    window.addEventListener('scroll', onScroll, { passive: true })
  })
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

  return hidden
}
