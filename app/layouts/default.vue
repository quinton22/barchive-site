<template>
  <div class="flex min-h-screen flex-col">
    <SiteHeader />
    <UMain class="flex-1">
      <slot />
    </UMain>
    <SiteFooter />
  </div>
</template>
