# Basely

🌐 **Live Demo:** [basely-bs.vercel.app](https://basely-bs.vercel.app)

เว็บแอปพลิเคชันสำหรับ deploy smart contracts บน Base Chain แบบ one-click พร้อมระบบเก็บค่าธรรมเนียม

## ✨ Features

- 🚀 **One-Click Deployment**: Deploy contracts ได้ง่ายเพียงคลิกเดียว
- 🔄 **Unique Contracts**: แต่ละครั้งที่ deploy จะได้ contract ที่มีพารามิเตอร์ไม่ซ้ำกัน
- 💰 **Fee Collection**: ระบบเก็บค่าธรรมเนียมอัตโนมัติ (ราคาถูกมาก ~$0.001)
- 📊 **Dashboard**: แสดงข้อมูลสถิติกระเป๋าเงิน (balance, transactions, days active)
- 🎨 **Modern UI**: ออกแบบด้วยสีขาว-น้ำเงิน สวยงามและใช้งานง่าย
- 🔐 **Auto Network Switch**: เปลี่ยนไป Base network อัตโนมัติเมื่อเชื่อมกระเป๋าเงิน

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Web3**: Wagmi v2.18, Viem v2.38, OnchainKit v1.1
- **Blockchain**: Base Mainnet (Chain ID: 8453)
- **Smart Contracts**: Solidity 0.8.30 + solc compiler
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+
- npm หรือ yarn
- MetaMask หรือกระเป๋าเงินที่รองรับ WalletConnect
- ETH บน Base Mainnet สำหรับค่า gas

## 🚀 Getting Started

### 1. Clone Repository

\`\`\`bash
git clone https://github.com/Kimzimi/basely.git
cd basely
npm install
\`\`\`

### 2. ตั้งค่า Environment Variables

Copy `.env.example` เป็น `.env.local`:

\`\`\`bash
cp .env.example .env.local
\`\`\`

แก้ไขไฟล์ `.env.local`:

\`\`\`env
# WalletConnect Project ID (สร้างได้ที่: https://cloud.walletconnect.com/)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id

# Base Network Configuration
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
NEXT_PUBLIC_BASE_CHAIN_ID=8453

# Fee Collection Wallet Address (address ที่จะรับค่า deployment fee)
NEXT_PUBLIC_FEE_COLLECTOR_ADDRESS=0xYourAddress

# BaseScan API Key (optional - สำหรับดึงข้อมูล transaction history)
# สมัครได้ที่: https://basescan.org/myapikey
NEXT_PUBLIC_BASESCAN_API_KEY=your_api_key
\`\`\`

### 3. Compile Smart Contract

**สำคัญ**: ต้อง compile contract ก่อนทุกครั้งที่ deploy หรือแก้ไข contract

\`\`\`bash
node scripts/compileContract.js
\`\`\`

Output: `lib/compiledContract.json` (มี bytecode และ ABI)

### 4. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

### 5. Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## 📁 Project Structure

\`\`\`
basely/
├── app/                        # Next.js App Router
│   ├── layout.tsx             # Root layout with Web3 providers
│   ├── page.tsx               # Main page (Hero, Deploy, Dashboard)
│   └── globals.css            # Global styles
│
├── components/                 # React Components
│   ├── ConnectWallet.tsx      # Wallet connection button
│   │                          # - เชื่อม MetaMask/Coinbase/WalletConnect
│   │                          # - Auto-switch to Base Mainnet
│   │                          # - แสดง address และปุ่ม disconnect
│   │
│   ├── DeployContract.tsx     # Contract deployment form
│   │                          # - แสดงค่า fee
│   │                          # - Deploy contract ด้วย unique params
│   │                          # - ส่งค่า fee ไป collector address ก่อน
│   │                          # - แสดง tx hash และ contract address
│   │
│   ├── Dashboard.tsx          # Wallet statistics dashboard
│   │                          # - Balance (ETH)
│   │                          # - Transaction count
│   │                          # - Days active
│   │                          # - Current block number
│   │                          # - ดึงข้อมูลจาก BaseScan API
│   │
│   └── providers.tsx          # Web3 providers wrapper
│                              # - WagmiProvider + QueryClient
│
├── contracts/                  # Solidity Smart Contracts
│   └── SimpleToken.sol        # ERC20-like token contract
│                              # Constructor params:
│                              # - name: string
│                              # - symbol: string
│                              # - decimals: uint8
│                              # - initialSupply: uint256
│
├── lib/                        # Utility Libraries & Configuration
│   ├── config.ts              # App configuration
│   │                          # - BASE_MAINNET chain config
│   │                          # - FEE_CONFIG (deploymentFee: 0.0000003 ETH)
│   │                          # - WALLETCONNECT_PROJECT_ID
│   │
│   ├── wagmi.ts               # Wagmi configuration
│   │                          # - Connectors: MetaMask, Coinbase, WalletConnect
│   │                          # - Base Mainnet only
│   │
│   ├── contractTemplates.ts   # Contract templates with unique params
│   │                          # - generateParams() สร้าง random ID ทุกครั้ง
│   │                          # - Interface: ContractTemplate
│   │
│   └── compiledContract.json  # Compiled contract output (generated)
│                              # - bytecode: 0x...
│                              # - abi: [...]
│
├── scripts/                    # Helper Scripts
│   └── compileContract.js     # Solidity compiler script
│                              # - รัน: node scripts/compileContract.js
│                              # - Input: contracts/SimpleToken.sol
│                              # - Output: lib/compiledContract.json
│
├── .claude/                    # Claude Code Configuration
│   └── settings.json          # Auto-approve settings for development
│
├── .env.local                  # Environment variables (NOT in git)
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── package.json               # Project dependencies
├── tsconfig.json              # TypeScript configuration
├── tailwind.config.ts         # Tailwind CSS configuration
└── next.config.ts             # Next.js configuration
\`\`\`

## 🎯 How It Works

### Contract Deployment Flow (Step by Step)

1. **User connects wallet**
   - ใช้ `ConnectWallet.tsx` component
   - รองรับ MetaMask, Coinbase Wallet, WalletConnect
   - `useAccount()` hook จาก wagmi

2. **Auto-switch to Base network**
   - ตรวจสอบ `chain.id !== base.id`
   - ใช้ `useSwitchChain()` hook
   - เปลี่ยนเป็น Base Mainnet (8453) อัตโนมัติ

3. **Click "Deploy Contract" button**
   - ใน `DeployContract.tsx` component
   - เรียก `generateUniqueContract('simpleToken')`

4. **Generate unique parameters**
   - ใน `lib/contractTemplates.ts`
   - สร้าง random ID: `Math.floor(Math.random() * 10000)`
   - Parameters:
     ```typescript
     [
       `Token_${randomId}`,      // name
       `TKN${randomId}`,         // symbol
       18,                       // decimals
       1000000 + randomId        // initialSupply
     ]
     ```

5. **Send deployment fee**
   - ส่ง 0.0000003 ETH (~$0.001) ไปยัง fee collector
   - ใช้ `walletClient.sendTransaction()`
   - รอ transaction confirm: `publicClient.waitForTransactionReceipt()`

6. **Deploy contract**
   - ใช้ `walletClient.deployContract()`
   - Parameters:
     - `abi`: จาก `compiledContract.json`
     - `bytecode`: จาก `compiledContract.json`
     - `args`: unique parameters
   - รอ transaction confirm

7. **Display results**
   - แสดง transaction hash
   - แสดง contract address
   - Link ไปยัง BaseScan

### Dashboard Data Flow

1. **Check wallet connection**
   - `useAccount()` hook
   - ถ้าไม่ได้เชื่อม แสดง "Connect wallet" message

2. **Fetch balance**
   - ใช้ `useBalance()` hook จาก wagmi
   - ดึงข้อมูลจาก Base RPC

3. **Fetch transaction history**
   - API: `https://api.basescan.org/api`
   - Endpoint: `?module=account&action=txlist`
   - ต้องใช้ BaseScan API Key (optional)

4. **Calculate statistics**
   - Transaction count: `txData.result.length`
   - First activity: `txData.result[0].timeStamp`
   - Days active: `(Date.now() - firstTxDate) / (1000 * 60 * 60 * 24)`

5. **Display in cards**
   - Balance card (💰)
   - Transactions card (📊)
   - Days active card (📅)
   - Current block card (⛓️)

## 🎨 Customization Guide

### เปลี่ยนค่า Deployment Fee

แก้ไขใน `lib/config.ts`:

\`\`\`typescript
export const FEE_CONFIG = {
  collectorAddress: process.env.NEXT_PUBLIC_FEE_COLLECTOR_ADDRESS as \`0x\${string}\`,
  deploymentFee: '0.0000003', // เปลี่ยนตัวเลขนี้
} as const;
\`\`\`

**คำนวณค่า fee:**
- 0.0000003 ETH ≈ $0.001 (เมื่อ ETH = $3,300)
- ถ้าต้องการ $0.01 → `0.000003`
- ถ้าต้องการ $0.10 → `0.00003`

### เพิ่ม Contract Template ใหม่

1. เขียน Solidity contract ใน `contracts/`
2. Compile ด้วย `solc`:

\`\`\`javascript
// แก้ไข scripts/compileContract.js
const contractPath = path.join(__dirname, '../contracts/YourContract.sol');
\`\`\`

3. เพิ่ม template ใน `lib/contractTemplates.ts`:

\`\`\`typescript
export const yourTemplate: ContractTemplate = {
  name: 'Your Contract',
  description: 'Description here',
  bytecode: compiledYourContract.bytecode,
  abi: compiledYourContract.abi,
  generateParams: () => {
    // สร้าง unique parameters
    return [/* your params */];
  }
};

export const contractTemplates = {
  simpleToken: simpleTokenTemplate,
  yourContract: yourTemplate, // เพิ่มตรงนี้
};
\`\`\`

4. ใช้ใน `DeployContract.tsx`:

\`\`\`typescript
const { template, params } = generateUniqueContract('yourContract');
\`\`\`

### ปรับแต่งสี UI (Theme)

ปัจจุบันใช้ Blue/White theme:

**เปลี่ยนสีหลัก:**
\`\`\`tsx
// ใน app/page.tsx และ components/
from-blue-500 to-blue-600   → เปลี่ยนเป็นสีที่ต้องการ
border-blue-400/30          → เปลี่ยน border color
text-blue-400               → เปลี่ยน text color
\`\`\`

**ตัวอย่างเปลี่ยนเป็น Purple:**
\`\`\`tsx
// จาก
className="bg-gradient-to-r from-blue-500 to-blue-600"

// เป็น
className="bg-gradient-to-r from-purple-500 to-purple-600"
\`\`\`

### แก้ไข Layout และตำแหน่ง Components

**Main Page Layout** (`app/page.tsx`):
- Line 14-31: Header (Logo + ConnectWallet)
- Line 36-59: Navigation Tabs (Deploy / Dashboard)
- Line 62-100: Hero Section (แสดงเมื่อไม่ได้เชื่อม wallet)
- Line 103-108: Content Area (Deploy หรือ Dashboard)
- Line 112-140: Footer

**เพิ่ม Section ใหม่:**
\`\`\`tsx
// เพิ่มใน app/page.tsx
{isConnected && (
  <div className="mt-8">
    <YourNewComponent />
  </div>
)}
\`\`\`

## 🔧 Development Notes

### Smart Contract Development

**Compile Contract:**
\`\`\`bash
node scripts/compileContract.js
\`\`\`

**Output:**
- `lib/compiledContract.json`
- Contains: bytecode, abi, compiler version

**หมายเหตุ:**
- ต้อง compile ทุกครั้งที่แก้ contract
- bytecode และ ABI จะถูก import ใน `contractTemplates.ts`

### Testing Deployment

**Test บน Base Mainnet:**
1. ต้องมี ETH จริงบน Base Mainnet
2. ค่า fee: ~0.0000003 ETH
3. ค่า gas: ~0.0005-0.001 ETH (ขึ้นกับ gas price)

**Debug Mode:**
\`\`\`typescript
// ใน DeployContract.tsx
console.log('Deploying contract with unique ID:', uniqueId);
console.log('Parameters:', params);
console.log('Fee payment tx:', feeTx);
console.log('Contract deployment tx:', hash);
\`\`\`

### Environment Variables ทั้งหมด

\`\`\`env
# Required
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=ae9ca975630ad219e8616aba36946649
NEXT_PUBLIC_FEE_COLLECTOR_ADDRESS=0x549F33e7FED0b514b1DfEF8305746d8D379F3592

# Optional
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
NEXT_PUBLIC_BASE_CHAIN_ID=8453
NEXT_PUBLIC_BASESCAN_API_KEY=your_api_key_here
NEXT_PUBLIC_BASE_EXPLORER=https://basescan.org

# Not used (เก็บไว้เผื่อใช้ใน future)
FEE_COLLECTOR_PRIVATE_KEY=...
\`\`\`

## 🚢 Deployment

### Deploy to Vercel

**Via Dashboard:**
1. ไปที่ https://vercel.com/new
2. Import repository: `Kimzimi/basely`
3. Add Environment Variables:
   - `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
   - `NEXT_PUBLIC_FEE_COLLECTOR_ADDRESS`
   - `NEXT_PUBLIC_BASE_RPC_URL`
   - `NEXT_PUBLIC_BASE_CHAIN_ID`
4. Deploy

**Via CLI:**
\`\`\`bash
npx vercel
\`\`\`

**Production URL:** [basely-bs.vercel.app](https://basely-bs.vercel.app)

### Deploy to Other Platforms

**Netlify:**
\`\`\`bash
npm run build
# Upload .next/ folder
\`\`\`

**Docker:**
\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
\`\`\`

## 🔒 Security & Best Practices

### Security Checklist

✅ **DO:**
- ใช้ environment variables สำหรับ sensitive data
- ตรวจสอบ `.gitignore` มี `.env.local`
- ใช้ HTTPS สำหรับ production
- Validate user input
- Test บน testnet ก่อน mainnet

❌ **DON'T:**
- Commit `.env.local` ลง git
- Hard-code private keys
- ใช้ private keys ใน frontend code
- Deploy โดยไม่ทดสอบ

### Gas Optimization

**Contract Deployment Gas Cost:**
- ~0.0005-0.001 ETH (ขึ้นกับ gas price)
- SimpleToken.sol: ~7,438 bytes bytecode

**ลด Gas Cost:**
1. Optimize Solidity code (ใช้ `optimizer: true`)
2. ลดขนาด constructor parameters
3. Deploy ในช่วง gas price ต่ำ

## 📊 Monitoring & Analytics

### Track Deployments

**ดูข้อมูล deployment:**
1. Transaction hash → BaseScan
2. Contract address → BaseScan
3. Fee collection address → ตรวจสอบ balance

**Query deployed contracts:**
\`\`\`javascript
// ใน BaseScan API
https://api.basescan.org/api?module=account&action=txlist&address=YOUR_ADDRESS
\`\`\`

## 🐛 Troubleshooting

### Common Issues

**1. Wallet won't connect**
- ตรวจสอบ WALLETCONNECT_PROJECT_ID ถูกต้อง
- ลอง clear browser cache
- ตรวจสอบ wallet extension

**2. Network switch failed**
- เพิ่ม Base network ใน wallet manually
- Network Name: Base
- RPC URL: https://mainnet.base.org
- Chain ID: 8453
- Currency Symbol: ETH

**3. Contract deployment failed**
- ตรวจสอบมี ETH เพียงพอ (fee + gas)
- ลอง increase gas limit
- ตรวจสอบ contract code

**4. Build error**
- ลบ `.next/` และ `node_modules/`
- รัน `npm install` ใหม่
- ตรวจสอบ Node.js version (18+)

**5. Dashboard ไม่แสดงข้อมูล**
- ตรวจสอบ BaseScan API Key
- ตรวจสอบ API rate limit
- ดู console errors

## 📚 Resources

### Official Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Base Docs](https://docs.base.org)
- [Wagmi Docs](https://wagmi.sh)
- [Viem Docs](https://viem.sh)
- [Solidity Docs](https://docs.soliditylang.org)

### Base Chain Resources
- [Base Website](https://base.org)
- [BaseScan Explorer](https://basescan.org)
- [Base Bridge](https://bridge.base.org)
- [Base Faucet](https://www.coinbase.com/faucets/base-ethereum-goerli-faucet) (Testnet)

### APIs & Tools
- [WalletConnect](https://cloud.walletconnect.com/)
- [BaseScan API](https://basescan.org/apis)
- [OnchainKit](https://onchainkit.xyz/)

## 🤝 Contributing

Contributions welcome! เปิด issue หรือ PR ได้เลย

## 📝 License

MIT License - ใช้งานได้อย่างอิสระ

## 👨‍💻 Author

Created with Claude Code

---

**Live Demo:** [basely-bs.vercel.app](https://basely-bs.vercel.app)

**Repository:** [github.com/Kimzimi/basely](https://github.com/Kimzimi/basely)
