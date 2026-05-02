# PASSWD.GEN

A production-grade, cryptographically secure password generator built with Next.js 16 and Tailwind CSS v4. Fully client-side — no backend, no API routes, no database. Your passwords never leave your browser.

## Setup

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static export to /out
```

Node.js 18+ required.

## Features

### Generator Tab
- Cryptographically secure passwords via `window.crypto.getRandomValues()` — never `Math.random()`
- Length slider: 4–128 characters
- Character sets: Uppercase, Lowercase, Numbers, Symbols, Extended (€£¥©®™), Exclude Ambiguous
- Custom characters input
- "Guarantee character mix" mode — ensures at least one char from each enabled set
- Bulk generate 1–50 passwords with one-click copy all and .txt download
- Session history (last 20, stored in sessionStorage, never persisted to disk)

### Passphrase Tab
- Word-based passphrases drawn from a curated 2048-word dictionary
- 3–8 words, configurable separator (space / dash / underscore / dot / none / custom)
- Capitalize words, add numeric suffix, add symbol suffix

### Analyzer Tab
- Paste any password to analyze its strength
- Entropy calculation: log₂(charsetSize ^ length)
- Crack-time estimate assuming 10 billion guesses/second
- Composition breakdown: uppercase / lowercase / numbers / symbols
- Pattern detection: sequential characters, keyboard row patterns, high repetition
- Actionable improvement suggestions

### Strength Meter
- 5-segment animated bar, color-coded by tier
- Tiers: Very Weak → Weak → Fair → Strong → Very Strong
- Entropy in bits + estimated crack time displayed inline

## Security Notes

- **Zero network calls** — fully functional offline after first load
- **`crypto.getRandomValues()`** is the only source of randomness — no `Math.random()` anywhere
- **No logging** — passwords are never written to `console`, `localStorage`, or any external service
- **Session-only history** — `sessionStorage` clears automatically when the tab closes
- **Static export** — `output: 'export'` in `next.config.ts`; deployable to any CDN or local filesystem

## Architecture

```
src/
├── app/           layout.tsx, page.tsx, globals.css (Tailwind v4 @theme)
├── components/
│   ├── tabs/      GeneratorTab, PassphraseTab, AnalyzerTab
│   └── ui/        PasswordDisplay, StrengthMeter, ToggleSwitch, RangeSlider,
│                  BulkGenerator, HistoryPanel, TabNav
├── hooks/         usePasswordGenerator, usePassphrase, useStrengthAnalyzer,
│                  useClipboard, useHistory
├── lib/           crypto.ts, strength.ts, constants.ts, wordlist.ts, utils.ts
└── types/         index.ts
```

## Tech Stack

- **Next.js 16** (App Router, static export)
- **Tailwind CSS v4** (CSS-native theme via `@theme` — no `tailwind.config.ts`)
- **TypeScript** strict mode, zero `any` types
- **Fonts**: JetBrains Mono (passwords/code) + Outfit (UI labels) via `next/font/google`
- No UI libraries — all components built from scratch with Tailwind utility classes
- `clsx` + `tailwind-merge` for conditional class composition
