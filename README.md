# Basely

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
- **Styling**: Tailwind CSS
- **Web3**: Wagmi, Viem, OnchainKit
- **Blockchain**: Base Mainnet
- **Smart Contracts**: Solidity 0.8.30

## 📋 Prerequisites

- Node.js 18+
- MetaMask หรือกระเป๋าเงินที่รองรับ WalletConnect
- ETH บน Base Mainnet สำหรับค่า gas

## 🚀 Getting Started

### 1. Clone และติดตั้ง dependencies

\`\`\`bash
cd basegm
npm install
\`\`\`

### 2. ตั้งค่า Environment Variables

Copy `.env.example` เป็น `.env.local`:

\`\`\`bash
cp .env.example .env.local
\`\`\`

แก้ไขไฟล์ `.env.local` และใส่ค่าต่อไปนี้:

\`\`\`env
# WalletConnect Project ID
# สร้างได้ที่: https://cloud.walletconnect.com/
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id

# Address ที่จะรับค่า deployment fee
NEXT_PUBLIC_FEE_COLLECTOR_ADDRESS=0xYourAddress

# BaseScan API Key (optional - สำหรับดึงข้อมูล tx history)
# สมัครได้ที่: https://basescan.org/myapikey
NEXT_PUBLIC_BASESCAN_API_KEY=your_api_key
\`\`\`

### 3. Compile Smart Contract

\`\`\`bash
node scripts/compileContract.js
\`\`\`

### 4. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

\`\`\`
basegm/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Main page
├── components/            # React components
│   ├── ConnectWallet.tsx  # Wallet connection button
│   ├── Dashboard.tsx      # Wallet stats dashboard
│   ├── DeployContract.tsx # Contract deployment form
│   └── providers.tsx      # Web3 providers wrapper
├── contracts/             # Solidity contracts
│   └── SimpleToken.sol    # ERC20-like token contract
├── lib/                   # Utility libraries
│   ├── config.ts          # App configuration
│   ├── wagmi.ts           # Wagmi configuration
│   ├── contractTemplates.ts # Contract templates
│   └── compiledContract.json # Compiled bytecode & ABI
├── scripts/               # Helper scripts
│   └── compileContract.js # Contract compilation script
└── .claude/              # Claude Code settings
    └── settings.json     # Auto-approve settings
\`\`\`

## 🎯 How It Works

### Contract Deployment Flow

1. ผู้ใช้เชื่อม wallet (MetaMask, Coinbase Wallet, etc.)
2. ระบบตรวจสอบและเปลี่ยนไป Base network อัตโนมัติ
3. คลิกปุ่ม "Deploy Contract"
4. ระบบส่งค่า fee (~$0.001) ไปยัง fee collector address
5. Deploy contract ด้วยพารามิเตอร์ที่ unique (name, symbol, supply แตกต่างกันทุกครั้ง)
6. แสดง transaction hash และ contract address

### Unique Contract Generation

แต่ละครั้งที่ deploy จะสร้างพารามิเตอร์ใหม่:

\`\`\`typescript
{
  name: "Token_1234",        // Random ID
  symbol: "TKN1234",         // Random ID
  decimals: 18,
  initialSupply: 1001234     // Base + Random
}
\`\`\`

## 🎨 Customization

### เปลี่ยนค่า Deployment Fee

แก้ไขใน `lib/config.ts`:

\`\`\`typescript
export const FEE_CONFIG = {
  deploymentFee: '0.0000003', // ~$0.001 USD (ปรับตามราคา ETH)
}
\`\`\`

### เพิ่ม Contract Templates

เพิ่มใน `lib/contractTemplates.ts`:

\`\`\`typescript
export const newTemplate: ContractTemplate = {
  name: 'My New Contract',
  bytecode: '0x...',
  abi: [...],
  generateParams: () => [/* unique params */]
};
\`\`\`

### ปรับแต่ง UI

- Colors: แก้ไขใน Tailwind classes (`bg-blue-500`, `text-blue-400`, etc.)
- Layout: แก้ไข `app/page.tsx` และ component files

## 🔒 Security Notes

⚠️ **สำคัญ:**
- **อย่า commit** `.env.local` ลง git
- เก็บ `FEE_COLLECTOR_PRIVATE_KEY` เป็นความลับ
- ใช้งานบน testnet ก่อนเสมอ (Base Sepolia)
- ตรวจสอบ contract code ก่อน deploy จริง

## 📝 License

MIT
