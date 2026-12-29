<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

const items: NavigationMenuItem[] = [
  { label: 'Features', to: '/#features' },
  { label: 'Support', to: '/support' },
];

const downloadLink = hasPublicListing() ? '/#download' : '/#beta';

const menuOpen = ref(false);
const hidden = useHideOnScroll();
</script>

<template>
  <!-- On small screens the header slides away while scrolling down and comes
       back on scrolling up. It stays put while its menu is open or something
       in it has keyboard focus. -->
  <UHeader
    v-model:open="menuOpen"
    class="transition-transform duration-200 motion-reduce:transition-none"
    :class="{
      'max-lg:not-has-focus-visible:-translate-y-full': hidden && !menuOpen,
    }"
  >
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
