import { ethers } from 'ethers';

export const MNEE_CONTRACT_ADDRESS = '0x8ccedbAe4916b79da7F3F612EfB2EB93A2bFD6cF';

export const MNEE_ABI = [
  'function balanceOf(address owner) view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function approve(address spender, uint256 amount) returns (bool)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)',
  'function name() view returns (string)',
];

export class MNEEService {
  private provider: ethers.BrowserProvider | null = null;
  private contract: ethers.Contract | null = null;

  async connect() {
    if (typeof window.ethereum === 'undefined') {
      throw new Error('MetaMask is not installed');
    }

    this.provider = new ethers.BrowserProvider(window.ethereum);
    await this.provider.send('eth_requestAccounts', []);

    const signer = await this.provider.getSigner();
    this.contract = new ethers.Contract(MNEE_CONTRACT_ADDRESS, MNEE_ABI, signer);

    return await signer.getAddress();
  }

  async getBalance(address: string): Promise<string> {
    if (!this.contract) throw new Error('Not connected');

    const balance = await this.contract.balanceOf(address);
    return ethers.formatUnits(balance, 6);
  }

  async transfer(to: string, amount: string): Promise<string> {
    if (!this.contract) throw new Error('Not connected');

    const amountInWei = ethers.parseUnits(amount, 6);
    const tx = await this.contract.transfer(to, amountInWei);
    await tx.wait();

    return tx.hash;
  }

  async getWalletAddress(): Promise<string> {
    if (!this.provider) throw new Error('Not connected');
    const signer = await this.provider.getSigner();
    return await signer.getAddress();
  }

  isConnected(): boolean {
    return this.contract !== null;
  }
}

export const mneeService = new MNEEService();
