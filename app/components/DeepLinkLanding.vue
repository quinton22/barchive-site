<script setup lang="ts">
const props = defineProps<{ title: string }>()
useSeoMeta({ title: props.title, robots: 'noindex' })
</script>

<template>
  <UContainer class="flex flex-col items-center gap-6 py-16 text-center">
    <img src="/barchive_icon.svg" alt="" class="size-20">
    <h1 class="text-3xl font-bold text-highlighted">
      {{ title }}
    </h1>
    <p class="text-muted">
      This link opens directly in the Barchive app if you already have it installed.
    </p>
    <template v-if="hasPublicListing()">
      <p>Don't have Barchive yet? Download it, then open this link again.</p>
      <StoreBadges />
      <p v-if="hasAndroidBeta()" class="text-muted">
        On Android?
        <ULink to="/#beta" class="text-primary underline">Join the closed beta</ULink>
        to get early access.
      </p>
    </template>
    <template v-else>
      <h2 class="text-xl font-semibold text-primary">
        Barchive is coming soon!
      </h2>
      <p>The app isn't in the stores yet. Sign up for the closed beta to get early access.</p>
    </template>
    <UButton label="Learn more about Barchive" to="/" />
  </UContainer>
</template>
