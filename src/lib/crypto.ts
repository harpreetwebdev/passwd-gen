'use client'

import { UPPERCASE, LOWERCASE, NUMBERS, SYMBOLS, EXTENDED, AMBIGUOUS } from './constants'
import type { GeneratorConfig } from '@/types'

export function getSecureRandom(max: number): number {
  const array = new Uint32Array(1)
  const limit = Math.floor(0x100000000 / max) * max
  let value: number
  do {
    crypto.getRandomValues(array)
    value = array[0]
  } while (value >= limit)
  return value % max
}

export function pickRandom<T>(arr: T[]): T {
  return arr[getSecureRandom(arr.length)]
}

export function shuffleSecure<T>(arr: T[]): T[] {
  const result = [...arr]
  for (let i = result.length - 1; i > 0; i--) {
    const j = getSecureRandom(i + 1)
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function generatePassword(config: GeneratorConfig): string {
  const { length, charset, customChars, enforceRules } = config

  let pool = ''
  if (charset.uppercase) pool += UPPERCASE
  if (charset.lowercase) pool += LOWERCASE
  if (charset.numbers) pool += NUMBERS
  if (charset.symbols) pool += SYMBOLS
  if (charset.extendedSymbols) pool += EXTENDED
  if (customChars) pool += customChars

  if (charset.excludeAmbiguous) {
    pool = pool.split('').filter(c => !AMBIGUOUS.includes(c)).join('')
  }

  if (pool.length === 0) pool = LOWERCASE

  if (!enforceRules) {
    return Array.from({ length }, () => pool[getSecureRandom(pool.length)]).join('')
  }

  const guaranteed: string[] = []

  const getPool = (base: string) => {
    let p = base
    if (charset.excludeAmbiguous) {
      p = p.split('').filter(c => !AMBIGUOUS.includes(c)).join('')
    }
    return p || base
  }

  if (charset.uppercase && getPool(UPPERCASE).length > 0) {
    guaranteed.push(pickRandom(getPool(UPPERCASE).split('')))
  }
  if (charset.lowercase && getPool(LOWERCASE).length > 0) {
    guaranteed.push(pickRandom(getPool(LOWERCASE).split('')))
  }
  if (charset.numbers && getPool(NUMBERS).length > 0) {
    guaranteed.push(pickRandom(getPool(NUMBERS).split('')))
  }
  if (charset.symbols && SYMBOLS.length > 0) {
    guaranteed.push(pickRandom(SYMBOLS.split('')))
  }
  if (charset.extendedSymbols && EXTENDED.length > 0) {
    guaranteed.push(pickRandom(EXTENDED.split('')))
  }

  const remaining = Math.max(0, length - guaranteed.length)
  const fill = Array.from({ length: remaining }, () => pool[getSecureRandom(pool.length)])

  return shuffleSecure([...guaranteed, ...fill]).join('')
}
