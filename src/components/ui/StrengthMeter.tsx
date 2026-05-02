'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import type { StrengthResult, StrengthTier } from '@/types'

const TIER_CONFIG: Record<StrengthTier, { label: string; color: string; segments: number }> = {
  'very-weak': { label: 'VERY WEAK', color: 'bg-danger', segments: 1 },
  'weak':      { label: 'WEAK',      color: 'bg-warning', segments: 2 },
  'fair':      { label: 'FAIR',      color: 'bg-yellow-400', segments: 3 },
  'strong':    { label: 'STRONG',    color: 'bg-accent', segments: 4 },
  'very-strong': { label: 'VERY STRONG', color: 'bg-success', segments: 5 },
}

const TIER_TEXT: Record<StrengthTier, string> = {
  'very-weak': 'text-danger',
  'weak': 'text-warning',
  'fair': 'text-yellow-400',
  'strong': 'text-accent',
  'very-strong': 'text-success',
}

interface StrengthMeterProps {
  result: StrengthResult | null
}

export default function StrengthMeter({ result }: StrengthMeterProps) {
  const [filled, setFilled] = useState(0)

  useEffect(() => {
    setFilled(0)
    if (!result) return
    const t = setTimeout(() => setFilled(result.score + 1), 50)
    return () => clearTimeout(t)
  }, [result])

  if (!result) {
    return (
      <div className="space-y-2">
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex-1 h-2 rounded-sm bg-border" />
          ))}
        </div>
      </div>
    )
  }

  const cfg = TIER_CONFIG[result.tier]

  return (
    <div
      className="space-y-3"
      role="meter"
      aria-valuenow={result.score}
      aria-valuemin={0}
      aria-valuemax={4}
      aria-label={`Password strength: ${cfg.label}`}
    >
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'flex-1 h-2 rounded-sm transition-colors duration-300',
              i < filled ? cfg.color : 'bg-border'
            )}
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-xs">
        <span className={cn('font-mono font-bold tracking-widest', TIER_TEXT[result.tier])}>
          {cfg.label}
        </span>
        <div className="flex items-center gap-3 text-text-dim font-mono">
          <span>~{result.entropyBits} bits</span>
          <span className="text-muted">·</span>
          <span>{result.crackTimeLabel}</span>
        </div>
      </div>

      {result.patterns.length > 0 && (
        <ul className="space-y-1">
          {result.patterns.map((p, i) => (
            <li key={i} className="text-xs text-warning flex items-center gap-1.5">
              <span>⚠</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
