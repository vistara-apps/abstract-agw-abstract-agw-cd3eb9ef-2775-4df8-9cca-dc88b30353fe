'use client';

import { useState } from 'react';
import { PortfolioOverview } from './PortfolioOverview';
import { SwapInterface } from './SwapInterface';
import { YieldRecommendations } from './YieldRecommendations';

type Tab = 'portfolio' | 'swap' | 'yield';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('portfolio');

  const tabs = [
    { id: 'portfolio' as Tab, label: 'Portfolio' },
    { id: 'swap' as Tab, label: 'Swap' },
    { id: 'yield' as Tab, label: 'Yield' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <div className="border-b border-gray-700">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-500'
                    : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div>
        {activeTab === 'portfolio' && <PortfolioOverview />}
        {activeTab === 'swap' && <SwapInterface />}
        {activeTab === 'yield' && <YieldRecommendations />}
      </div>
    </div>
  );
}
