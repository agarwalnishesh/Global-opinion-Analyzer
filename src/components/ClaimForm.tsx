import React, { useState } from 'react'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card'
import { Globe, Send } from 'lucide-react'
import { ClaimFormData } from '../types'

interface ClaimFormProps {
  onSubmit: (data: ClaimFormData) => void
  isLoading?: boolean
}

export const ClaimForm: React.FC<ClaimFormProps> = ({ onSubmit, isLoading = false }) => {
  const [claim, setClaim] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (claim.trim()) {
      onSubmit({ claim: claim.trim() })
      setClaim('')
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <Globe className="w-6 h-6 text-primary" />
        </div>
        <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
          What Does The World Think?
        </CardTitle>
        <CardDescription className="text-lg">
          Enter any claim or statement to see how it would be received across 192 countries worldwide
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="claim" className="text-sm font-medium">
              Your Claim or Statement
            </label>
            <Input
              id="claim"
              placeholder="e.g., 'Climate change is the biggest threat to humanity' or 'Social media has improved human communication'"
              value={claim}
              onChange={(e) => setClaim(e.target.value)}
              className="h-20 text-base"
              disabled={isLoading}
              required
            />
          </div>
          <Button 
            type="submit" 
            className="w-full h-12 text-base font-semibold"
            disabled={isLoading || !claim.trim()}
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Analyzing...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Send className="w-4 h-4" />
                <span>Analyze Global Opinion</span>
              </div>
            )}
          </Button>
        </form>
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground text-center">
            💡 <strong>Tip:</strong> Try claims about politics, culture, technology, or social issues to see fascinating global differences!
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
