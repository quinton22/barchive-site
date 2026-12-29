<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const links: NavigationMenuItem[] = [
  { label: 'Support', to: '/support' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Use (EULA)', to: '/eula' },
  { label: 'Delete your data', to: '/delete-user-data' },
]
const year = new Date().getFullYear()
</script>

<template>
  <UFooter>
    <template #left>
      <p class="text-sm text-muted">
        &copy; {{ year }} qBit Core, LLC. Please drink responsibly. For adults of legal drinking age (21+ in the US).
      </p>
    </template>

    <UNavigationMenu
      :items="links"
      variant="link"
      :ui="{ list: 'flex-wrap justify-center' }"
    />
  </UFooter>
</template>
