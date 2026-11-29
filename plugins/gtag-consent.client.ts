import { watch } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  const { cookiesEnabledIds } = useCookieControl()
  const { initialize } = useGtag()
  let initialized = false

  watch(
    () => cookiesEnabledIds.value,
    (enabled) => {
      if (!initialized && enabled?.includes('ga')) {
        nuxtApp.runWithContext(() => {
          initialize()
        })
        initialized = true
      }
    },
    { immediate: true }
  )
})