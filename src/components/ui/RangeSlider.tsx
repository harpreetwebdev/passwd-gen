'use client'

interface RangeSliderProps {
  value: number
  min: number
  max: number
  onChange: (value: number) => void
  label: string
}

export default function RangeSlider({ value, min, max, onChange, label }: RangeSliderProps) {
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-sans text-text-dim">{label}</label>
        <span className="text-sm font-mono text-accent bg-surface border border-border px-2 py-0.5 rounded min-w-[3rem] text-center">
          {value}
        </span>
      </div>
      <div className="relative h-5 flex items-center">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          className="w-full h-1.5 appearance-none rounded-full cursor-pointer
            bg-border
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:w-4
            [&::-webkit-slider-thumb]:h-4
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:bg-accent
            [&::-webkit-slider-thumb]:cursor-pointer
            [&::-webkit-slider-thumb]:shadow-[0_0_8px_rgba(0,245,255,0.5)]
            [&::-moz-range-thumb]:w-4
            [&::-moz-range-thumb]:h-4
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:bg-accent
            [&::-moz-range-thumb]:border-0
            [&::-moz-range-thumb]:cursor-pointer"
          style={{
            background: `linear-gradient(to right, #00f5ff ${pct}%, #1e1e2e ${pct}%)`
          }}
        />
      </div>
    </div>
  )
}
