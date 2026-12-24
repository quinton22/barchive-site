import { getAnalytics, isSupported } from 'firebase/analytics'

export default defineNuxtPlugin(() => {
  // Only count visits on the real site, not local dev or preview channels.
  if (!window.location.hostname.endsWith('barchiveapp.com')) return
  isSupported().then((ok) => {
    if (ok) getAnalytics(getBarchiveApp())
  })
})
