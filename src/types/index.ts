export interface CountryData {
  name: string
  code: string
  agreement: number
  culturalContext: string
  reasoning: string
  coordinates: [number, number]
}

export interface AnalysisResult {
  claim: string
  globalTruthIndex: number
  countries: CountryData[]
  summary: string
  timestamp: string
}

export interface ClaimFormData {
  claim: string
  category?: string
}
