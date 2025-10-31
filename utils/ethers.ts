
import { ethers, type BrowserProvider, type Signer, Contract, type TransactionReceipt } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI, IPFS_GATEWAY } from '../constants';
import { type Token, type WindowWithEthereum } from '../types';

export const connectWallet = async (): Promise<{ signer: Signer; address: string }> => {
    const windowWithEthereum = window as WindowWithEthereum;
    if (!windowWithEthereum.ethereum) {
        throw new Error("No crypto wallet found. Please install it.");
    }

    // // Add network check
    // const chainId = await windowWithEthereum.ethereum.request({ method: 'eth_chainId' });
    // if (chainId !== '92870') { // e.g. '0x1' for mainnet, '0xaa36a7' for Sepolia
    //     await windowWithEthereum.ethereum.request({
    //         method: 'wallet_switchEthereumChain',
    //         params: [{ chainId: '92870' }],
    //     });
    // }

    const provider = new ethers.BrowserProvider(windowWithEthereum.ethereum);
    const signer = await provider.getSigner();
    const address = await signer.getAddress();
    return { signer, address };
};


export const getContract = (signer: Signer): Contract => {
    return new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
};

export const mintToken = async (
  signer: Signer,
  barrels: string,
  metadataUri: string
): Promise<TransactionReceipt | null> => {
  const contract = getContract(signer);
  try {
    const userAddress = await signer.getAddress();
    const tx = await contract.mintReceipt(userAddress, metadataUri, parseInt(barrels));
    const receipt = await tx.wait();
    return receipt;
  } catch (error) {
    console.error("Error minting token:", error);
    return null;
  }
};


export const getOwnedTokens = async (provider: BrowserProvider, address: string): Promise<Token[]> => {
    const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
    const tokens: Token[] = [];

    try {
        const transferEvents = await contract.queryFilter(contract.filters.TransferSingle(null, null, address));
        const tokenIds = [...new Set(transferEvents.map(event => (event as ethers.EventLog).args.id.toString()))];
        
        const accounts = Array(tokenIds.length).fill(address);
        const balances = await contract.balanceOfBatch(accounts, tokenIds);
        
        const ownedTokenIds = tokenIds.filter((_, index) => balances[index] > 0);

        for (const id of ownedTokenIds) {
            try {
                const uri = await contract.uri(id);
                if (uri) {
                    const metadataUrl = uri.replace('ipfs://', IPFS_GATEWAY);
                    const response = await fetch(metadataUrl);
                    const metadata = await response.json();
                    
                    const barrelsAttribute = metadata.attributes.find((attr: any) => attr.trait_type === "Barrels");
                    
                    tokens.push({
                        id: id.toString(),
                        barrels: barrelsAttribute ? barrelsAttribute.value : 0,
                        imageUrl: metadata.image.replace('ipfs://', IPFS_GATEWAY),
                    });
                }
            } catch (e) {
                console.error(`Failed to fetch metadata for token ${id}`, e);
            }
        }
    } catch (error) {
        console.error("Error fetching owned tokens:", error);
    }
    
    return tokens.sort((a, b) => parseInt(b.id) - parseInt(a.id));
};
