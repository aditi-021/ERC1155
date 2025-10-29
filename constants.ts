
// NOTE: This is a placeholder address and ABI. Replace with your actual contract details.
export const CONTRACT_ADDRESS = "0x1234567890123456789012345678901234567890";

export const CONTRACT_ABI = [
    // A simplified mint function
    "function mint(uint256 amount, string memory metadataUri) returns (uint256)",

    // ERC-1155 standard functions and events
    "function uri(uint256 id) view returns (string)",
    "function balanceOf(address account, uint256 id) view returns (uint256)",
    "function balanceOfBatch(address[] accounts, uint256[] ids) view returns (uint256[])",

    "event TransferSingle(address indexed operator, address indexed from, address indexed to, uint256 id, uint256 value)",
];

// NOTE: Replace with your actual Pinata JWT
export const PINATA_JWT = "YOUR_PINATA_JWT_HERE";
export const IPFS_GATEWAY = "https://gateway.pinata.cloud/ipfs/";
