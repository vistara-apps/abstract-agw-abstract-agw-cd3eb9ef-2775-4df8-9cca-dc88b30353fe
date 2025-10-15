'use client';

import { useAccount, useBalance } from 'wagmi';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline';

export function PortfolioOverview() {
  const { address } = useAccount();
  const { data: balance } = useBalance({
    address: address,
  });

  const mockAssets = [
    { symbol: 'ETH', name: 'Ethereum', balance: balance?.formatted || '0', value: '$0.00', change: '+5.2%', positive: true },
    { symbol: 'USDC', name: 'USD Coin', balance: '0', value: '$0.00', change: '+0.1%', positive: true },
    { symbol: 'WBTC', name: 'Wrapped Bitcoin', balance: '0', value: '$0.00', change: '-2.3%', positive: false },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-2">Total Portfolio Value</h2>
        <p className="text-4xl font-bold text-blue-500 mb-4">$0.00</p>
        <div className="flex items-center space-x-2 text-sm">
          <ArrowTrendingUpIcon className="h-5 w-5 text-green-500" />
          <span className="text-green-500">+0.0%</span>
          <span className="text-gray-400">24h change</span>
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Your Assets</h3>
        <div className="space-y-4">
          {mockAssets.map((asset, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  {asset.symbol.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-semibold">{asset.symbol}</p>
                  <p className="text-sm text-gray-400">{asset.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-semibold">{asset.balance} {asset.symbol}</p>
                <div className="flex items-center justify-end space-x-2">
                  <p className="text-sm text-gray-400">{asset.value}</p>
                  <span className={`text-sm flex items-center ${asset.positive ? 'text-green-500' : 'text-red-500'}`}>
                    {asset.positive ? (
                      <ArrowTrendingUpIcon className="h-4 w-4 mr-1" />
                    ) : (
                      <ArrowTrendingDownIcon className="h-4 w-4 mr-1" />
                    )}
                    {asset.change}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h4 className="text-sm text-gray-400 mb-2">Total Staked</h4>
          <p className="text-2xl font-bold text-white">$0.00</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h4 className="text-sm text-gray-400 mb-2">Total LP Positions</h4>
          <p className="text-2xl font-bold text-white">$0.00</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h4 className="text-sm text-gray-400 mb-2">Total Rewards</h4>
          <p className="text-2xl font-bold text-green-500">$0.00</p>
        </div>
      </div>
    </div>
  );
}
