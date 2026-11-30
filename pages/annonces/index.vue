<template>
  <v-container fluid class="pa-5">
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4 font-weight-bold mb-6 text-center">
          Liste des annonces
        </h1>
      </v-col>
    </v-row>

    <template v-if="isLoading">
      <v-row justify="center">
        <template v-for="n in 3" :key="n">
          <v-col cols="12" md="8">
            <v-skeleton-loader type="card" class="mb-4" />
          </v-col>
        </template>
      </v-row>
    </template>

    <template v-else-if="error">
      <v-row justify="center">
        <v-col cols="12" md="8">
          <v-alert type="error" variant="tonal">
            Erreur : {{ error }}
          </v-alert>
        </v-col>
      </v-row>
    </template>

    <template v-else-if="filteredAnnonces.length">
      <v-row justify="center">
        <template v-for="annonce in filteredAnnonces" :key="annonce.id">
          <v-col cols="12" md="8" sm="6" class="justify-center mx-auto">
            <AnnonceCard :annonce="annonce" :elevation="4"/>
          </v-col>
        </template>
      </v-row>
    </template>

    <template v-else>
      <v-row justify="center">
        <v-col cols="12" md="8">
          <v-alert type="warning" variant="tonal">
            Aucune annonce trouvée pour ce critère.
          </v-alert>
        </v-col>
      </v-row>
    </template>

    <v-row justify="center" class="mt-8 mb-4">
      <v-btn
        variant="outlined"
        color="primary"
        aria-label="Retour"
        @click="router.back()"
      >
        Retour
      </v-btn>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'

useSeoMeta({
  title: 'Nos annonces',
  description: 'Consultez toutes nos offres de locaux commerciaux, fonds de commerce et droits au bail.',
  ogTitle: 'Nos annonces — TCSO Immobilier Commercial',
  ogDescription: 'Consultez toutes nos offres de locaux commerciaux, fonds de commerce et droits au bail.',
  ogImage: 'https://res.cloudinary.com/dkhuquewc/image/upload/v1755157410/tcso-600_cmuznd.png',
})

const router = useRouter()
const { filteredAnnonces, loading, error, fetchAnnonces } = useAnnonces()

const { pending } = await useAsyncData('annonces-list', async () => {
  await fetchAnnonces()
  return true
})

const isLoading = computed(() => pending.value || loading.value)
</script>