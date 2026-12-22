// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/a11y', '@nuxt/content', '@nuxt/eslint', '@nuxt/hints', '@nuxt/image', '@nuxt/test-utils/module', '@nuxt/ui'],

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s · Barchive',
      meta: [
        { name: 'description', content: 'Barchive is the app for cataloguing, rating, and ranking your whiskey, bourbon, wine, beer, and more.' },
        { name: 'theme-color', content: '#f6c27a' },
        { property: 'og:site_name', content: 'Barchive' },
        { property: 'og:image', content: 'https://barchiveapp.com/screenshots/collections.webp' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/barchive_icon.svg' }],
    },
  },

  css: ['~/assets/css/main.css'],

  icon: {
    // Bundle the icons the pages use instead of fetching them from Iconify.
    serverBundle: { collections: ['lucide'] },
    clientBundle: { scan: true },
  },

  content: {
    experimental: {
      // Use Node's built-in SQLite so builds don't need native modules.
      sqliteConnector: 'native',
    },
  },

  routeRules: {
    // Deep link fallbacks. These pages are rendered in the browser from the
    // SPA fallback (200.html) because every uid / referral code is different.
    '/add-friend/**': { ssr: false },
    '/refer/**': { ssr: false },
    // Reserved for the future admin portal: client-only, behind Firebase Auth.
    '/admin/**': { ssr: false },
  },

  compatibilityDate: '2025-07-15',

  nitro: {
    prerender: {
      // Write eula.html rather than eula/index.html; Firebase cleanUrls serves both as /eula.
      autoSubfolderIndex: false,
      crawlLinks: true,
      routes: ['/', '/eula', '/privacy-policy', '/support', '/delete-user-data'],
    },
  },
})
