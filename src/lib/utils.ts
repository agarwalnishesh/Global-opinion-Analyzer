import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateGlobalTruthIndex(agreements: number[]): number {
  if (agreements.length === 0) return 0
  const avgAgreement = agreements.reduce((sum, val) => sum + val, 0) / agreements.length
  return Math.round(avgAgreement * 100) / 100
}

export function getAgreementColor(agreement: number): string {
  if (agreement >= 0.8) return '#10b981' // green
  if (agreement >= 0.6) return '#f59e0b' // yellow
  if (agreement >= 0.4) return '#f97316' // orange
  return '#ef4444' // red
}

export function getAgreementLabel(agreement: number): string {
  if (agreement >= 0.8) return 'Strongly Agree'
  if (agreement >= 0.6) return 'Agree'
  if (agreement >= 0.4) return 'Neutral'
  if (agreement >= 0.2) return 'Disagree'
  return 'Strongly Disagree'
}
