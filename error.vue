<template>
  <v-app>
    <v-main class="d-flex align-center justify-center bg-grey-lighten-4">
      <v-container class="text-center py-12" style="max-width: 600px;">
        <v-card elevation="4" class="pa-8">
          <v-img
            alt="TCSO logo"
            max-width="110"
            class="mx-auto mb-4"
            src="https://res.cloudinary.com/dkhuquewc/image/upload/v1755157410/tcso-600_cmuznd.png"
          />

          <h1 class="text-h3 font-weight-bold text-primary mb-2">
            {{ error?.statusCode || 404 }}
          </h1>

          <h2 class="text-h6 mb-4">
            {{
              error?.statusCode === 404
                ? 'Cette page ou cette annonce n’existe plus.'
                : 'Une erreur est survenue.'
            }}
          </h2>

          <p class="text-body-2 text-medium-emphasis mb-6">
            Le bien recherché a peut-être été vendu, loué ou déplacé. Consultez nos offres actuellement disponibles.
          </p>

          <div class="d-flex justify-center flex-wrap ga-3">
            <v-btn color="primary" variant="flat" @click="goTo('/annonces')">
              Voir les annonces
            </v-btn>
            <v-btn color="primary" variant="outlined" @click="goTo('/')">
              Retour à l’accueil
            </v-btn>
          </div>
        </v-card>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()

useSeoMeta({
  title: 'Page introuvable',
  robots: 'noindex, nofollow',
})

const goTo = (path: string) => {
  clearError({ redirect: path })
}
</script>