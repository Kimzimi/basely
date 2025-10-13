'use client';

import { useAccount, useBalance, useBlockNumber } from 'wagmi';
import { useEffect, useState } from 'react';
import { formatEther } from 'viem';
import { base } from 'wagmi/chains';

interface WalletStats {
  balance: string;
  transactionCount: number;
  daysActive: number;
  firstActivity: Date | null;
}

export function Dashboard() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({
    address: address,
    chainId: base.id,
  });
  const { data: blockNumber } = useBlockNumber({ chainId: base.id });

  const [stats, setStats] = useState<WalletStats>({
    balance: '0',
    transactionCount: 0,
    daysActive: 0,
    firstActivity: null,
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isConnected && address) {
      fetchWalletStats();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isConnected, address]);

  const fetchWalletStats = async () => {
    if (!address) return;

    setIsLoading(true);
    try {
      // ใช้ Base API หรือ Etherscan-like API เพื่อดึงข้อมูล
      // Base Mainnet API endpoint
      const apiUrl = `https://api.basescan.org/api`;
      const apiKey = process.env.NEXT_PUBLIC_BASESCAN_API_KEY || '';

      // ดึงจำนวน transactions
      const txResponse = await fetch(
        `${apiUrl}?module=account&action=txlist&address=${address}&startblock=0&endblock=99999999&sort=asc&apikey=${apiKey}`
      );
      const txData = await txResponse.json();

      let txCount = 0;
      let firstTxDate: Date | null = null;

      if (txData.status === '1' && Array.isArray(txData.result)) {
        txCount = txData.result.length;
        if (txData.result.length > 0) {
          const firstTx = txData.result[0];
          firstTxDate = new Date(parseInt(firstTx.timeStamp) * 1000);
        }
      }

      // คำนวณจำนวนวันที่ active
      const daysActive = firstTxDate
        ? Math.floor((Date.now() - firstTxDate.getTime()) / (1000 * 60 * 60 * 24))
        : 0;

      setStats({
        balance: balance ? formatEther(balance.value) : '0',
        transactionCount: txCount,
        daysActive: daysActive,
        firstActivity: firstTxDate,
      });
    } catch (error) {
      console.error('Error fetching wallet stats:', error);
      // Fallback to basic balance if API fails
      setStats({
        balance: balance ? formatEther(balance.value) : '0',
        transactionCount: 0,
        daysActive: 0,
        firstActivity: null,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="w-full max-w-6xl mx-auto p-8">
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-blue-400/30 p-12 text-center">
          <p className="text-gray-400 text-lg">Connect your wallet to view dashboard</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6">Wallet Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 backdrop-blur-lg rounded-2xl border border-blue-400/30 p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Balance</h3>
            <span className="text-2xl">💰</span>
          </div>
          {isLoading ? (
            <div className="h-8 bg-white/10 animate-pulse rounded"></div>
          ) : (
            <p className="text-2xl font-bold text-white">
              {parseFloat(stats.balance).toFixed(4)} ETH
            </p>
          )}
        </div>

        {/* Transaction Count Card */}
        <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 backdrop-blur-lg rounded-2xl border border-purple-400/30 p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Transactions</h3>
            <span className="text-2xl">📊</span>
          </div>
          {isLoading ? (
            <div className="h-8 bg-white/10 animate-pulse rounded"></div>
          ) : (
            <p className="text-2xl font-bold text-white">{stats.transactionCount}</p>
          )}
        </div>

        {/* Days Active Card */}
        <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 backdrop-blur-lg rounded-2xl border border-green-400/30 p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Days Active</h3>
            <span className="text-2xl">📅</span>
          </div>
          {isLoading ? (
            <div className="h-8 bg-white/10 animate-pulse rounded"></div>
          ) : (
            <p className="text-2xl font-bold text-white">{stats.daysActive}</p>
          )}
        </div>

        {/* Current Block Card */}
        <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 backdrop-blur-lg rounded-2xl border border-orange-400/30 p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Current Block</h3>
            <span className="text-2xl">⛓️</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {blockNumber ? blockNumber.toString() : '...'}
          </p>
        </div>
      </div>

      {/* Wallet Address Info */}
      <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-blue-400/30 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Wallet Information</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Address:</span>
            <a
              href={`https://basescan.org/address/${address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 font-mono text-sm"
            >
              {address?.slice(0, 10)}...{address?.slice(-8)}
            </a>
          </div>
          {stats.firstActivity && (
            <div className="flex justify-between items-center">
              <span className="text-gray-400">First Activity:</span>
              <span className="text-white text-sm">
                {stats.firstActivity.toLocaleDateString()}
              </span>
            </div>
          )}
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Network:</span>
            <span className="text-white text-sm">Base Mainnet</span>
          </div>
        </div>
      </div>
    </div>
  );
}
