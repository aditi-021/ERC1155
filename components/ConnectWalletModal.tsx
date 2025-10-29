
import React from 'react';

interface ConnectWalletModalProps {
  connectWallet: () => Promise<void>;
  error: string | null;
}

const ConnectWalletModal: React.FC<ConnectWalletModalProps> = ({ connectWallet, error }) => {
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 h-full w-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDuEuTT9z63hi2fkHcHpDbzABHQAkPL0QYHCSYzSF-SIgqzoUiw9yVGp6ew5oXtgiUcdl-NYk6slWNPrGV4YeIpRvseisE2FMcRWOP50wK31Sox4_-Kzqj9KU-AvpYs9gJR9dKMJ-ME3SNGasyHqdK5nRtKUijN2GaoZd34ltN5103F0aB5n0pJIWtBFLH9gxQ3arVsKDlG3JF8aKzkmHCI2Grs7-74cO4irexaummKTQIxJtvHUGown3V9nunSTeTMN2GVR9F41jG3')" }}></div>
      <div className="absolute inset-0 z-10 bg-black/60 backdrop-blur-md"></div>
      
      <div className="relative z-20 flex w-full max-w-lg flex-col items-center justify-center p-4">
        <div className="w-full rounded-xl border border-white/10 bg-[#1A1A2E]/80 p-8 shadow-[0_0_30px_rgba(74,0,224,0.3)] backdrop-blur-xl">
          <div className="flex flex-col items-stretch justify-start">
            <div className="flex w-full flex-col items-stretch justify-center gap-2 text-center">
              <h1 className="text-3xl font-bold tracking-tight text-white">Connect Your Wallet</h1>
              <p className="text-base font-normal leading-normal text-gray-300">Please connect your wallet to access the oil tokenization dashboard.</p>
              {error && <p className="text-red-400 mt-2">{error}</p>}
            </div>
          </div>
          
          <div className="my-8 h-px w-full bg-white/10"></div>
          
          <div className="flex w-full flex-col items-stretch gap-3">
            <button 
              onClick={connectWallet}
              className="flex h-12 min-w-[84px] cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-lg bg-primary px-5 text-base font-bold leading-normal tracking-[0.015em] text-white shadow-[0_0_20px_rgba(74,0,224,0.5)] transition-all hover:bg-opacity-90 hover:shadow-[0_0_30px_rgba(74,0,224,0.7)]"
            >
              <span className="truncate">Connect Wallet</span>
              <span className="material-symbols-outlined">wallet</span>
            </button>
            <p className="py-2 text-center text-sm text-gray-400">Or connect with a specific provider</p>
            <button onClick={connectWallet} className="flex h-12 min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[#282839] px-5 text-base font-medium leading-normal text-white transition-colors hover:bg-[#3a3a4f]">
              <span className="truncate">MetaMask</span>
            </button>
            <button className="flex h-12 min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[#282839] px-5 text-base font-medium leading-normal text-white transition-colors hover:bg-[#3a3a4f] opacity-50 cursor-not-allowed">
              <span className="truncate">WalletConnect</span>
            </button>
            <button className="flex h-12 min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[#282839] px-5 text-base font-medium leading-normal text-white transition-colors hover:bg-[#3a3a4f] opacity-50 cursor-not-allowed">
              <span className="truncate">Coinbase Wallet</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectWalletModal;
