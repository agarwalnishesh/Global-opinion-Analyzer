import React, { useState } from 'react'
import { ClaimForm } from './components/ClaimForm'
import { WorldMap } from './components/WorldMap'
import { GlobalTruthIndex } from './components/GlobalTruthIndex'
import { CountryDetails } from './components/CountryDetails'
import { AnalysisResult, CountryData, ClaimFormData } from './types'
import { MockAnalysisService } from './services/analysisService'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/Card'
import { Button } from './components/ui/Button'
import { ArrowLeft, BarChart3, Globe, MapPin } from 'lucide-react'

function App() {
  const [isLoading, setIsLoading] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null)
  const [viewMode, setViewMode] = useState<'form' | 'results'>('form')

  const handleSubmit = async (data: ClaimFormData) => {
    setIsLoading(true)
    try {
      const result = await MockAnalysisService.analyzeClaim(data.claim)
      setAnalysisResult(result)
      setViewMode('results')
      setSelectedCountry(null)
    } catch (error) {
      console.error('Analysis failed:', error)
      alert('Analysis failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleNewAnalysis = () => {
    setViewMode('form')
    setAnalysisResult(null)
    setSelectedCountry(null)
  }

  const handleCountrySelect = (country: CountryData) => {
    setSelectedCountry(country)
  }

  if (viewMode === 'form') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              🌍 Global Opinion Analyzer
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover how the world thinks about any claim, statement, or idea. 
              Our AI-powered analysis reveals fascinating cultural differences and global consensus patterns.
            </p>
          </div>
          
          <ClaimForm onSubmit={handleSubmit} isLoading={isLoading} />
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="text-center p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">192 Countries</h3>
              <p className="text-sm text-gray-600">Comprehensive global coverage</p>
            </Card>
            
            <Card className="text-center p-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Cultural Context</h3>
              <p className="text-sm text-gray-600">Understand local perspectives</p>
            </Card>
            
            <Card className="text-center p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Interactive Map</h3>
              <p className="text-sm text-gray-600">Visualize global opinions</p>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  if (!analysisResult) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="outline"
            onClick={handleNewAnalysis}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>New Analysis</span>
          </Button>
          
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">Analysis Results</h1>
            <p className="text-gray-600">Claim: "{analysisResult.claim}"</p>
          </div>
          
          <div className="w-24"></div> {/* Spacer for centering */}
        </div>

        {/* Global Truth Index */}
        <div className="mb-6">
          <GlobalTruthIndex
            globalTruthIndex={analysisResult.globalTruthIndex}
            totalCountries={analysisResult.countries.length}
            claim={analysisResult.claim}
          />
        </div>

        {/* Summary */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span>📊 Global Summary</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed">{analysisResult.summary}</p>
          </CardContent>
        </Card>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* World Map */}
          <div className="lg:col-span-2">
            <WorldMap
              countries={analysisResult.countries}
              selectedCountry={selectedCountry}
              onCountrySelect={handleCountrySelect}
            />
          </div>

          {/* Country Details */}
          <div>
            <CountryDetails country={selectedCountry} />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Analysis completed at {new Date(analysisResult.timestamp).toLocaleString()}</p>
          <p className="mt-2">
            💡 <strong>Tip:</strong> Click on countries on the map to see detailed analysis and cultural context
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
