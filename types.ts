
import { type ethers } from 'ethers';

export interface Token {
  id: string;
  barrels: number;
  imageUrl: string;
}

export interface MintResult {
  tokenId: string;
  barrels: number;
  imageUrl: string;
  transactionHash: string;
}

export interface WindowWithEthereum extends Window {
    ethereum?: ethers.Eip1193Provider;
}
