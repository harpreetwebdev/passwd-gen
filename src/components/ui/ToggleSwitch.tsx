'use client'

import { useId } from 'react'
import { cn } from '@/lib/utils'

interface ToggleSwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  description?: string
}

export default function ToggleSwitch({ checked, onChange, label, description }: ToggleSwitchProps) {
  const id = useId()

  return (
    <label htmlFor={id} className="flex items-start gap-3 cursor-pointer group select-none">
      <div className="relative mt-0.5 shrink-0">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
          className="sr-only peer"
        />
        <div className={cn(
          'w-11 h-6 rounded-full transition-colors duration-200',
          checked ? 'bg-accent' : 'bg-border'
        )} />
        <div className={cn(
          'absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform duration-200',
          checked ? 'translate-x-5' : 'translate-x-0'
        )} />
      </div>
      <div className="min-w-0">
        <span className={cn(
          'text-sm font-sans transition-colors duration-150',
          checked ? 'text-text-primary' : 'text-muted group-hover:text-text-primary'
        )}>
          {label}
        </span>
        {description && (
          <p className="text-xs text-text-dim mt-0.5">{description}</p>
        )}
      </div>
    </label>
  )
}
