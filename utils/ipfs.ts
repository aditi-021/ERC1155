
import { PINATA_JWT } from '../constants';

const PINATA_API_URL = 'https://api.pinata.cloud/pinning/pinFileToIPFS';

// Uploads a file (e.g., an image) to IPFS via Pinata
export const uploadFileToIPFS = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(PINATA_API_URL, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${PINATA_JWT}`,
        },
        body: formData,
    });

    if (!response.ok) {
        throw new Error('Failed to upload file to IPFS');
    }

    const result = await response.json();
    return result.IpfsHash;
};

// Uploads a JSON object to IPFS via Pinata
export const uploadJsonToIPFS = async (json: object): Promise<string> => {
    const blob = new Blob([JSON.stringify(json)], { type: 'application/json' });
    const file = new File([blob], 'metadata.json');
    
    return uploadFileToIPFS(file);
};
