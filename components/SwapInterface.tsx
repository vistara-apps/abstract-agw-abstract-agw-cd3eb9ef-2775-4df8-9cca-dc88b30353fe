'use client';

import { useState } from 'react';
import { useAccount, useSendTransaction, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { ArrowsUpDownIcon } from '@heroicons/react/24/outline';

export function SwapInterface() {
  const { address } = useAccount();
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [fromToken, setFromToken] = useState('ETH');
  const [toToken, setToToken] = useState('USDC');

  const { data: hash, sendTransaction, isPending } = useSendTransaction();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleSwap = async () => {
    if (!address || !fromAmount) return;

    try {
      sendTransaction({
        to: address,
        value: parseEther(fromAmount),
      });
    } catch (error) {
      console.error('Swap error:', error);
    }
  };

  const handleFlipTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-6">Swap Tokens</h2>

        <div className="space-y-4">
          <div className="bg-gray-700 rounded-lg p-4">
            <label className="text-sm text-gray-400 mb-2 block">From</label>
            <div className="flex items-center space-x-4">
              <input
                type="number"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                placeholder="0.0"
                className="flex-1 bg-transparent text-2xl text-white outline-none"
              />
              <select
                value={fromToken}
                onChange={(e) => setFromToken(e.target.value)}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg outline-none"
              >
                <option value="ETH">ETH</option>
                <option value="USDC">USDC</option>
                <option value="WBTC">WBTC</option>
              </select>
            </div>
            <p className="text-sm text-gray-400 mt-2">Balance: 0.0 {fromToken}</p>
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleFlipTokens}
              className="bg-gray-700 p-2 rounded-lg hover:bg-gray-600 transition-colors"
            >
              <ArrowsUpDownIcon className="h-6 w-6 text-gray-400" />
            </button>
          </div>

          <div className="bg-gray-700 rounded-lg p-4">
            <label className="text-sm text-gray-400 mb-2 block">To</label>
            <div className="flex items-center space-x-4">
              <input
                type="number"
                value={toAmount}
                onChange={(e) => setToAmount(e.target.value)}
                placeholder="0.0"
                className="flex-1 bg-transparent text-2xl text-white outline-none"
              />
              <select
                value={toToken}
                onChange={(e) => setToToken(e.target.value)}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg outline-none"
              >
                <option value="USDC">USDC</option>
                <option value="ETH">ETH</option>
                <option value="WBTC">WBTC</option>
              </select>
            </div>
            <p className="text-sm text-gray-400 mt-2">Balance: 0.0 {toToken}</p>
          </div>

          <div className="bg-gray-700 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Rate</span>
              <span className="text-white">1 {fromToken} = 0 {toToken}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Network Fee</span>
              <span className="text-green-500">Gasless via AGW</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Route</span>
              <span className="text-white">Best route via aggregator</span>
            </div>
          </div>

          <button
            onClick={handleSwap}
            disabled={!fromAmount || isPending || isConfirming}
            className="w-full bg-blue-500 text-white py-4 rounded-lg font-semibold hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors shadow-md"
          >
            {isPending ? 'Confirming...' : isConfirming ? 'Processing...' : isSuccess ? 'Success!' : 'Swap Tokens'}
          </button>

          {hash && (
            <div className="bg-gray-700 rounded-lg p-4">
              <p className="text-sm text-gray-400 mb-2">Transaction Hash:</p>
              <a
                href={`https://explorer.testnet.abs.xyz/tx/${hash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-400 text-sm break-all"
              >
                {hash}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
