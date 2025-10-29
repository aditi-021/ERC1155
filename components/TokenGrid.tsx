
import React from 'react';
import { type Token } from '../types';
import TokenCard from './TokenCard';

interface TokenGridProps {
    tokens: Token[];
    isLoading: boolean;
}

const TokenGrid: React.FC<TokenGridProps> = ({ tokens, isLoading }) => {
    return (
        <div className='w-full max-w-[960px]'>
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">My Tokens ({isLoading ? '...' : tokens.length})</h2>
            {isLoading ? (
                 <div className="flex justify-center items-center p-10"><p>Loading your tokens...</p></div>
            ) : tokens.length > 0 ? (
                <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-4 p-4">
                    {tokens.map(token => (
                        <TokenCard key={token.id} token={token} />
                    ))}
                </div>
            ) : (
                <div className="p-4 text-center text-gray-400">
                    <p>You don't own any tokens yet. Mint one to get started!</p>
                </div>
            )}
        </div>
    );
};

export default TokenGrid;
