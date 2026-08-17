import type { Car, Brand } from '~/types/car'

// Eagerly import every car JSON file under /data/<brand>/*.json at build time.
// No backend, no DB, no runtime fetch - this is bundled as part of the app.
const carModules = import.meta.glob('~/data/*/*.json', { eager: true }) as Record<string, { default: Car }>
const brandModules = import.meta.glob('~/data/brands.json', { eager: true }) as Record<string, { default: Brand[] }>

let cachedCars: Car[] | null = null

function loadCars(): Car[] {
  if (cachedCars) return cachedCars
  cachedCars = Object.values(carModules).map((m) => m.default)
  return cachedCars
}

function loadBrands(): Brand[] {
  const entry = Object.values(brandModules)[0]
  return entry ? entry.default : []
}

/**
 * Central data access layer for the MVP. Everything reads from the
 * statically bundled JSON files. Swapping this composable's internals
 * for real API calls later requires no changes to the pages/components
 * that consume it, since they only depend on this composable's return
 * shape.
 */
export function useCarsData() {
  const cars = loadCars()
  const brands = loadBrands()

  function getCarById(id: string): Car | undefined {
    return cars.find((c) => c.id === id)
  }

  function getCarsByBrand(brandSlug: string): Car[] {
    return cars.filter((c) => slugify(c.marka) === brandSlug)
  }

  function getPopularCars(limit = 6): Car[] {
    return cars.filter((c) => c.popularan).slice(0, limit)
  }

  function getMostReliable(limit = 6): Car[] {
    return [...cars].sort((a, b) => b.pouzdanost - a.pouzdanost).slice(0, limit)
  }

  function getMostEconomical(limit = 6): Car[] {
    const avgConsumption = (c: Car) => {
      const vals = c.motorizacije
        .map((m) => m.prosecna_potrosnja_l100km)
        .filter((v): v is number => typeof v === 'number')
      return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : Infinity
    }
    return [...cars].sort((a, b) => avgConsumption(a) - avgConsumption(b)).slice(0, limit)
  }

  function getBestFamily(limit = 6): Car[] {
    return [...cars]
      .filter((c) => ['SUV', 'Karavan', 'Monovolumen'].includes(c.tip_karoserije))
      .sort((a, b) => b.ocena_vlasnika - a.ocena_vlasnika)
      .slice(0, limit)
  }

  function getBestSuv(limit = 6): Car[] {
    return [...cars].filter((c) => c.tip_karoserije === 'SUV').slice(0, limit)
  }

  function getNewlyAdded(limit = 6): Car[] {
    return [...cars]
      .sort((a, b) => new Date(b.datum_dodavanja).getTime() - new Date(a.datum_dodavanja).getTime())
      .slice(0, limit)
  }

  function getMostRated(limit = 6): Car[] {
    return [...cars].sort((a, b) => b.broj_ocena - a.broj_ocena).slice(0, limit)
  }

  return {
    cars,
    brands,
    getCarById,
    getCarsByBrand,
    getPopularCars,
    getMostReliable,
    getMostEconomical,
    getBestFamily,
    getBestSuv,
    getNewlyAdded,
    getMostRated,
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
