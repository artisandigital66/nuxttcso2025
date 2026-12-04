<template>
  <v-img
    alt="TCSO logo"
    :src="TCSO_LOGO_URL"
    :width="width"
    :max-width="maxWidth"
    class="mx-auto"
  />
</template>

<script setup lang="ts">
defineProps<{
  width?: string | number
  maxWidth?: string | number
}>()
</script>