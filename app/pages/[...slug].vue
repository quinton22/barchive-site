<script setup lang="ts">
// Renders the markdown pages in content/legal (EULA, privacy policy).
const route = useRoute()
const { data: page } = await useAsyncData(`legal-${route.path}`, () =>
  queryCollection('legal').path(route.path).first(),
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

useSeoMeta({ title: page.value.title, description: page.value.description })
</script>

<template>
  <UContainer v-if="page" class="py-12">
    <div class="max-w-3xl wrap-break-word">
      <ContentRenderer :value="page" />
    </div>
  </UContainer>
</template>
