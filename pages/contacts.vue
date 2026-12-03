<template>
  <div>
    <v-row class="justify-center">
      <v-col cols="10" md="6" class="mt-5">
        <h1 class="text-h6 text-center">
          Vous souhaitez acheter, vendre ou louer des locaux ou murs commerciaux ?
          Retrouvez toutes nos informations de contact par email, téléphone ou réseaux sociaux.
        </h1>
      </v-col>
    </v-row>

    <v-row class="justify-center my-10">
      <v-col cols="8" md="6" class="text-center">
        <div>
          <h2>
            <v-icon color="primary">mdi-phone</v-icon>
            <a href="tel:+33685032266" class="contact-link">
              <span class="ml-3">06.85.03.22.66</span>
            </a>
          </h2>
        </div>
        <div>
          <h2>
            <v-icon color="primary">mdi-email</v-icon>
            <a href="mailto:nicolas@tcso.fr" class="contact-link">
              <span class="ml-3">nicolas@tcso.fr</span>
            </a>
          </h2>
        </div>

        <br />

        <div>
          <h2>
            <v-icon color="primary">mdi-linkedin</v-icon>
            <a
              href="https://www.linkedin.com/company/transaction-et-conseil-sud-ouest-tcso"
              class="contact-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="ml-3">LinkedIn</span>
            </a>
          </h2>
        </div>

        <div>
          <h2>
            <v-icon color="red">mdi-youtube</v-icon>
            <a
              href="https://www.youtube.com/@laurentferreol9478/"
              class="contact-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="ml-3">YouTube</span>
            </a>
          </h2>
        </div>

        <v-row justify="center">
          <BackButton />
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">

useSeoMeta({
  title: 'Contacter TCSO',
  description:
    'Vous souhaitez acheter, vendre ou louer des locaux ou murs commerciaux ? Retrouvez toutes nos informations de contact par email, téléphone ou réseaux sociaux.',
  ogTitle: 'Contacter TCSO — Immobilier Commercial',
  ogDescription:
    'Acheter, vendre ou louer un local commercial : contactez Nicolas Ferreol au 06 85 03 22 66 ou par email.',
  ogImage: 'https://res.cloudinary.com/dkhuquewc/image/upload/v1755157410/tcso-600_cmuznd.png',
})
</script>

<style scoped>
.contact-link {
  text-decoration: none;
  color: black;
}
.contact-link:hover {
  text-decoration: underline;
}
</style>