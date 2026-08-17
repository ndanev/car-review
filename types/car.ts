export interface Engine {
  naziv: string // e.g. "1.5 dCi 115"
  gorivo: 'benzin' | 'dizel' | 'hibrid' | 'elektro' | 'plin'
  snaga_ks: number
  prosecna_potrosnja_l100km?: number
  prosecna_potrosnja_kwh100km?: number
}

export interface Kvar {
  naziv: string
  ucestalost: 'retko' | 'povremeno' | 'cesto'
  prosecan_trosak_eur?: number
  opis?: string
}

export interface Izvor {
  naziv: string
  url: string
}

export interface FaqItem {
  pitanje: string
  odgovor: string
}

export interface Slika {
  src: string
  alt: string
}

export interface Car {
  id: string // slug, e.g. "renault-kadjar-2018"
  marka: string
  model: string
  godiste: number
  tip_karoserije: string
  motorizacije: Engine[]
  slike: Slika[]
  ai_sazetak: string
  prednosti: string[]
  mane: string[]
  najcesci_kvarovi: Kvar[]
  prosecna_potrosnja: string
  prosecni_troskovi_odrzavanja: string
  pouzdanost: number // 0-100
  ocena_vlasnika: number // 0-5
  broj_ocena: number
  ponovna_kupovina_procenat: number // 0-100
  najcesce_teme: string[]
  faq: FaqItem[]
  izvori: Izvor[]
  iskustva_100k_km?: string
  popularan?: boolean
  datum_dodavanja: string // ISO date
}

export interface Brand {
  slug: string
  naziv: string
  logo?: string
  broj_modela: number
}
