'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { WORDLIST } from '@/lib/wordlist'
import { pickRandom, getSecureRandom } from '@/lib/crypto'
import { DEFAULT_PASSPHRASE_CONFIG } from '@/lib/constants'
import type { PassphraseConfig } from '@/types'

const SUFFIX_SYMBOLS = '!@#$%&*'

export function usePassphrase() {
  const [config, setConfig] = useState<PassphraseConfig>(DEFAULT_PASSPHRASE_CONFIG as PassphraseConfig)
  const [phrase, setPhrase] = useState('')
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isMounted = useRef(false)

  const generate = useCallback((cfg?: PassphraseConfig) => {
    const active = cfg ?? config
    const sep = active.separator === 'custom' ? active.customSeparator : active.separator

    const words: string[] = Array.from({ length: active.wordCount }, () => {
      const word = pickRandom(WORDLIST)
      return active.capitalizeWords ? word.charAt(0).toUpperCase() + word.slice(1) : word
    })

    let result = words.join(sep)
    if (active.addNumberSuffix) result += getSecureRandom(100).toString().padStart(2, '0')
    if (active.addSymbolSuffix) result += SUFFIX_SYMBOLS[getSecureRandom(SUFFIX_SYMBOLS.length)]

    setPhrase(result)
    return result
  }, [config])

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true
      generate()
    }
  }, [generate])

  useEffect(() => {
    if (!isMounted.current) return
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => generate(config), 300)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config])

  return { phrase, config, setConfig, generate: () => generate() }
}
