<script setup lang="ts">
useSeoMeta({
  title: 'Catalogue, rate, and rank your drinks',
  titleTemplate: 'Barchive · %s',
  ogTitle: 'Barchive · Catalogue, rate, and rank your drinks',
  description:
    'Barchive is built for anyone with a passion for spirits, cocktails, and drinks in general. Catalogue your bottles, rate and rank them, and see what your friends are pouring.',
});

const features = [
  {
    title: 'Collections',
    description:
      'Organize your shelf, your wishlist, and tasting nights into collections you can search, filter, and sort.',
    icon: 'i-lucide-library',
    shot: '/screenshots/collection.webp',
    alt: 'A Barchive collection of bourbons and whiskies',
  },
  {
    title: 'Rich drink profiles',
    description:
      'Browse type, proof, ratings, rarity, prices, and more for whiskey, bourbon, wine, beer, and beyond.',
    icon: 'i-lucide-wine',
    shot: '/screenshots/drink_detail.webp',
    alt: 'A drink profile in Barchive',
  },
  {
    title: 'Rate and take notes',
    description:
      'Score every pour, track the bottles you own and what you paid, and keep tasting notes in one place.',
    icon: 'i-lucide-notebook-pen',
    shot: '/screenshots/rate_and_notes.webp',
    alt: 'Rating a drink and writing tasting notes',
  },
  {
    title: 'Rank head to head',
    description:
      "Can't decide? Compare two drinks at a time and let Barchive build your ranking.",
    icon: 'i-lucide-trophy',
    shot: '/screenshots/rank.webp',
    alt: 'Ranking two drinks against each other',
  },
  {
    title: 'Search fast',
    description: 'Find any bottle by name, or scan its barcode.',
    icon: 'i-lucide-search',
    shot: '/screenshots/search.webp',
    alt: 'Searching for drinks in Barchive',
  },
  {
    title: 'Friends',
    description: "Add friends and see what they're collecting and enjoying.",
    icon: 'i-lucide-users',
    shot: '/screenshots/friends.webp',
    alt: 'The friends list in Barchive',
  },
];
</script>

<template>
  <div>
    <UPageHero
      title="Your bar, catalogued."
      description="Barchive is built for anyone with a passion for or interest in spirits, cocktails, and drinks in general, whether you're just getting started or a seasoned connoisseur. Discover, share, and deepen your appreciation for whiskey, bourbon, wine, beer, and more."
      orientation="horizontal"
    >
      <template #links>
        <div id="download" class="flex flex-col items-start gap-4 scroll-mt-24">
          <StoreBadges />
          <UButton
            v-if="!hasPublicListing()"
            label="Join the beta"
            to="#beta"
            variant="outline"
            trailing-icon="i-lucide-arrow-down"
          />
        </div>
      </template>
      <div class="mx-auto grid w-full max-w-md grid-cols-2 gap-4">
        <PhoneShot
          path="/screenshots/collections.webp"
          alt="Barchive collections screen"
          class="mt-12"
        />
        <PhoneShot
          path="/screenshots/drink_detail.webp"
          alt="A drink profile in Barchive"
        />
      </div>
    </UPageHero>

    <UPageSection
      id="features"
      title="Everything you pour, in one place"
      description="Save favorites to your personal collection and explore what others are enjoying too."
    >
      <UPageGrid>
        <UPageCard
          v-for="feature in features"
          :key="feature.title"
          :title="feature.title"
          :description="feature.description"
          :icon="feature.icon"
        >
          <PhoneShot
            :path="feature.shot"
            :alt="feature.alt"
            class="mx-auto max-w-56"
          />
        </UPageCard>
      </UPageGrid>
    </UPageSection>

    <UPageSection
      v-if="!hasPublicListing()"
      id="beta"
      title="Interested in early access?"
      description="Sign up for the closed beta. Just enter your name, email, and phone type to get started."
    >
      <UCard class="mx-auto w-full max-w-xl">
        <BetaSignup />
      </UCard>
    </UPageSection>
  </div>
</template>
