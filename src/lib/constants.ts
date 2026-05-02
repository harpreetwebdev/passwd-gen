export const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
export const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
export const NUMBERS = '0123456789'
export const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?'
export const EXTENDED = '€£¥©®™°±×÷'
export const AMBIGUOUS = 'lI1O0'

export const DEFAULT_CONFIG = {
  length: 16,
  charset: {
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    extendedSymbols: false,
    excludeAmbiguous: false,
  },
  customChars: '',
  enforceRules: true,
} as const

export const DEFAULT_PASSPHRASE_CONFIG = {
  wordCount: 4,
  separator: '-',
  customSeparator: '',
  capitalizeWords: false,
  addNumberSuffix: false,
  addSymbolSuffix: false,
} as const
