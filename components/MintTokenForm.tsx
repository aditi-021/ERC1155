
import React, { useState, useCallback, useRef } from 'react';

interface MintTokenFormProps {
  onMint: (file: File, barrels: string) => Promise<void>;
  isMinting: boolean;
}

const MintTokenForm: React.FC<MintTokenFormProps> = ({ onMint, isMinting }) => {
  const [barrels, setBarrels] = useState<string>('');
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
  e.preventDefault();
  e.stopPropagation();
  setIsDragging(false);
  if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
    const droppedFile = e.dataTransfer.files[0];
    if (!droppedFile.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }
    setFile(droppedFile);
    e.dataTransfer.clearData();
  }
  }, []);


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
     if (selected) {
            if (!selected.type.startsWith('image/')) {
                alert('Please upload an image file');
                return;
            }
            setFile(selected);
        }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
        if (!file) {
            alert('Please select an image file');
            return;
        }
        try {
            await onMint(file, barrels);
            // Reset form after successful mint
            setBarrels('');
            setFile(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        } catch (error) {
            console.error('Error during minting:', error);
        }
  };
  
  const isButtonDisabled = isMinting || !file || !barrels || parseInt(barrels) <= 0;

  return (
    <main className="flex h-full grow flex-col items-center justify-center w-full max-w-2xl py-12">
      <form onSubmit={handleSubmit} className="flex flex-col gap-8 w-full">
        <h1 className="text-white tracking-tight text-3xl sm:text-4xl font-bold leading-tight text-center">Mint New Oil Barrel Token</h1>
        <div className="flex flex-col w-full gap-6 rounded-xl bg-white/5 p-6 sm:p-8 border border-white/10">
          <div className="flex flex-col">
            <p className="text-white text-base font-medium leading-normal pb-2">Upload Proof of Sale Receipt</p>
            <div
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className={`flex flex-col items-center gap-6 rounded-lg border-2 border-dashed ${isDragging ? 'border-primary' : 'border-[#3b3b54]'} px-6 py-10 hover:border-primary transition-colors cursor-pointer`}
              onClick={handleBrowseClick}
            >
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
              <div className="flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-4xl text-white/50">upload_file</span>
                {file ? (
  <div className="flex flex-col items-center gap-2">
    <img
      src={URL.createObjectURL(file)}
      alt="Uploaded Preview"
      className="w-40 h-40 object-cover rounded-lg border border-gray-600"
    />
    <p className="text-white text-lg font-bold leading-tight tracking-[-0.015em] text-center">
      {file.name}
    </p>
  </div>
) : (
                    <>
                    <p className="text-white text-lg font-bold leading-tight tracking-[-0.015em] text-center">Drag & drop receipt image</p>
                    <p className="text-white/70 text-sm font-normal leading-normal text-center">or click to browse</p>
                    </>
                )}
              </div>
              <button type="button" onClick={handleBrowseClick} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#282839] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-white/20 transition-colors">
                <span className="truncate">Browse Files</span>
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-end gap-4">
            <label className="flex flex-col min-w-40 flex-1">
              <p className="text-white text-base font-medium leading-normal pb-2">Number of Barrels Sold</p>
              <input 
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white/90 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#3b3b54] bg-[#1c1c27] focus:border-primary h-14 placeholder:text-white/40 p-[15px] text-base font-normal leading-normal transition-colors" 
                placeholder="e.g., 100" 
                type="number" 
                value={barrels}
                onChange={(e) => setBarrels(e.target.value)}
              />
            </label>
          </div>
           {error && <p className="text-red-400 text-center">{error}</p>}
        </div>
        <div className="flex pt-2 justify-center">
          <button type="submit" disabled={isButtonDisabled} className="flex w-full max-w-xs cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] transition-all duration-300 hover:shadow-glow-primary hover:brightness-110 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:shadow-none disabled:brightness-100">
            <span className="truncate">{isMinting ? 'Minting...' : 'Mint Token'}</span>
          </button>
        </div>
      </form>
    </main>
  );
};

export default MintTokenForm;
