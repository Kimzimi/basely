'use client';

import { useState } from 'react';
import { useAccount, usePublicClient, useWalletClient } from 'wagmi';
import { parseEther } from 'viem';
import { generateUniqueContract } from '@/lib/contractTemplates';
import { FEE_CONFIG } from '@/lib/config';

export function DeployContract() {
  const { address, isConnected } = useAccount();
  const publicClient = usePublicClient();
  const { data: walletClient } = useWalletClient();

  const [isDeploying, setIsDeploying] = useState(false);
  const [deployedAddress, setDeployedAddress] = useState<string>('');
  const [txHash, setTxHash] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleDeploy = async () => {
    if (!isConnected || !address || !walletClient || !publicClient) {
      setError('Please connect your wallet first');
      return;
    }

    setIsDeploying(true);
    setError('');
    setDeployedAddress('');
    setTxHash('');

    try {
      // ตรวจสอบว่ามี fee collector address
      if (!FEE_CONFIG.collectorAddress) {
        setError('Fee collector address not configured');
        return;
      }

      // สร้าง contract ที่ unique พร้อม fee collector address
      const { template, params, uniqueId } = generateUniqueContract(
        'simpleToken',
        FEE_CONFIG.collectorAddress
      );

      console.log('Deploying contract with unique ID:', uniqueId);
      console.log('Parameters:', params);
      console.log('Fee will be sent to:', FEE_CONFIG.collectorAddress);

      const feeAmount = parseEther(FEE_CONFIG.deploymentFee);

      // Deploy contract พร้อมส่งค่า fee (ค่า fee จะถูกส่งไปยัง fee collector ใน constructor)
      const hash = await walletClient.deployContract({
        abi: template.abi,
        bytecode: template.bytecode as `0x${string}`,
        args: params,
        value: feeAmount, // ส่งค่า fee มาพร้อมกับ deployment
      });

      setTxHash(hash);
      console.log('Contract deployment tx:', hash);
      console.log('Fee amount:', FEE_CONFIG.deploymentFee, 'ETH');

      // รอ transaction receipt
      const receipt = await publicClient.waitForTransactionReceipt({ hash });
      setDeployedAddress(receipt.contractAddress || '');

      console.log('Contract deployed successfully!');
      console.log('Contract address:', receipt.contractAddress);
      console.log('Fee transferred to collector in constructor');
      console.log('Unique params used:', params);

    } catch (err) {
      console.error('Deployment error:', err);
      setError(err instanceof Error ? err.message : 'Failed to deploy contract');
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-blue-400/30 p-8">
        <h2 className="text-2xl font-bold text-white mb-4">Deploy Smart Contract</h2>
        <p className="text-gray-300 mb-6">
          Deploy a unique token contract on Base. Each deployment creates a contract with unique parameters.
          The deployment fee will be automatically transferred to the collector via smart contract.
        </p>

        <div className="mb-6 p-4 bg-blue-500/10 border border-blue-400/30 rounded-lg">
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Deployment Fee:</span>
              <span className="text-white font-mono">{FEE_CONFIG.deploymentFee} ETH</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-xs">Fee auto-transfer via contract</span>
              <span className="text-green-400 text-xs">✓ Built-in</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleDeploy}
          disabled={!isConnected || isDeploying}
          className="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-xl"
        >
          {isDeploying ? 'Deploying...' : 'Deploy Contract'}
        </button>

        {error && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-400/30 rounded-lg">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {txHash && (
          <div className="mt-6 space-y-3">
            <div className="p-4 bg-green-500/10 border border-green-400/30 rounded-lg">
              <p className="text-green-400 text-sm font-medium mb-2">✓ Contract Deployed Successfully!</p>
              <div className="space-y-2">
                <div>
                  <span className="text-gray-400 text-xs">Transaction:</span>
                  <a
                    href={`https://basescan.org/tx/${txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-blue-400 hover:text-blue-300 font-mono text-xs break-all"
                  >
                    {txHash}
                  </a>
                </div>
                {deployedAddress && (
                  <div>
                    <span className="text-gray-400 text-xs">Contract Address:</span>
                    <a
                      href={`https://basescan.org/address/${deployedAddress}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-blue-400 hover:text-blue-300 font-mono text-xs break-all"
                    >
                      {deployedAddress}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
