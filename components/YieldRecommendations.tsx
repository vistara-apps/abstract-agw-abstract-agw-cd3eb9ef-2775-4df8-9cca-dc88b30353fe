'use client';

import { SparklesIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

export function YieldRecommendations() {
  const recommendations = [
    {
      protocol: 'Aave V3',
      asset: 'USDC',
      apy: '8.5%',
      tvl: '$2.5B',
      risk: 'Low',
      chain: 'Abstract',
    },
    {
      protocol: 'Compound',
      asset: 'ETH',
      apy: '4.2%',
      tvl: '$1.8B',
      risk: 'Low',
      chain: 'Abstract',
    },
    {
      protocol: 'Yearn Finance',
      asset: 'WBTC',
      apy: '12.3%',
      tvl: '$850M',
      risk: 'Medium',
      chain: 'Abstract',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <SparklesIcon className="h-8 w-8 text-blue-500" />
          <h2 className="text-2xl font-bold text-white">Personalized Yield Strategies</h2>
        </div>
        <p className="text-gray-400">
          Based on your portfolio and risk preferences, here are the top yield opportunities available.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {recommendations.map((rec, index) => (
          <div
            key={index}
            className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">{rec.protocol}</h3>
                <p className="text-gray-400">{rec.asset} Lending</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-green-500">{rec.apy}</p>
                <p className="text-sm text-gray-400">APY</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-400 mb-1">TVL</p>
                <p className="text-white font-semibold">{rec.tvl}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Chain</p>
                <p className="text-white font-semibold">{rec.chain}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Risk Level</p>
                <div className="flex items-center space-x-1">
                  <ShieldCheckIcon className={`h-5 w-5 ${rec.risk === 'Low' ? 'text-green-500' : 'text-yellow-500'}`} />
                  <span className={`font-semibold ${rec.risk === 'Low' ? 'text-green-500' : 'text-yellow-500'}`}>
                    {rec.risk}
                  </span>
                </div>
              </div>
            </div>

            <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors shadow-md">
              Stake {rec.asset}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 border border-blue-500 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-2">Why These Recommendations?</h3>
        <ul className="space-y-2 text-gray-400">
          <li className="flex items-start">
            <span className="text-blue-500 mr-2">•</span>
            <span>Optimized for your current portfolio composition</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-500 mr-2">•</span>
            <span>Balanced risk-reward ratio based on your preferences</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-500 mr-2">•</span>
            <span>High liquidity protocols for easy entry and exit</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-500 mr-2">•</span>
            <span>Gasless transactions via Abstract Global Wallet</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
