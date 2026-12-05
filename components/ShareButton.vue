<template>
  <v-btn
    :size="size"
    :color="copied ? 'success' : 'primary'"
    variant="outlined"
    :prepend-icon="copied ? 'mdi-check' : 'mdi-share-variant'"
    :aria-label="copied ? 'Lien copié dans le presse-papiers' : 'Partager cette annonce'"
    @click="handleShare"
  >
    {{ copied ? 'Lien copié !' : 'Partager' }}
  </v-btn>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    title?: string
    text?: string
    size?: 'x-small' | 'small' | 'default' | 'large' | 'x-large'
  }>(),
  {
    title: 'Annonce TCSO',
    text: '',
    size: 'small',
  }
)

const { gtag } = useGtag()

const copied = ref(false)
let resetTimer: ReturnType<typeof setTimeout> | null = null

const markCopied = () => {
  copied.value = true
  if (resetTimer) clearTimeout(resetTimer)
  resetTimer = setTimeout(() => {
    copied.value = false
  }, 2500)
}

const trackShare = (method: 'native_share' | 'clipboard') => {
  gtag('event', 'share', {
    method,
    content_type: 'annonce',
    content_id: props.title || 'Annonce TCSO',
  })
}

const handleShare = async () => {
  const url = window.location.href

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: props.title || 'Annonce TCSO',
        text: props.text || undefined,
        url,
      })
      trackShare('native_share')
      return
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return
    }
  }

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url)
      trackShare('clipboard')
      markCopied()
    } catch (err) {
      console.error('Impossible de copier le lien :', err)
    }
  }
}

onBeforeUnmount(() => {
  if (resetTimer) clearTimeout(resetTimer)
})
</script>