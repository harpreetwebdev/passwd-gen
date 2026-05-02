'use client'

import { useState } from 'react'
import { usePasswordGenerator } from '@/hooks/usePasswordGenerator'
import { useStrengthAnalyzer } from '@/hooks/useStrengthAnalyzer'
import { useClipboard } from '@/hooks/useClipboard'
import { useHistory } from '@/hooks/useHistory'
import PasswordDisplay from '@/components/ui/PasswordDisplay'
import StrengthMeter from '@/components/ui/StrengthMeter'
import RangeSlider from '@/components/ui/RangeSlider'
import ToggleSwitch from '@/components/ui/ToggleSwitch'
import BulkGenerator from '@/components/ui/BulkGenerator'
import HistoryPanel from '@/components/ui/HistoryPanel'

export default function GeneratorTab() {
  const { password, config, setConfig, generate, isSpinning } = usePasswordGenerator()
  const strength = useStrengthAnalyzer(password)
  const { copy, copied } = useClipboard()
  const { entries, add, remove, clear } = useHistory()
  const [isBlurred, setIsBlurred] = useState(false)

  const handleCopy = () => {
    copy(password)
  }

  const handleRegenerate = () => {
    generate()
    if (password) {
      add({
        id: crypto.randomUUID(),
        password,
        strength: strength?.tier ?? 'weak',
        timestamp: Date.now(),
        type: 'generated',
      })
    }
  }

  return (
    <div className="space-y-4">
      <PasswordDisplay
        password={password}
        isBlurred={isBlurred}
        onToggleBlur={() => setIsBlurred(b => !b)}
        onCopy={handleCopy}
        onRegenerate={handleRegenerate}
        copied={copied}
        isSpinning={isSpinning}
        strength={strength?.tier ?? null}
      />

      <StrengthMeter result={strength} />

      <RangeSlider
        label="Length"
        value={config.length}
        min={4}
        max={128}
        onChange={length => setConfig(c => ({ ...c, length }))}
      />

      <div>
        <p className="text-xs text-muted font-sans mb-3">Character Sets</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3">
          <ToggleSwitch
            label="Uppercase"
            checked={config.charset.uppercase}
            onChange={v => setConfig(c => ({ ...c, charset: { ...c.charset, uppercase: v } }))}
          />
          <ToggleSwitch
            label="Lowercase"
            checked={config.charset.lowercase}
            onChange={v => setConfig(c => ({ ...c, charset: { ...c.charset, lowercase: v } }))}
          />
          <ToggleSwitch
            label="Numbers"
            checked={config.charset.numbers}
            onChange={v => setConfig(c => ({ ...c, charset: { ...c.charset, numbers: v } }))}
          />
          <ToggleSwitch
            label="Symbols"
            checked={config.charset.symbols}
            onChange={v => setConfig(c => ({ ...c, charset: { ...c.charset, symbols: v } }))}
          />
          <ToggleSwitch
            label="Extended"
            checked={config.charset.extendedSymbols}
            onChange={v => setConfig(c => ({ ...c, charset: { ...c.charset, extendedSymbols: v } }))}
          />
          <ToggleSwitch
            label="Exclude Ambiguous"
            checked={config.charset.excludeAmbiguous}
            onChange={v => setConfig(c => ({ ...c, charset: { ...c.charset, excludeAmbiguous: v } }))}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-muted font-sans mb-1.5">Custom Characters</label>
        <input
          type="text"
          value={config.customChars}
          onChange={e => setConfig(c => ({ ...c, customChars: e.target.value }))}
          placeholder="Type extra chars to include..."
          className="w-full bg-background border border-border rounded px-3 py-2 text-sm font-mono text-text-primary placeholder-muted focus:outline-none focus:border-accent transition-colors"
        />
      </div>

      <ToggleSwitch
        label="Guarantee character mix"
        description="Ensures at least one character from each enabled set"
        checked={config.enforceRules}
        onChange={v => setConfig(c => ({ ...c, enforceRules: v }))}
      />

      <BulkGenerator config={config} />

      <HistoryPanel entries={entries} onRemove={remove} onClear={clear} />
    </div>
  )
}
