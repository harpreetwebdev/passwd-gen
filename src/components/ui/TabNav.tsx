'use client'

import { cn } from '@/lib/utils'

type Tab = 'generate' | 'passphrase' | 'analyze'

const TABS: { id: Tab; label: string }[] = [
  { id: 'generate', label: 'Generate' },
  { id: 'passphrase', label: 'Passphrase' },
  { id: 'analyze', label: 'Analyze' },
]

interface TabNavProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

export default function TabNav({ activeTab, onTabChange }: TabNavProps) {
  return (
    <div role="tablist" className="flex gap-1 p-1 bg-background rounded-lg border border-border">
      {TABS.map(tab => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            'flex-1 px-4 py-2 rounded-md text-sm font-sans transition-all duration-200',
            activeTab === tab.id
              ? 'bg-accent text-background font-semibold'
              : 'text-muted hover:text-text-primary'
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export type { Tab }
