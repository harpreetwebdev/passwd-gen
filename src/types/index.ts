export type StrengthTier = 'very-weak' | 'weak' | 'fair' | 'strong' | 'very-strong'

export interface CharsetOptions {
  uppercase: boolean
  lowercase: boolean
  numbers: boolean
  symbols: boolean
  extendedSymbols: boolean
  excludeAmbiguous: boolean
}

export interface GeneratorConfig {
  length: number
  charset: CharsetOptions
  customChars: string
  enforceRules: boolean
}

export interface PassphraseConfig {
  wordCount: number
  separator: string
  customSeparator: string
  capitalizeWords: boolean
  addNumberSuffix: boolean
  addSymbolSuffix: boolean
}

export interface StrengthResult {
  score: number
  tier: StrengthTier
  entropyBits: number
  crackTimeLabel: string
  patterns: string[]
  suggestions: string[]
}

export interface HistoryEntry {
  id: string
  password: string
  strength: StrengthTier
  timestamp: number
  type: 'generated' | 'passphrase'
}
