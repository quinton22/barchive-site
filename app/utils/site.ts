/** The canonical origin for the marketing site. */
export const siteOrigin = 'https://barchiveapp.com'

/**
 * Hosts that still point at this site but should send visitors to
 * barchiveapp.com. Deep link files under /.well-known are static and are
 * served on every host, so links already shared on these hosts keep opening
 * the app.
 */
export const legacyHosts = ['barchive.qbitcore.com']

export const contactEmails = {
  support: 'support@qbitcore.com',
  privacy: 'privacy@qbitcore.com',
  termsOfUse: 'termsofuse@qbitcore.com',
}

// Set a URL once the store listing is public. A null URL means the listing is
// not live yet, and pages show "coming soon" for that store.
export const storeLinks = {
  // No country code, so Apple opens the visitor's own storefront.
  appStore: 'https://apps.apple.com/app/barchive/id6642643798' as string | null,
  googlePlay: null as string | null,
}

/** The closed beta is for Android until the Google Play listing is public. */
export const hasAndroidBeta = () => !storeLinks.googlePlay

export const hasPublicListing = () => !!(storeLinks.appStore || storeLinks.googlePlay)
