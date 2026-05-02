'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { generatePassword } from '@/lib/crypto'
import { DEFAULT_CONFIG } from '@/lib/constants'
import type { GeneratorConfig } from '@/types'

export function usePasswordGenerator() {
  const [config, setConfig] = useState<GeneratorConfig>(DEFAULT_CONFIG as GeneratorConfig)
  const [password, setPassword] = useState('')
  const [isSpinning, setIsSpinning] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const spinTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isMounted = useRef(false)

  const generate = useCallback((cfg?: GeneratorConfig) => {
    const activeConfig = cfg ?? config
    const next = generatePassword(activeConfig)
    setPassword(next)
    setIsSpinning(true)
    if (spinTimerRef.current) clearTimeout(spinTimerRef.current)
    spinTimerRef.current = setTimeout(() => setIsSpinning(false), 400)
    return next
  }, [config])

  // Auto-generate on mount
  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true
      generate()
    }
  }, [generate])

  // Re-generate (debounced) when config changes
  useEffect(() => {
    if (!isMounted.current) return
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      generate(config)
    }, 300)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config])

  return { password, config, setConfig, generate: () => generate(), isSpinning }
}
