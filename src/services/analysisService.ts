import { AnalysisResult, CountryData } from '../types'
import { countriesData } from '../data/countries'
import { calculateGlobalTruthIndex } from '../lib/utils'

// Mock analysis service that simulates AI-powered global opinion analysis
export class MockAnalysisService {
  static async analyzeClaim(claim: string): Promise<AnalysisResult> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Generate mock country data based on the claim
    const countries: CountryData[] = countriesData.map(country => {
      // Generate realistic agreement scores based on claim content
      const baseAgreement = this.generateBaseAgreement(claim, country.name)
      const culturalContext = this.generateCulturalContext(claim, country.name)
      const reasoning = this.generateReasoning(claim, country.name, baseAgreement)

      return {
        name: country.name,
        code: country.code,
        agreement: baseAgreement,
        culturalContext,
        reasoning,
        coordinates: country.coordinates
      }
    })

    const globalTruthIndex = calculateGlobalTruthIndex(countries.map(c => c.agreement))
    const summary = this.generateSummary(claim, globalTruthIndex, countries)

    return {
      claim,
      globalTruthIndex,
      countries,
      summary,
      timestamp: new Date().toISOString()
    }
  }

  private static generateBaseAgreement(claim: string, countryName: string): number {
    // Generate realistic agreement scores based on claim content and country
    const claimLower = claim.toLowerCase()
    
    // Base score influenced by claim content
    let baseScore = 0.5
    
    if (claimLower.includes('climate') || claimLower.includes('environment')) {
      baseScore = 0.7 // Generally higher agreement on climate issues
    } else if (claimLower.includes('social media') || claimLower.includes('technology')) {
      baseScore = 0.6 // Mixed opinions on tech
    } else if (claimLower.includes('democracy') || claimLower.includes('freedom')) {
      baseScore = 0.8 // High agreement on democratic values
    } else if (claimLower.includes('capitalism') || claimLower.includes('economy')) {
      baseScore = 0.4 // More polarized
    }

    // Add country-specific variations
    const countryVariations: { [key: string]: number } = {
      'United States': 0.1,
      'United Kingdom': 0.05,
      'Germany': 0.08,
      'France': -0.05,
      'Japan': 0.12,
      'China': -0.15,
      'India': 0.08,
      'Brazil': 0.06,
      'Russia': -0.2,
      'Australia': 0.1,
      'Canada': 0.08,
      'Mexico': 0.04,
      'South Africa': 0.02,
      'Egypt': -0.08,
      'Nigeria': 0.05
    }

    const variation = countryVariations[countryName] || 0
    let finalScore = baseScore + variation + (Math.random() - 0.5) * 0.2

    // Clamp between 0 and 1
    return Math.max(0, Math.min(1, finalScore))
  }

  private static generateCulturalContext(claim: string, countryName: string): string {
    const contexts = {
      'United States': 'Individualistic culture with strong emphasis on personal freedoms and market-driven solutions.',
      'United Kingdom': 'Tradition-rich society balancing historical values with modern progressive ideals.',
      'Germany': 'Collectivist approach emphasizing social responsibility and environmental consciousness.',
      'France': 'Strong cultural identity with emphasis on social welfare and intellectual discourse.',
      'Japan': 'Harmony-focused society valuing consensus and technological advancement.',
      'China': 'Collectivist culture emphasizing social stability and economic development.',
      'India': 'Diverse cultural landscape balancing traditional values with rapid modernization.',
      'Brazil': 'Vibrant multicultural society with strong social movements and environmental awareness.',
      'Russia': 'Strong state tradition with emphasis on national sovereignty and stability.',
      'Australia': 'Progressive multicultural society with strong environmental consciousness.',
      'Canada': 'Inclusive multicultural society emphasizing diversity and social welfare.',
      'Mexico': 'Rich cultural heritage balancing tradition with modernization and social progress.',
      'South Africa': 'Post-apartheid society working toward reconciliation and social justice.',
      'Egypt': 'Ancient civilization balancing tradition with modern challenges and regional dynamics.',
      'Nigeria': 'Diverse African nation with strong cultural heritage and economic potential.'
    }

    return contexts[countryName] || 'Cultural context varies based on local traditions and modern influences.'
  }

  private static generateReasoning(claim: string, countryName: string, agreement: number): string {
    const claimLower = claim.toLowerCase()
    
    if (claimLower.includes('climate')) {
      if (agreement > 0.7) {
        return 'Strong recognition of environmental challenges and commitment to sustainability initiatives.'
      } else if (agreement > 0.5) {
        return 'Acknowledgment of environmental issues but varying approaches to solutions based on economic priorities.'
      } else {
        return 'Economic development priorities often take precedence over environmental concerns in policy decisions.'
      }
    } else if (claimLower.includes('social media')) {
      if (agreement > 0.7) {
        return 'Positive experience with social media platforms enhancing connectivity and information sharing.'
      } else if (agreement > 0.5) {
        return 'Mixed views on social media impact, recognizing both benefits and concerns about privacy and misinformation.'
      } else {
        return 'Concerns about social media's negative effects on society, mental health, and political discourse.'
      }
    } else if (claimLower.includes('democracy')) {
      if (agreement > 0.7) {
        return 'Strong democratic traditions and values deeply embedded in national identity and institutions.'
      } else if (agreement > 0.5) {
        return 'Support for democratic principles while acknowledging challenges in implementation and representation.'
      } else {
        return 'Different governance models preferred based on cultural and historical experiences.'
      }
    } else {
      return 'Opinion shaped by local cultural values, historical experiences, and current socio-economic conditions.'
    }
  }

  private static generateSummary(claim: string, globalTruthIndex: number, countries: CountryData[]): string {
    const highAgreement = countries.filter(c => c.agreement > 0.7).length
    const lowAgreement = countries.filter(c => c.agreement < 0.3).length
    
    if (globalTruthIndex > 0.7) {
      return `This claim enjoys strong global consensus with ${highAgreement} countries showing high agreement. The widespread support suggests this is a universally recognized truth across diverse cultural contexts.`
    } else if (globalTruthIndex > 0.5) {
      return `This claim shows moderate global agreement with mixed opinions across regions. ${highAgreement} countries strongly agree while ${lowAgreement} countries disagree, indicating cultural and contextual factors significantly influence perspectives.`
    } else {
      return `This claim reveals significant global disagreement with ${lowAgreement} countries showing strong disagreement. The polarized views suggest this topic is highly sensitive to cultural, political, and economic contexts.`
    }
  }
}
