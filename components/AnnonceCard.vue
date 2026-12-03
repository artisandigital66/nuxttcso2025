<template>
  <v-card :elevation="elevation" class="pa-4 mb-2">
    <v-row align="center">
      <v-col cols="12" sm="3" class="text-center">
        <v-img
          alt="TCSO logo"
          max-width="90"
          class="mx-auto"
          src="https://res.cloudinary.com/dkhuquewc/image/upload/v1755157410/tcso-600_cmuznd.png"
        />
      </v-col>
      <v-col cols="12" sm="9">
        <h2 class="text-h6 font-weight-bold">
          {{ annonce.titre || 'Annonce' }}
        </h2>
        <p v-if="annonce.soustitre" class="text-subtitle-2 text-medium-emphasis mt-1">
          {{ annonce.soustitre }}
        </p>
      </v-col>
    </v-row>

    <v-card-text
      v-if="annonce.description"
      class="markdown-content px-0"
      v-html="renderMarkdown(annonce.description, 200)"
    />

    <v-row v-if="primaryImages.length" justify="center" class="mt-1">
      <template v-for="(media, index) in primaryImages" :key="media.url + index">
        <v-col cols="12" sm="6" md="4">
          <v-img
            :src="media.url"
            :alt="media.titre || annonce.titre"
            max-height="300"
            rounded="lg"
          />
        </v-col>
      </template>
    </v-row>

    <v-card-actions class="justify-center flex-wrap ga-2 pt-4">
      <v-btn
        :to="`/annonces/${annonce.id}`"
        color="primary"
        variant="outlined"
        aria-label="Voir les détails de l'annonce"
      >
        Voir les détails
      </v-btn>

      <ContactCtas :subject="annonce.titre" />
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Annonce } from '~/types/annonce'

const props = withDefaults(
  defineProps<{
    annonce: Annonce
    elevation?: number | string
  }>(),
  {
    elevation: 4,
  }
)

const { getPrimaryImages } = useAnnonces()
const { renderMarkdown } = useMarkdown()

const primaryImages = computed(() => getPrimaryImages(props.annonce))

// const mailtoHref = computed(() => {
//   const subject = encodeURIComponent(
//     `Demande d'information : ${props.annonce.titre || 'Annonce TCSO'}`
//   )
//   return `mailto:nico@tcso.fr?subject=${subject}`
// })
</script>

<style scoped>
.markdown-content :deep(h1) {
  font-size: 1.4rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}
.markdown-content :deep(h2) {
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}
.markdown-content :deep(h3) {
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}
.markdown-content :deep(p) {
  margin-bottom: 0.75rem;
}
.markdown-content :deep(ul) {
  list-style-type: disc;
  margin-left: 1.5rem;
  margin-bottom: 0.75rem;
}
.markdown-content :deep(li) {
  margin-bottom: 0.4rem;
}
.markdown-content :deep(strong) {
  font-weight: bold;
}
.markdown-content :deep(em) {
  font-style: italic;
}
</style>