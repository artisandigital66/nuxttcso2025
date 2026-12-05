<template>
  <v-btn
    size="small"
    :href="mailtoHref"
    color="primary"
    variant="tonal"
    prepend-icon="mdi-email"
    aria-label="Envoyer un email à nicolas@tcso.fr"
    @click="trackContact('email')"
  >
    nicolas@tcso.fr
  </v-btn>

  <v-btn
    size="small"
    href="tel:+33685032266"
    color="secondary"
    variant="flat"
    prepend-icon="mdi-phone"
    aria-label="Appeler le 06 85 03 22 66"
    @click="trackContact('phone')"
  >
    06 85 03 22 66
  </v-btn>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  subject?: string
}>()

const { gtag } = useGtag()

const mailtoHref = computed(() => {
  const title = props.subject || 'Annonce TCSO'
  const encodedSubject = encodeURIComponent(`Demande d'information : ${title}`)
  return `mailto:nicolas@tcso.fr?subject=${encodedSubject}`
})

const trackContact = (method: 'email' | 'phone') => {
  gtag('event', 'generate_lead', {
    method,
    event_category: 'contact',
    event_label: props.subject || 'Annonce TCSO',
  })
}
</script>