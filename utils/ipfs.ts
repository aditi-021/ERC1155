import { PINATA_JWT } from '../constants';

export const uploadFileToIPFS = async (file: File): Promise<string> => {
    console.log('Uploading file to IPFS:', file.name);
    try {
        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${PINATA_JWT}`
            },
            body: formData
        });

        if (!res.ok) {
            const error = await res.json();
            console.error('IPFS Upload Error:', error);
            throw new Error(`Failed to upload to IPFS: ${error.message || 'Unknown error'}`);
        }

        const data = await res.json();
        return data.IpfsHash;
    } catch (error) {
        console.error('Error uploading to IPFS:', error);
        throw error;
    }
};

export const uploadJsonToIPFS = async (json: any): Promise<string> => {
    try {
        const res = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${PINATA_JWT}`
            },
            body: JSON.stringify(json)
        });

        if (!res.ok) {
            const error = await res.json();
            console.error('IPFS JSON Upload Error:', error);
            throw new Error(`Failed to upload JSON to IPFS: ${error.message || 'Unknown error'}`);
        }

        const data = await res.json();
        return data.IpfsHash;
    } catch (error) {
        console.error('Error uploading JSON to IPFS:', error);
        throw error;
    }
};