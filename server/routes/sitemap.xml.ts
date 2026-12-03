interface FirestoreDoc {
  name: string
  updateTime?: string
}

interface FirestoreListResponse {
  documents?: FirestoreDoc[]
  nextPageToken?: string
}

interface SitemapEntry {
  loc: string
  lastmod?: string
  changefreq: string
  priority: string
}

const escapeXml = (str: string) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

export default defineEventHandler(async (event) => {
  const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || 'https://www.tcso.fr').replace(/\/+$/, '')

  const staticRoutes: SitemapEntry[] = [
    { loc: '/', changefreq: 'weekly', priority: '1.0' },
    { loc: '/annonces', changefreq: 'daily', priority: '0.9' },
    { loc: '/informations', changefreq: 'monthly', priority: '0.7' },
    { loc: '/qui', changefreq: 'monthly', priority: '0.6' },
    { loc: '/contacts', changefreq: 'monthly', priority: '0.6' },
  ]

  const annonceUrls: SitemapEntry[] = []

  try {
    const config = useRuntimeConfig()
    const firebaseConfig = config.public.vuefire?.config
    const projectId =
      firebaseConfig?.projectId ||
      process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID ||
      process.env.PROJECTID
    const apiKey =
      firebaseConfig?.apiKey ||
      process.env.NUXT_PUBLIC_FIREBASE_API_KEY ||
      process.env.FIREBASE_API_KEY

    if (projectId) {
      let pageToken: string | undefined
      do {
        const params = new URLSearchParams({
          pageSize: '200',
          'mask.fieldPaths': 'titre',
        })
        if (apiKey) params.set('key', String(apiKey))
        if (pageToken) params.set('pageToken', pageToken)

        const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/annonces2025-tcso?${params.toString()}`
        const res = await $fetch<FirestoreListResponse>(url)

        for (const doc of res.documents || []) {
          const id = doc.name.split('/').pop()
          if (id) {
            annonceUrls.push({
              loc: `/annonces/${encodeURIComponent(id)}`,
              lastmod: doc.updateTime ? doc.updateTime.split('T')[0] : undefined,
              changefreq: 'weekly',
              priority: '0.8',
            })
          }
        }
        pageToken = res.nextPageToken
      } while (pageToken)
    }
  } catch (err) {
    console.error('Erreur génération sitemap Firestore:', err)
  }

  const allUrls = [...staticRoutes, ...annonceUrls]

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...allUrls.map((entry) => {
      const lastmodTag = entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : ''
      return `  <url><loc>${escapeXml(siteUrl + entry.loc)}</loc>${lastmodTag}<changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`
    }),
    '</urlset>',
  ].join('\n')

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setHeader(event, 'Cache-Control', 'public, max-age=3600')
  return xml
})