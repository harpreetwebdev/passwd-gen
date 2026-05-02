'use client'

import { useState } from 'react'
import { analyzePassword } from '@/lib/strength'
import StrengthMeter from '@/components/ui/StrengthMeter'
import { cn } from '@/lib/utils'

function countChars(pw: string) {
  return {
    uppercase: (pw.match(/[A-Z]/g) || []).length,
    lowercase: (pw.match(/[a-z]/g) || []).length,
    numbers: (pw.match(/[0-9]/g) || []).length,
    symbols: (pw.match(/[^A-Za-z0-9]/g) || []).length,
  }
}

export default function AnalyzerTab() {
  const [input, setInput] = useState('')
  const [isBlurred, setIsBlurred] = useState(false)

  const result = input ? analyzePassword(input) : null
  const chars = countChars(input)

  const statCards = [
    { label: 'Uppercase', value: chars.uppercase },
    { label: 'Lowercase', value: chars.lowercase },
    { label: 'Numbers', value: chars.numbers },
    { label: 'Symbols', value: chars.symbols },
  ]

  return (
    <div className="space-y-4">
      <div className="relative">
        <input
          type={isBlurred ? 'password' : 'text'}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Paste a password to analyze..."
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          className="w-full bg-background border border-border rounded-lg px-4 py-3 pr-24 font-mono text-sm text-text-primary placeholder-muted focus:outline-none focus:border-accent transition-colors"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
          <button
            onClick={() => setIsBlurred(b => !b)}
            aria-label={isBlurred ? 'Show input' : 'Hide input'}
            className="text-muted hover:text-text-primary transition-colors p-1"
          >
            {isBlurred ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            )}
          </button>
          {input && (
            <span className="text-xs text-muted font-mono">{input.length}</span>
          )}
        </div>
      </div>

      {result && (
        <>
          <StrengthMeter result={result} />

          <div className="grid grid-cols-2 gap-2">
            {statCards.map(card => (
              <div key={card.label} className="bg-background border border-border rounded-lg p-3">
                <div className="text-xs text-muted font-sans mb-1">{card.label}</div>
                <div className="text-2xl font-mono font-bold text-accent">{card.value}</div>
              </div>
            ))}
          </div>

          {result.patterns.length > 0 && (
            <div>
              <p className="text-xs font-sans text-muted mb-2">Detected Patterns</p>
              <ul className="space-y-1">
                {result.patterns.map((p, i) => (
                  <li key={i} className="text-xs text-warning flex items-center gap-1.5">
                    <span>⚠</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.suggestions.length > 0 && (
            <div>
              <p className="text-xs font-sans text-muted mb-2">Suggestions</p>
              <ul className="space-y-1.5">
                {result.suggestions.map((s, i) => (
                  <li key={i} className="text-xs text-text-dim flex items-start gap-1.5">
                    <span className="text-accent shrink-0 mt-0.5">→</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  )
}
