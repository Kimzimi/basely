const solc = require('solc');
const fs = require('fs');
const path = require('path');

// อ่าน Solidity source code
const contractPath = path.join(__dirname, '../contracts/SimpleToken.sol');
const source = fs.readFileSync(contractPath, 'utf8');

// Input สำหรับ compiler
const input = {
  language: 'Solidity',
  sources: {
    'SimpleToken.sol': {
      content: source,
    },
  },
  settings: {
    outputSelection: {
      '*': {
        '*': ['abi', 'evm.bytecode'],
      },
    },
    optimizer: {
      enabled: true,
      runs: 200,
    },
  },
};

console.log('Compiling SimpleToken.sol...');

// Compile contract
const output = JSON.parse(solc.compile(JSON.stringify(input)));

// ตรวจสอบ errors
if (output.errors) {
  output.errors.forEach((err) => {
    console.error(err.formattedMessage);
  });

  // ถ้ามี error ที่ร้ายแรง ให้หยุด
  const hasError = output.errors.some(err => err.severity === 'error');
  if (hasError) {
    process.exit(1);
  }
}

// ดึง compiled contract
const contract = output.contracts['SimpleToken.sol']['SimpleToken'];
const abi = contract.abi;
const bytecode = contract.evm.bytecode.object;

// บันทึกลง file
const outputPath = path.join(__dirname, '../lib/compiledContract.json');
const outputData = {
  abi,
  bytecode: '0x' + bytecode,
  contractName: 'SimpleToken',
  compiler: {
    version: solc.version(),
    timestamp: new Date().toISOString(),
  },
};

fs.writeFileSync(outputPath, JSON.stringify(outputData, null, 2));

console.log('✓ Contract compiled successfully!');
console.log('✓ Output saved to:', outputPath);
console.log('✓ Bytecode length:', bytecode.length);
console.log('✓ ABI functions:', abi.length);
