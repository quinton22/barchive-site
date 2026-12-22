<script setup lang="ts">
defineProps<{ name: string, alt: string }>()
</script>

<template>
  <img
    :src="`/screenshots/${name}.webp`"
    :alt="alt"
    width="600"
    height="1304"
    loading="lazy"
    class="w-full rounded-[2rem] border-4 border-default shadow-xl"
  >
</template>
