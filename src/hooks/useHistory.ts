'use client'

import { useState, useCallback, useEffect } from 'react'
import type { HistoryEntry } from '@/types'

const STORAGE_KEY = 'passwd-gen-history'
const MAX_ENTRIES = 20

export function useHistory() {
  const [entries, setEntries] = useState<HistoryEntry[]>([])

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY)
      if (raw) setEntries(JSON.parse(raw) as HistoryEntry[])
    } catch {
      // sessionStorage unavailable
    }
  }, [])

  const persist = useCallback((next: HistoryEntry[]) => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // ignore
    }
  }, [])

  const add = useCallback((entry: HistoryEntry) => {
    setEntries(prev => {
      const next = [entry, ...prev].slice(0, MAX_ENTRIES)
      persist(next)
      return next
    })
  }, [persist])

  const remove = useCallback((id: string) => {
    setEntries(prev => {
      const next = prev.filter(e => e.id !== id)
      persist(next)
      return next
    })
  }, [persist])

  const clear = useCallback(() => {
    setEntries([])
    try { sessionStorage.removeItem(STORAGE_KEY) } catch { /* ignore */ }
  }, [])

  return { entries, add, remove, clear }
}
