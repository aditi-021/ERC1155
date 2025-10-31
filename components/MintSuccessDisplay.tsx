
import React from 'react';
import { type MintResult } from '../types';

interface MintSuccessDisplayProps {
    result: MintResult;
    onClose: () => void;
}

const MintSuccessDisplay: React.FC<MintSuccessDisplayProps> = ({ result, onClose }) => {
    return (
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 mb-10 backdrop-blur-sm">
            <div className="flex flex-col items-stretch justify-start rounded-xl @xl:flex-row @xl:items-start">
                <div className="w-full @xl:w-1/3 flex-shrink-0">
                    <div className="w-full bg-center bg-no-repeat aspect-[4/3] bg-cover rounded-xl" style={{ backgroundImage: `url("${result.imageUrl}")` }}></div>
                </div>
                <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-4 py-4 @xl:px-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-[#34d399] text-sm font-bold leading-normal">SUCCESS!</p>
                            <p className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">Mint Successful</p>
                        </div>
                        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                    <div className="grid grid-cols-1">
                        <div className="col-span-1 grid grid-cols-[120px_1fr] border-t border-t-white/10 py-4">
                            <p className="text-gray-400 text-sm font-normal leading-normal">Token ID</p>
                            <p className="text-white text-sm font-medium leading-normal">{result.tokenId}</p>
                        </div>
                        <div className="col-span-1 grid grid-cols-[120px_1fr] border-t border-t-white/10 py-4">
                            <p className="text-gray-400 text-sm font-normal leading-normal">Barrels Minted</p>
                            <p className="text-white text-sm font-medium leading-normal">{result.barrels.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 justify-between border-t border-t-white/10 pt-4">
                        <p className="text-gray-400 text-sm font-normal leading-normal">Your new token is available in your wallet.</p>
                        <a className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 bg-primary/20 hover:bg-primary/40 text-white text-sm font-medium leading-normal transition-colors" href={`https://explorer-watr-testnet.cogitus.io/tx/${result.transactionHash}`} target="_blank" rel="noopener noreferrer">
                            <span className="truncate">View on Explorer</span>
                            <span className="material-symbols-outlined text-base ml-2">open_in_new</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MintSuccessDisplay;
