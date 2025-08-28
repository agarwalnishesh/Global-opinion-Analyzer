import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card'
import { TrendingUp, Globe, Users, Target } from 'lucide-react'

interface GlobalTruthIndexProps {
  globalTruthIndex: number
  totalCountries: number
  claim: string
}

export const GlobalTruthIndex: React.FC<GlobalTruthIndexProps> = ({
  globalTruthIndex,
  totalCountries,
  claim
}) => {
  const getIndexColor = (index: number) => {
    if (index >= 0.8) return 'text-green-600'
    if (index >= 0.6) return 'text-yellow-600'
    if (index >= 0.4) return 'text-orange-600'
    return 'text-red-600'
  }

  const getIndexLabel = (index: number) => {
    if (index >= 0.8) return 'High Global Consensus'
    if (index >= 0.6) return 'Moderate Agreement'
    if (index >= 0.4) return 'Mixed Opinions'
    return 'High Disagreement'
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center space-x-2">
            <Target className="w-5 h-5 text-primary" />
            <span>Global Truth Index</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <div className={`text-4xl font-bold ${getIndexColor(globalTruthIndex)}`}>
              {(globalTruthIndex * 100).toFixed(0)}%
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {getIndexLabel(globalTruthIndex)}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center space-x-2">
            <Globe className="w-5 h-5 text-primary" />
            <span>Countries Analyzed</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary">
              {totalCountries}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Global Coverage
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <span>Consensus Level</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary">
              {globalTruthIndex >= 0.8 ? 'High' : globalTruthIndex >= 0.6 ? 'Medium' : globalTruthIndex >= 0.4 ? 'Low' : 'Very Low'}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Agreement Level
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
