'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import type { StrengthTier } from '@/types'

interface PasswordDisplayProps {
  password: string
  isBlurred: boolean
  onToggleBlur: () => void
  onCopy: () => void
  onRegenerate: () => void
  copied: boolean
  isSpinning: boolean
  strength: StrengthTier | null
}

function colorChar(char: string, index: number): string {
  if (/[A-Z]/.test(char)) return 'text-accent'
  if (/[a-z]/.test(char)) return 'text-text-primary'
  if (/[0-9]/.test(char)) return 'text-warning'
  return 'text-[#ff79c6]'
}

export default function PasswordDisplay({
  password, isBlurred, onToggleBlur, onCopy, onRegenerate, copied, isSpinning, strength
}: PasswordDisplayProps) {
  const [flash, setFlash] = useState(false)
  const [prevPw, setPrevPw] = useState('')

  useEffect(() => {
    if (password && password !== prevPw) {
      setPrevPw(password)
      setFlash(true)
      const t = setTimeout(() => setFlash(false), 300)
      return () => clearTimeout(t)
    }
  }, [password, prevPw])

  return (
    <div className="relative bg-background border border-border rounded-lg p-4 group">
      {/* Action buttons */}
      <div className="absolute top-3 right-3 flex items-center gap-2">
        {/* Eye toggle */}
        <button
          onClick={onToggleBlur}
          aria-label={isBlurred ? 'Show password' : 'Hide password'}
          className="p-1.5 text-muted hover:text-text-primary transition-colors rounded"
        >
          {isBlurred ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
              <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
              <line x1="1" y1="1" x2="23" y2="23"/>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          )}
        </button>

        {/* Copy button */}
        <button
          onClick={onCopy}
          aria-label={copied ? 'Copied!' : 'Copy password'}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-sans transition-all duration-200
            border border-border hover:border-accent hover:text-accent text-muted"
        >
          {copied ? (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-[check-pop_0.2s_ease-out]">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>Copied!</span>
            </>
          ) : (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
              </svg>
              <span>Copy</span>
            </>
          )}
        </button>

        {/* Regenerate button */}
        <button
          onClick={onRegenerate}
          aria-label="Regenerate password"
          className="p-1.5 text-muted hover:text-accent transition-colors rounded"
        >
          <svg
            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            className={cn(isSpinning && 'animate-[spin-once_0.4s_ease-out]')}
          >
            <polyline points="23 4 23 10 17 10"/>
            <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
          </svg>
        </button>
      </div>

      {/* Password text */}
      <div
        aria-live="polite"
        aria-atomic="true"
        aria-label={password ? `Generated password: ${isBlurred ? 'hidden' : password}` : 'No password generated'}
        className={cn(
          'font-mono text-xl tracking-wider leading-relaxed pr-32 min-h-[2.5rem] flex items-center flex-wrap',
          'transition-all duration-300',
          isBlurred && 'blur-sm select-none',
          flash && 'animate-[pulse-flash_0.3s_ease-out]'
        )}
      >
        {password ? (
          password.split('').map((char, i) => (
            <span key={i} className={colorChar(char, i)}>{char}</span>
          ))
        ) : (
          <span className="text-muted animate-[blink_1s_infinite]">█</span>
        )}
      </div>

      {/* Char count badge */}
      {password && (
        <div className="mt-2 text-xs text-muted font-mono">
          {password.length} characters
        </div>
      )}
    </div>
  )
}
