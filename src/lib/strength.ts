import type { StrengthResult, StrengthTier } from '@/types'

const KEYBOARD_ROWS = [
  'qwertyuiop', 'asdfghjkl', 'zxcvbnm',
  'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM',
]

function hasSequentialChars(password: string): { letters: boolean; numbers: boolean; keyboard: boolean } {
  const lower = password.toLowerCase()
  let letters = false
  let numbers = false
  let keyboard = false

  for (let i = 0; i < lower.length - 2; i++) {
    const a = lower.charCodeAt(i)
    const b = lower.charCodeAt(i + 1)
    const c = lower.charCodeAt(i + 2)
    if (b === a + 1 && c === b + 1) {
      if (lower[i] >= 'a' && lower[i] <= 'z') letters = true
      if (lower[i] >= '0' && lower[i] <= '9') numbers = true
    }
    if (b === a - 1 && c === b - 1) {
      if (lower[i] >= 'a' && lower[i] <= 'z') letters = true
      if (lower[i] >= '0' && lower[i] <= '9') numbers = true
    }
  }

  for (const row of KEYBOARD_ROWS) {
    for (let i = 0; i <= row.length - 3; i++) {
      const seq = row.slice(i, i + 3)
      if (lower.includes(seq.toLowerCase())) {
        keyboard = true
        break
      }
    }
    if (keyboard) break
  }

  return { letters, numbers, keyboard }
}

function calcCharsetSize(password: string): number {
  let size = 0
  if (/[A-Z]/.test(password)) size += 26
  if (/[a-z]/.test(password)) size += 26
  if (/[0-9]/.test(password)) size += 10
  if (/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) size += 28
  if (/[€£¥©®™°±×÷]/.test(password)) size += 10
  return size || 26
}

function calcEntropy(password: string): number {
  const charsetSize = calcCharsetSize(password)
  return Math.log2(Math.pow(charsetSize, password.length))
}

function crackTimeLabel(entropyBits: number): string {
  if (entropyBits < 20) return 'Instantly cracked'
  if (entropyBits < 40) return 'Less than an hour'
  if (entropyBits < 60) return 'Days to months'
  if (entropyBits < 80) return 'Years'
  if (entropyBits < 100) return 'Centuries'
  return 'Longer than the age of the universe'
}

function tierFromScore(score: number): StrengthTier {
  if (score <= 0) return 'very-weak'
  if (score < 1.5) return 'weak'
  if (score < 2.5) return 'fair'
  if (score < 3.5) return 'strong'
  return 'very-strong'
}

export function analyzePassword(password: string): StrengthResult {
  if (!password) {
    return {
      score: 0,
      tier: 'very-weak',
      entropyBits: 0,
      crackTimeLabel: 'Instantly cracked',
      patterns: [],
      suggestions: [],
    }
  }

  const entropyBits = calcEntropy(password)
  const patterns: string[] = []
  const suggestions: string[] = []

  let score = 0
  if (entropyBits >= 128) score = 4
  else if (entropyBits >= 80) score = 3
  else if (entropyBits >= 60) score = 2
  else if (entropyBits >= 40) score = 1
  else score = 0

  if (password.length > 20) score += 0.5
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 0.3
  if (/[0-9]/.test(password) && /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) score += 0.3

  const seq = hasSequentialChars(password)
  if (seq.letters) {
    score -= 1.0
    patterns.push('Contains sequential letters (e.g. abc)')
    suggestions.push('Avoid sequential letter patterns like "abc" or "xyz"')
  }
  if (seq.numbers) {
    score -= 1.0
    patterns.push('Contains sequential numbers (e.g. 123)')
    suggestions.push('Avoid sequential number patterns like "123" or "456"')
  }
  if (seq.keyboard) {
    score -= 1.0
    patterns.push('Contains keyboard pattern (e.g. qwerty)')
    suggestions.push('Avoid keyboard row patterns like "qwerty" or "asdf"')
  }

  const charFreq: Record<string, number> = {}
  for (const c of password) charFreq[c] = (charFreq[c] || 0) + 1
  const maxFreq = Math.max(...Object.values(charFreq))
  if (maxFreq / password.length > 0.3) {
    score -= 0.5
    patterns.push('High character repetition detected')
    suggestions.push('Use more varied characters to reduce repetition')
  }

  if (password.length < 8) {
    score -= 0.5
    patterns.push('Very short password')
    suggestions.push('Use at least 12 characters for better security')
  }

  score = Math.max(0, Math.min(4, score))

  if (!(/[A-Z]/.test(password))) suggestions.push('Add uppercase letters to increase strength')
  if (!(/[a-z]/.test(password))) suggestions.push('Add lowercase letters to increase strength')
  if (!(/[0-9]/.test(password))) suggestions.push('Add numbers to increase strength')
  if (!(/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password))) suggestions.push('Add symbols to increase strength')
  if (password.length < 16) suggestions.push('Increase length to 16+ characters')

  return {
    score: Math.round(score),
    tier: tierFromScore(score),
    entropyBits: Math.round(entropyBits),
    crackTimeLabel: crackTimeLabel(entropyBits),
    patterns,
    suggestions: suggestions.slice(0, 4),
  }
}
