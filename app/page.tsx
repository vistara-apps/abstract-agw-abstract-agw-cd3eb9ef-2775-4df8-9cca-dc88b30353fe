'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { Dashboard } from '@/components/Dashboard';
import { LandingPage } from '@/components/LandingPage';

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      {isConnected ? <Dashboard /> : <LandingPage />}
    </div>
  );
}
