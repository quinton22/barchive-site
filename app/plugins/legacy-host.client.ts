// barchive.qbitcore.com points at this site so old links keep working. Send
// people who land there to the same page on barchiveapp.com.
export default defineNuxtPlugin(() => {
  const { hostname, pathname, search, hash } = window.location
  if (legacyHosts.includes(hostname)) {
    window.location.replace(`${siteOrigin}${pathname}${search}${hash}`)
  }
})
