'use client';

import { createConfig, http } from 'wagmi';
import { base } from 'wagmi/chains';
import { coinbaseWallet, injected, walletConnect } from 'wagmi/connectors';
import { WALLETCONNECT_PROJECT_ID } from './config';

export const wagmiConfig = createConfig({
  chains: [base],
  connectors: [
    injected({ target: 'metaMask' }),
    coinbaseWallet({
      appName: 'Basely',
      preference: 'all',
    }),
    walletConnect({
      projectId: WALLETCONNECT_PROJECT_ID,
      showQrModal: true,
    }),
  ],
  transports: {
    [base.id]: http('https://mainnet.base.org'),
  },
  ssr: true,
});
