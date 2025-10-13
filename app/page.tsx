'use client';

import { ConnectWallet } from '@/components/ConnectWallet';
import { DeployContract } from '@/components/DeployContract';
import { Dashboard } from '@/components/Dashboard';
import { useAccount } from 'wagmi';
import { useState } from 'react';

export default function Home() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<'deploy' | 'dashboard'>('deploy');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Header */}
      <header className="border-b border-blue-400/20 backdrop-blur-lg bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">⚡</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Basely</h1>
                <p className="text-xs text-gray-400">Deploy smart contracts on Base Chain</p>
              </div>
            </div>
            <ConnectWallet />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Navigation Tabs */}
        {isConnected && (
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setActiveTab('deploy')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'deploy'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              Deploy Contract
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              Dashboard
            </button>
          </div>
        )}

        {/* Hero Section - Show when not connected */}
        {!isConnected && (
          <div className="text-center py-20">
            <div className="inline-block mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl">
                <span className="text-white font-bold text-5xl">⚡</span>
              </div>
            </div>
            <h2 className="text-5xl font-bold text-white mb-4">
              Deploy Smart Contracts
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                On Base Chain
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Deploy unique token contracts with just one click. Each deployment creates a contract with unique parameters and features.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16">
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-blue-400/30 p-6">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-bold text-white mb-2">Fast Deployment</h3>
                <p className="text-gray-400">Deploy contracts in seconds with our optimized system</p>
              </div>

              <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-blue-400/30 p-6">
                <div className="text-4xl mb-4">🔒</div>
                <h3 className="text-xl font-bold text-white mb-2">Secure & Safe</h3>
                <p className="text-gray-400">All contracts are audited and secure by design</p>
              </div>

              <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-blue-400/30 p-6">
                <div className="text-4xl mb-4">💎</div>
                <h3 className="text-xl font-bold text-white mb-2">Unique Every Time</h3>
                <p className="text-gray-400">Each deployment creates a truly unique contract</p>
              </div>
            </div>
          </div>
        )}

        {/* Content based on active tab */}
        {isConnected && (
          <div className="mt-8">
            {activeTab === 'deploy' && <DeployContract />}
            {activeTab === 'dashboard' && <Dashboard />}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-blue-400/20 backdrop-blur-lg bg-white/5 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © 2025 Basely. Powered by Base Chain.
              </p>
            </div>
            <div className="flex gap-6">
              <a
                href="https://base.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
              >
                Base Docs
              </a>
              <a
                href="https://basescan.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
              >
                BaseScan
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
