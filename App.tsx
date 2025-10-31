
import React, { useState, useEffect, useCallback } from 'react';
import { type Signer, type TransactionReceipt, ethers } from 'ethers';
import { type Token, type MintResult, type WindowWithEthereum } from './types';
import { connectWallet, getOwnedTokens, mintToken } from './utils/ethers';
import { uploadFileToIPFS, uploadJsonToIPFS } from './utils/ipfs';
import ConnectWalletModal from './components/ConnectWalletModal';
import MintTokenForm from './components/MintTokenForm';
import MintingProgressModal from './components/MintingProgressModal';
import Header from './components/Header';
import TokenGrid from './components/TokenGrid';
import MintSuccessDisplay from './components/MintSuccessDisplay';

type MintingStatus = 'idle' | 'uploading' | 'minting' | 'success';

function App() {
    const [account, setAccount] = useState<string | null>(null);
    const [signer, setSigner] = useState<Signer | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [tokens, setTokens] = useState<Token[]>([]);
    const [isLoadingTokens, setIsLoadingTokens] = useState<boolean>(false);
    const [mintingStatus, setMintingStatus] = useState<MintingStatus>('idle');
    const [lastMintResult, setLastMintResult] = useState<MintResult | null>(null);
    const [showMintForm, setShowMintForm] = useState<boolean>(false);


    const handleConnectWallet = async () => {
        try {
            setError(null);
            const { signer, address } = await connectWallet();
            setSigner(signer);
            setAccount(address);
        } catch (err: any) {
            setError(err.message || "An unexpected error occurred.");
        }
    };
    
    const handleDisconnect = () => {
        setAccount(null);
        setSigner(null);
        setTokens([]);
    };

    const fetchTokens = useCallback(async () => {
        if (!account) return;
        setIsLoadingTokens(true);
        try {
            const windowWithEthereum = window as WindowWithEthereum;
            const provider = new ethers.BrowserProvider(windowWithEthereum.ethereum!);
            const ownedTokens = await getOwnedTokens(provider, account);
            setTokens(ownedTokens);
        } catch (err) {
            console.error("Failed to fetch tokens", err);
        } finally {
            setIsLoadingTokens(false);
        }
    }, [account]);

    useEffect(() => {
        fetchTokens();
    }, [fetchTokens]);


    const handleMint = async (file: File, barrels: string) => {
        if (!signer || !account) {
            setError("Please connect your wallet first.");
            return;
        }

        setMintingStatus('uploading');
        try {
            const imageCid = await uploadFileToIPFS(file);
            const imageUrl = `ipfs://${imageCid}`;

            const metadata = {
                name: `Oil Barrel Token`,
                description: `A proof-of-sale token for ${barrels} barrels of oil.`,
                image: imageUrl,
                attributes: [
                    {
                        trait_type: "Barrels",
                        value: barrels,
                    },
                ],
            };

            const metadataCid = await uploadJsonToIPFS(metadata);
            const metadataUri = `ipfs://${metadataCid}`;

            setMintingStatus('minting');
            const receipt: TransactionReceipt | null = await mintToken(signer, barrels, metadataUri);
            
            if (receipt && receipt.logs) {
                 const iface = new ethers.Interface(['event TransferSingle(address indexed operator, address indexed from, address indexed to, uint256 id, uint256 value)']);
                 const transferLog = receipt.logs.map(log => {
                     try { return iface.parseLog(log as any); } catch (e) { return null; }
                 }).find(log => log?.name === 'TransferSingle');

                 if (transferLog) {
                    const tokenId = transferLog.args.id.toString();
                    setLastMintResult({
                        tokenId,
                        barrels,
                        imageUrl: imageUrl.replace('ipfs://', 'https://gateway.pinata.cloud/ipfs/'),
                        transactionHash: receipt.hash,
                    });
                    setMintingStatus('success');
                    await fetchTokens(); 
                 } else {
                     throw new Error("Could not find TransferSingle event in transaction receipt.");
                 }
            } else {
                throw new Error("Minting transaction failed or receipt was not found.");
            }
        } catch (err: any) {
            console.error("Minting failed:", err);
            setError(err.message || "An error occurred during minting.");
            setMintingStatus('idle');
        }
    };

    const closeSuccessMessage = () => {
        setLastMintResult(null);
        setMintingStatus('idle');

    }
    
    if (!account) {
        return <ConnectWalletModal connectWallet={handleConnectWallet} error={error} />;
    }

    const isMintingInProgress = mintingStatus === 'uploading' || mintingStatus === 'minting';

    return (
        <>
            {isMintingInProgress && <MintingProgressModal />}
            <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
                <Header address={account} onDisconnect={handleDisconnect} onMintClick={() => setShowMintForm((prev) => !prev)} />
                 <div className="px-4 sm:px-10 md:px-20 lg:px-40 flex flex-1 justify-center py-5">
                    <div className="layout-content-container flex flex-col items-center w-full max-w-[960px] flex-1">
                        {lastMintResult && <MintSuccessDisplay result={lastMintResult} onClose={closeSuccessMessage} />}
                        
                        {showMintForm && mintingStatus !== 'success' && mintingStatus !== 'minting' && (
                            <MintTokenForm onMint={handleMint} isMinting={isMintingInProgress} />
                        )}
                        
                        <TokenGrid tokens={tokens} isLoading={isLoadingTokens} />
                    </div>
                </div>
            </div>
        </>
    );
}

export default App;
