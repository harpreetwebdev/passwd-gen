'use client'

import { useMemo } from 'react'
import { analyzePassword } from '@/lib/strength'
import type { StrengthResult } from '@/types'

export function useStrengthAnalyzer(password: string): StrengthResult | null {
  return useMemo(() => {
    if (!password) return null
    return analyzePassword(password)
  }, [password])
}
