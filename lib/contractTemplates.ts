import compiledContract from './compiledContract.json';

// Contract bytecode และ ABI templates

export interface ContractTemplate {
  name: string;
  description: string;
  bytecode: string;
  abi: unknown[];
  generateParams: (feeCollectorAddress: string) => unknown[];
}

// Simple Token Template with unique parameters - ใช้ bytecode จาก compiled contract
export const simpleTokenTemplate: ContractTemplate = {
  name: 'Simple Token',
  description: 'ERC20-like token with basic transfer and mint functionality',
  bytecode: compiledContract.bytecode,
  abi: compiledContract.abi,
  generateParams: (feeCollectorAddress: string) => {
    // สร้างพารามิเตอร์ที่ unique สำหรับแต่ละการ deploy
    const randomId = Math.floor(Math.random() * 10000);

    return [
      `Token_${randomId}`, // name
      `TKN${randomId}`, // symbol
      18, // decimals
      1000000 + randomId, // initial supply (will be multiplied by 10^18)
      feeCollectorAddress // fee collector address
    ];
  }
};

// เพิ่ม template อื่นๆ ได้ที่นี่
export const contractTemplates = {
  simpleToken: simpleTokenTemplate,
  // สามารถเพิ่ม template อื่นๆ ได้
};

// ฟังก์ชันช่วยสร้าง contract ที่ unique
export function generateUniqueContract(
  templateName: keyof typeof contractTemplates,
  feeCollectorAddress: string
) {
  const template = contractTemplates[templateName];
  const params = template.generateParams(feeCollectorAddress);

  return {
    template,
    params,
    uniqueId: `${templateName}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
  };
}
