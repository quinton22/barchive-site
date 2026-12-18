<template>
  <div v-if="hasPublicListing()" class="flex flex-wrap items-center gap-4">
    <a v-if="storeLinks.appStore" :href="storeLinks.appStore">
      <img src="/badges/downloadOnAppStoreBlack.svg" alt="Download on the App Store" class="h-12">
    </a>
    <a v-if="storeLinks.googlePlay" :href="storeLinks.googlePlay">
      <img src="/badges/downloadOnGooglePlay.png" alt="Get it on Google Play" class="h-12">
    </a>
  </div>
  <UBadge v-else label="Coming soon to iPhone and Android" variant="subtle" size="lg" />
</template>
