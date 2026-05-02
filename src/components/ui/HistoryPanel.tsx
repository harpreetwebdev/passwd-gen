'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import type { HistoryEntry, StrengthTier } from '@/types'

const TIER_DOT: Record<StrengthTier, string> = {
  'very-weak': 'text-danger',
  'weak': 'text-warning',
  'fair': 'text-yellow-400',
  'strong': 'text-accent',
  'very-strong': 'text-success',
}

function timeAgo(ts: number): string {
  const diff = (Date.now() - ts) / 1000
  if (diff < 60) return 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`
  return `${Math.floor(diff / 3600)}h ago`
}

interface HistoryPanelProps {
  entries: HistoryEntry[]
  onRemove: (id: string) => void
  onClear: () => void
}

export default function HistoryPanel({ entries, onRemove, onClear }: HistoryPanelProps) {
  const [open, setOpen] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const copyEntry = async (pw: string, id: string) => {
    await navigator.clipboard.writeText(pw).catch(() => {})
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1500)
  }

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true)
      setTimeout(() => setConfirmClear(false), 3000)
      return
    }
    onClear()
    setConfirmClear(false)
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-sans text-text-dim hover:text-text-primary transition-colors bg-surface"
      >
        <div className="flex items-center gap-2">
          <span>Recent Passwords</span>
          {entries.length > 0 && (
            <span className="text-xs bg-border text-muted px-1.5 py-0.5 rounded-full font-mono">
              {entries.length}
            </span>
          )}
        </div>
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          className={cn('transition-transform duration-200', open && 'rotate-180')}
        >
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {open && (
        <div className="px-4 pb-4 pt-3 space-y-3 bg-surface border-t border-border">
          <p className="text-xs text-muted">Session only — cleared when you close this tab</p>

          {entries.length === 0 ? (
            <p className="text-xs text-muted italic">No passwords generated yet</p>
          ) : (
            <>
              <div className="max-h-52 overflow-y-auto space-y-1 rounded border border-border">
                {entries.map(entry => (
                  <div key={entry.id} className="flex items-center gap-2 px-3 py-2 hover:bg-background/50 group">
                    <span className="font-mono text-sm blur-sm hover:blur-none transition-all duration-200 flex-1 truncate cursor-default select-none">
                      {entry.password}
                    </span>
                    <span className="text-xs text-muted shrink-0">{timeAgo(entry.timestamp)}</span>
                    <span className={cn('text-sm shrink-0', TIER_DOT[entry.strength])}>●</span>
                    <button
                      onClick={() => copyEntry(entry.password, entry.id)}
                      aria-label="Copy from history"
                      className="text-muted hover:text-accent transition-colors opacity-0 group-hover:opacity-100 shrink-0"
                    >
                      {copiedId === entry.id ? (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      ) : (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="9" y="9" width="13" height="13" rx="2"/>
                          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                        </svg>
                      )}
                    </button>
                    <button
                      onClick={() => onRemove(entry.id)}
                      aria-label="Remove from history"
                      className="text-muted hover:text-danger transition-colors opacity-0 group-hover:opacity-100 shrink-0"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={handleClear}
                className={cn(
                  'w-full py-1.5 text-xs font-sans rounded border transition-colors',
                  confirmClear
                    ? 'bg-danger/20 text-danger border-danger'
                    : 'border-border text-muted hover:text-danger hover:border-danger'
                )}
              >
                {confirmClear ? 'Confirm Clear' : 'Clear All'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
