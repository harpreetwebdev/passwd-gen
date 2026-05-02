'use client'

import { useState } from 'react'
import { usePassphrase } from '@/hooks/usePassphrase'
import { useStrengthAnalyzer } from '@/hooks/useStrengthAnalyzer'
import { useClipboard } from '@/hooks/useClipboard'
import PasswordDisplay from '@/components/ui/PasswordDisplay'
import StrengthMeter from '@/components/ui/StrengthMeter'
import RangeSlider from '@/components/ui/RangeSlider'
import ToggleSwitch from '@/components/ui/ToggleSwitch'
import { cn } from '@/lib/utils'

const SEPARATORS = [
  { label: 'Space', value: ' ' },
  { label: '–', value: '-' },
  { label: '_', value: '_' },
  { label: '.', value: '.' },
  { label: 'None', value: '' },
  { label: 'Custom', value: 'custom' },
]

export default function PassphraseTab() {
  const { phrase, config, setConfig, generate } = usePassphrase()
  const strength = useStrengthAnalyzer(phrase)
  const { copy, copied } = useClipboard()
  const [isBlurred, setIsBlurred] = useState(false)

  const activeSep = config.separator === 'custom' ? 'custom' : config.separator

  const wordCount = config.wordCount
  const charCount = phrase.length

  return (
    <div className="space-y-4">
      <PasswordDisplay
        password={phrase}
        isBlurred={isBlurred}
        onToggleBlur={() => setIsBlurred(b => !b)}
        onCopy={() => copy(phrase)}
        onRegenerate={generate}
        copied={copied}
        isSpinning={false}
        strength={strength?.tier ?? null}
      />

      <StrengthMeter result={strength} />

      <RangeSlider
        label="Words"
        value={config.wordCount}
        min={3}
        max={8}
        onChange={wordCount => setConfig(c => ({ ...c, wordCount }))}
      />

      <div>
        <p className="text-xs text-muted font-sans mb-2">Separator</p>
        <div className="flex flex-wrap gap-2">
          {SEPARATORS.map(sep => (
            <button
              key={sep.value}
              onClick={() => setConfig(c => ({ ...c, separator: sep.value }))}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-mono border transition-colors',
                activeSep === sep.value
                  ? 'bg-accent text-background border-accent font-semibold'
                  : 'border-border text-muted hover:text-text-primary hover:border-muted'
              )}
            >
              {sep.label === 'Space' ? 'Space' : sep.value === '' ? 'None' : sep.label}
            </button>
          ))}
        </div>
        {activeSep === 'custom' && (
          <input
            type="text"
            value={config.customSeparator}
            onChange={e => setConfig(c => ({ ...c, customSeparator: e.target.value }))}
            placeholder="Custom separator..."
            maxLength={5}
            className="mt-2 w-full bg-background border border-border rounded px-3 py-2 text-sm font-mono text-text-primary placeholder-muted focus:outline-none focus:border-accent transition-colors"
          />
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <ToggleSwitch
          label="Capitalize Words"
          checked={config.capitalizeWords}
          onChange={v => setConfig(c => ({ ...c, capitalizeWords: v }))}
        />
        <ToggleSwitch
          label="Add Number"
          checked={config.addNumberSuffix}
          onChange={v => setConfig(c => ({ ...c, addNumberSuffix: v }))}
        />
        <ToggleSwitch
          label="Add Symbol"
          checked={config.addSymbolSuffix}
          onChange={v => setConfig(c => ({ ...c, addSymbolSuffix: v }))}
        />
      </div>

      <p className="text-xs text-muted font-mono">
        {wordCount} words · {charCount} characters
      </p>
    </div>
  )
}
