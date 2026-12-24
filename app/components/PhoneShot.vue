<script setup lang="ts">
const { width = 600, height = 1304 } = defineProps<{
  path: string;
  alt: string;
  height?: number | string;
  width?: number | string;
}>();
</script>

<template>
  <img
    :src="path"
    :alt="alt"
    :width="width"
    :height="height"
    loading="lazy"
    class="w-full rounded-4xl border-4 border-default shadow-xl"
  />
</template>
