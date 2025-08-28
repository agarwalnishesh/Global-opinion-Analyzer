import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card'
import { CountryData } from '../types'
import { getAgreementColor, getAgreementLabel } from '../lib/utils'

interface WorldMapProps {
  countries: CountryData[]
  selectedCountry: CountryData | null
  onCountrySelect: (country: CountryData) => void
}

export const WorldMap: React.FC<WorldMapProps> = ({ 
  countries, 
  selectedCountry, 
  onCountrySelect 
}) => {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    // Initialize map
    const map = L.map(mapRef.current).setView([20, 0], 2)
    mapInstanceRef.current = map

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map)

    // Add countries data
    countries.forEach(country => {
      const marker = L.circleMarker(country.coordinates, {
        radius: 8,
        fillColor: getAgreementColor(country.agreement),
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
      })

      marker.bindPopup(`
        <div class="p-2">
          <h3 class="font-bold text-lg">${country.name}</h3>
          <p class="text-sm text-gray-600">Agreement: ${(country.agreement * 100).toFixed(0)}%</p>
          <p class="text-sm text-gray-600">${getAgreementLabel(country.agreement)}</p>
        </div>
      `)

      marker.on('click', () => {
        onCountrySelect(country)
      })

      marker.addTo(map)
    })

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [countries, onCountrySelect])

  useEffect(() => {
    if (mapInstanceRef.current && selectedCountry) {
      mapInstanceRef.current.setView(selectedCountry.coordinates, 4)
    }
  }, [selectedCountry])

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>🌍 Global Opinion Map</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="h-96 w-full rounded-lg overflow-hidden border" ref={mapRef} />
          <div className="flex items-center justify-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Strongly Agree (80%+)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span>Agree (60-79%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span>Neutral (40-59%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span>Disagree (0-39%)</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
