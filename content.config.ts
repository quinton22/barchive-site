import { defineCollection, defineContentConfig } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    // Legal pages linked from the app and the store listings. Each file is
    // served at /<file name>, e.g. content/legal/eula.md -> /eula.
    legal: defineCollection({
      type: 'page',
      source: { include: 'legal/*.md', prefix: '/' },
    }),
  },
})
