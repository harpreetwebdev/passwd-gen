'use client'

import { useState } from 'react'
import { generatePassword } from '@/lib/crypto'
import { analyzePassword } from '@/lib/strength'
import { cn } from '@/lib/utils'
import type { GeneratorConfig, StrengthTier } from '@/types'

const TIER_DOT: Record<StrengthTier, string> = {
  'very-weak': 'text-danger',
  'weak': 'text-warning',
  'fair': 'text-yellow-400',
  'strong': 'text-accent',
  'very-strong': 'text-success',
}

interface BulkEntry {
  pw: string
  tier: StrengthTier
}

interface BulkGeneratorProps {
  config: GeneratorConfig
}

export default function BulkGenerator({ config }: BulkGeneratorProps) {
  const [open, setOpen] = useState(false)
  const [count, setCount] = useState(10)
  const [results, setResults] = useState<BulkEntry[]>([])
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const generate = () => {
    const list: BulkEntry[] = Array.from({ length: count }, () => {
      const pw = generatePassword(config)
      const { tier } = analyzePassword(pw)
      return { pw, tier }
    })
    setResults(list)
  }

  const copyOne = async (pw: string, i: number) => {
    await navigator.clipboard.writeText(pw).catch(() => {})
    setCopiedIndex(i)
    setTimeout(() => setCopiedIndex(null), 1500)
  }

  const copyAll = async () => {
    const text = results.map(r => r.pw).join('\n')
    await navigator.clipboard.writeText(text).catch(() => {})
  }

  const download = () => {
    const text = results.map(r => r.pw).join('\n')
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'passwords.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-sans text-text-dim hover:text-text-primary transition-colors bg-surface"
      >
        <span>Bulk Generate</span>
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          className={cn('transition-transform duration-200', open && 'rotate-180')}
        >
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {open && (
        <div className="px-4 pb-4 pt-3 space-y-3 bg-surface border-t border-border">
          <div className="flex items-center gap-3">
            <label className="text-xs text-muted font-sans shrink-0">Count</label>
            <input
              type="number"
              min={1}
              max={50}
              value={count}
              onChange={e => setCount(Math.min(50, Math.max(1, Number(e.target.value))))}
              className="w-20 bg-background border border-border rounded px-2 py-1 text-sm font-mono text-text-primary focus:outline-none focus:border-accent"
            />
            <button
              onClick={generate}
              className="px-4 py-1.5 bg-accent text-background text-sm font-sans font-semibold rounded hover:bg-accent-dim transition-colors"
            >
              Generate
            </button>
          </div>

          {results.length > 0 && (
            <>
              <div className="max-h-64 overflow-y-auto space-y-1 rounded border border-border">
                {results.map((r, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-1.5 hover:bg-background/50 group">
                    <span className="text-xs text-muted font-mono w-6 shrink-0">{i + 1}</span>
                    <span className="font-mono text-sm text-text-primary truncate flex-1">{r.pw}</span>
                    <span className={cn('text-base shrink-0', TIER_DOT[r.tier])}>●</span>
                    <button
                      onClick={() => copyOne(r.pw, i)}
                      aria-label={`Copy password ${i + 1}`}
                      className="text-muted hover:text-accent transition-colors opacity-0 group-hover:opacity-100 shrink-0"
                    >
                      {copiedIndex === i ? (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      ) : (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="9" y="9" width="13" height="13" rx="2"/>
                          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                        </svg>
                      )}
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={copyAll}
                  className="flex-1 py-1.5 text-xs font-sans border border-border rounded text-muted hover:text-accent hover:border-accent transition-colors"
                >
                  Copy All
                </button>
                <button
                  onClick={download}
                  className="flex-1 py-1.5 text-xs font-sans border border-border rounded text-muted hover:text-accent hover:border-accent transition-colors"
                >
                  Download .txt
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
