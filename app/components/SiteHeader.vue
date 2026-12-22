<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const items: NavigationMenuItem[] = [
  { label: 'Features', to: '/#features' },
  { label: 'Support', to: '/support' },
]
</script>

<template>
  <UHeader>
    <template #title>
      <img src="/barchive_icon.svg" alt="" class="size-8">
      <span class="font-semibold">Barchive</span>
    </template>

    <UNavigationMenu :items="items" />

    <template #right>
      <UButton label="Get the app" to="/#download" />
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>
