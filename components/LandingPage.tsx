'use client';

import { useConnect } from 'wagmi';
import { 
  ChartBarIcon, 
  ArrowsRightLeftIcon, 
  CurrencyDollarIcon,
  ShieldCheckIcon 
} from '@heroicons/react/24/outline';

export function LandingPage() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    const agwConnector = connectors[0];
    if (agwConnector) {
      connect({ connector: agwConnector });
    }
  };

  const features = [
    {
      icon: ChartBarIcon,
      title: 'Cross-Chain Portfolio',
      description: 'Aggregates all your assets from multiple chains into one unified dashboard.',
    },
    {
      icon: ArrowsRightLeftIcon,
      title: 'Optimal Swap Routing',
      description: 'Find the best rates and lowest fees for swaps and bridges across DEXs.',
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Yield Recommendations',
      description: 'Get personalized suggestions for maximizing your staking and yield returns.',
    },
    {
      icon: ShieldCheckIcon,
      title: 'Gasless Transactions',
      description: 'Execute transactions without worrying about gas fees via Abstract AGW.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">
          Welcome to DeFi OmniView
        </h2>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Your unified command center for managing DeFi assets across multiple chains with intelligent recommendations and gasless transactions.
        </p>
        <button
          onClick={handleConnect}
          className="bg-blue-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-600 transition-colors shadow-lg"
        >
          Connect Abstract Wallet to Get Started
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition-colors"
          >
            <feature.icon className="h-12 w-12 text-blue-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-400">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 text-center">
        <h3 className="text-2xl font-bold text-white mb-4">
          Powered by Abstract Global Wallet
        </h3>
        <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
          Built on Abstract L2 with native account abstraction. Sign up once using email, social accounts, or passkeys. Your wallet works across all applications on Abstract with gasless transactions.
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
          <span className="bg-gray-700 px-4 py-2 rounded-lg">Chain ID: 11124</span>
          <span className="bg-gray-700 px-4 py-2 rounded-lg">ZK Stack</span>
          <span className="bg-gray-700 px-4 py-2 rounded-lg">Account Abstraction</span>
          <span className="bg-gray-700 px-4 py-2 rounded-lg">Gasless Transactions</span>
        </div>
      </div>
    </div>
  );
}
