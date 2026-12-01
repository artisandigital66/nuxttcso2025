<template>
  <v-btn
    variant="outlined"
    color="primary"
    :aria-label="label"
    class="mx-auto my-4"
    @click="handleBack"
  >
    {{ label }}
  </v-btn>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    label?: string
    fallback?: string
  }>(),
  {
    label: 'Retour',
    fallback: '/',
  }
)

const router = useRouter()

const handleBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push(props.fallback)
  }
}
</script>