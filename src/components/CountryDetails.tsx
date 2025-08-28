import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card'
import { CountryData } from '../types'
import { getAgreementColor, getAgreementLabel } from '../lib/utils'
import { MapPin, Users, Lightbulb, MessageSquare } from 'lucide-react'

interface CountryDetailsProps {
  country: CountryData | null
}

export const CountryDetails: React.FC<CountryDetailsProps> = ({ country }) => {
  if (!country) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-primary" />
            <span>Country Details</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Select a country on the map to view detailed analysis</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MapPin className="w-5 h-5 text-primary" />
          <span>{country.name}</span>
          <span className="text-sm font-normal text-muted-foreground">
            ({country.code})
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Agreement Score */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Agreement Level</span>
            <span className="text-sm text-muted-foreground">
              {getAgreementLabel(country.agreement)}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="h-3 rounded-full transition-all duration-300"
              style={{
                width: `${country.agreement * 100}%`,
                backgroundColor: getAgreementColor(country.agreement)
              }}
            />
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold" style={{ color: getAgreementColor(country.agreement) }}>
              {(country.agreement * 100).toFixed(0)}%
            </span>
          </div>
        </div>

        {/* Cultural Context */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Cultural Context</span>
          </div>
          <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
            {country.culturalContext}
          </p>
        </div>

        {/* Reasoning */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Lightbulb className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Why This Opinion?</span>
          </div>
          <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
            {country.reasoning}
          </p>
        </div>

        {/* Coordinates */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Location</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Latitude: {country.coordinates[0].toFixed(4)}, Longitude: {country.coordinates[1].toFixed(4)}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
