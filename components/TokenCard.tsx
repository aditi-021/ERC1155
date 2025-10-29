
import React from 'react';
import { type Token } from '../types';

interface TokenCardProps {
    token: Token;
}

const TokenCard: React.FC<TokenCardProps> = ({ token }) => {
    return (
        <div 
            className="bg-cover bg-center flex flex-col gap-3 rounded-xl justify-end p-4 aspect-[3/4] group border border-transparent hover:border-primary transition-all duration-300" 
            style={{ backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 100%), url("${token.imageUrl}")` }}
        >
            <p className="text-white text-base font-bold leading-tight">ID: {token.id}</p>
            <p className="text-gray-300 text-sm">{token.barrels.toLocaleString()} Barrels</p>
        </div>
    );
};

export default TokenCard;
