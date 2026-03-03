export interface Province {
  id: number
  name: string
}

export interface Regency {
  id: number
  province_id: number
  name: string
}

export interface District {
  id: number
  regency_id: number
  name: string
}

export interface RegionData {
  provinces: Province[]
  regencies: Regency[]
  districts: District[]
}

export interface LoaderData {
  provinces: Province[]
  regencies: Regency[]
  districts: District[]
  filters: {
    province?: string
    regency?: string
    district?: string
  }
  selectedProvince?: Province | null
  selectedRegency?: Regency | null
  selectedDistrict?: District | null
}
