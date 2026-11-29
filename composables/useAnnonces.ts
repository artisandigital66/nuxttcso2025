import { computed } from 'vue'
import { collection, doc, getDoc, getDocs } from 'firebase/firestore'
import type { Annonce } from '~/types/annonce'

export const useAnnonces = () => {
  const annonces = useState<Annonce[]>('annonces', () => [])
  const allLoaded = useState<boolean>('annonces-all-loaded', () => false)
  const selectedDepartement = useState<string>('annonces-departement', () => 'Tous')
  const loading = useState<boolean>('annonces-loading', () => false)
  const error = useState<string | null>('annonces-error', () => null)

  const favoriteAnnonces = computed<Annonce[]>(() =>
    annonces.value.filter((a) => a.favorite === true).slice(0, 10)
  )

  const filteredAnnonces = computed<Annonce[]>(() => {
    if (selectedDepartement.value === 'Tous') {
      return annonces.value
    }
    return annonces.value.filter(
      (a) => a.departement === selectedDepartement.value
    )
  })

  const fetchAnnonces = async (forceRefresh = false): Promise<void> => {
    if (allLoaded.value && !forceRefresh) return

    loading.value = true
    error.value = null

    try {
      const db = useFirestore()
      const colRef = collection(db, 'annonces2025-tcso')
      const snap = await getDocs(colRef)

      annonces.value = snap.docs.map((d) => ({
        favorite: false,
        url: '',
        ...(d.data() as Omit<Annonce, 'id'>),
        id: d.id,
      }))
      allLoaded.value = true
      // console.log("fetchAnnonces depuis composable")
    } catch (err: unknown) {
      error.value =
        err instanceof Error ? err.message : 'Erreur lors du chargement des annonces'
      console.error('Erreur fetchAnnonces:', err)
    } finally {
      loading.value = false
    }
  }

  const fetchAnnonceById = async (id: string): Promise<Annonce | null> => {
    const existing = annonces.value.find((a) => a.id === id)
    if (existing) return existing

    const db = useFirestore()
    const docRef = doc(db, 'annonces2025-tcso', id)
    const snap = await getDoc(docRef)

    if (!snap.exists()) return null

    const annonce: Annonce = {
      favorite: false,
      url: '',
      ...(snap.data() as Omit<Annonce, 'id'>),
      id: snap.id,
    }
    annonces.value.push(annonce)
    // console.log("fetchAnnoncebyId depuis composable")
    return annonce
  }

  const filterByDepartement = (dept?: string | null) => {
    selectedDepartement.value = dept || 'Tous'
  }

  const getPrimaryImages = (annonce: Annonce) => {
    return (annonce.images || []).filter(
      (media) => String(media.ordre) === '1' && Boolean(media.url)
    )
  }

  return {
    annonces,
    selectedDepartement,
    loading,
    error,
    favoriteAnnonces,
    filteredAnnonces,
    fetchAnnonces,
    fetchAnnonceById,
    filterByDepartement,
    getPrimaryImages,
  }
}