import Fuse from 'fuse.js'
import type { Car } from '~/types/car'

export function useCarSearch() {
  const { cars } = useCarsData()

  const fuse = new Fuse(cars, {
    keys: [
      { name: 'marka', weight: 0.4 },
      { name: 'model', weight: 0.4 },
      { name: 'tip_karoserije', weight: 0.1 },
      { name: 'najcesce_teme', weight: 0.1 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  })

  function search(query: string, limit = 6): Car[] {
    const q = query.trim()
    if (!q) return []
    return fuse.search(q, { limit }).map((r) => r.item)
  }

  return { search }
}
