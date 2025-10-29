
import React from 'react';

const MintingProgressModal: React.FC = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>
            <style>{`
                .loader {
                    width: 64px;
                    height: 64px;
                    border-radius: 50%;
                    position: relative;
                    animation: rotate 1s linear infinite
                }
                .loader::before, .loader::after {
                    content: "";
                    box-sizing: border-box;
                    position: absolute;
                    inset: 0px;
                    border-radius: 50%;
                    border: 5px solid #FFF;
                    animation: prixClipFix 2s linear infinite ;
                }
                .loader::after {
                    border-color: #1313ec;
                    animation: prixClipFix 2s linear infinite , rotate 0.5s linear infinite reverse;
                    inset: 6px;
                }
                @keyframes rotate {
                    0% {transform: rotate(0deg)}
                    100% {transform: rotate(360deg)}
                }
                @keyframes prixClipFix {
                    0% {clip-path:polygon(50% 50%,0 0,0 0,0 0,0 0,0 0)}
                    25% {clip-path:polygon(50% 50%,0 0,100% 0,100% 0,100% 0,100% 0)}
                    50% {clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,100% 100%,100% 100%)}
                    75% {clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,0 100%,0 100%)}
                    100% {clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,0 100%,0 0)}
                }
            `}</style>
            <div className="relative flex flex-col items-center gap-6 rounded-xl w-full max-w-lg p-8 sm:p-12 text-center shadow-2xl shadow-primary/10" style={{ background: 'rgba(16, 16, 34, 0.5)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <div className="loader"></div>
                <div className="flex flex-col gap-2">
                    <h1 className="text-white tracking-light text-[32px] font-bold leading-tight">Minting Your Token</h1>
                    <p className="text-white/80 text-base font-normal leading-normal">
                        Transaction submitted. Awaiting confirmation on the blockchain.
                    </p>
                    <p className="text-sm text-white/60">Please keep this window open. This process can take a few minutes.</p>
                </div>
                
            </div>
        </div>
    );
};

export default MintingProgressModal;
