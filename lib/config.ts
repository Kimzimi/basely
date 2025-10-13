// Base Network Configuration
export const BASE_MAINNET = {
  id: 8453,
  name: 'Base',
  network: 'base',
  nativeCurrency: {
    decimals: 18,
    name: 'Ethereum',
    symbol: 'ETH',
  },
  rpcUrls: {
    default: {
      http: ['https://mainnet.base.org'],
    },
    public: {
      http: ['https://mainnet.base.org'],
    },
  },
  blockExplorers: {
    default: { name: 'BaseScan', url: 'https://basescan.org' },
  },
  contracts: {
    multicall3: {
      address: '0xcA11bde05977b3631167028862bE2a173976CA11' as `0x${string}`,
      blockCreated: 5022,
    },
  },
} as const;

// Fee Collector Configuration
export const FEE_CONFIG = {
  collectorAddress: process.env.NEXT_PUBLIC_FEE_COLLECTOR_ADDRESS as `0x${string}`,
  privateKey: process.env.FEE_COLLECTOR_PRIVATE_KEY,
  // ค่าธรรมเนียมสำหรับการ deploy (ในหน่วย ETH)
  // 0.0000003 ETH ≈ $0.001 USD (เมื่อ ETH = $3,300)
  deploymentFee: '0.0000003',
} as const;

// WalletConnect Project ID
export const WALLETCONNECT_PROJECT_ID = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || '';

// OnchainKit API Key (optional)
export const ONCHAINKIT_API_KEY = process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY || '';
