'use client'

import { useState } from 'react'
import TabNav, { type Tab } from '@/components/ui/TabNav'
import GeneratorTab from '@/components/tabs/GeneratorTab'
import PassphraseTab from '@/components/tabs/PassphraseTab'
import AnalyzerTab from '@/components/tabs/AnalyzerTab'

export default function PasswordApp() {
  const [activeTab, setActiveTab] = useState<Tab>('generate')

  return (
    <div className="space-y-6">
      <TabNav activeTab={activeTab} onTabChange={setActiveTab} />

      <div key={activeTab} className="animate-[slide-in-right_0.2s_ease-out]">
        {activeTab === 'generate' && <GeneratorTab />}
        {activeTab === 'passphrase' && <PassphraseTab />}
        {activeTab === 'analyze' && <AnalyzerTab />}
      </div>
    </div>
  )
}
