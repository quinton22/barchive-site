<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

const items: NavigationMenuItem[] = [
  { label: 'Features', to: '/#features' },
  { label: 'Support', to: '/support' },
];

const downloadLink = hasPublicListing() ? '/#download' : '/#beta';
</script>

<template>
  <UHeader>
    <template #title>
      <span class="flex items-center gap-2">
        <img src="/barchive_icon.svg" alt="Barchive icon" class="size-12" />
        <span class="font-semibold">Barchive</span>
      </span>
    </template>

    <UNavigationMenu :items="items" />

    <template #right>
      <UButton label="Get the app" :to="downloadLink" />
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>
