// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract Receipt1155 is ERC1155, Ownable {
    uint256 public nextTokenId = 1;

    // Store token URIs
    mapping(uint256 => string) private _tokenURIs;

    // Store number of barrels associated with each token
    mapping(uint256 => uint256) private _barrels;

    constructor() ERC1155("") Ownable(msg.sender) {}

    /**
     * @dev Mint a new receipt token.
     * @param to Recipient address
     * @param uri Metadata URI (IPFS)
     * @param barrels Number of barrels of oil in this receipt
     */
    function mintReceipt(
        address to,
        string memory uri,
        uint256 barrels
    ) external onlyOwner {
        require(barrels > 0, "Barrel count must be > 0");

        uint256 tokenId = nextTokenId++;
        _mint(to, tokenId, 1, ""); // 1 token = 1 receipt
        _setTokenURI(tokenId, uri);
        _barrels[tokenId] = barrels;
    }

    /// @notice Get the metadata URI for a given token ID
    function uri(uint256 tokenId) public view override returns (string memory) {
        return _tokenURIs[tokenId];
    }

    /// @notice Get number of barrels for a given token ID
    function getBarrels(uint256 tokenId) external view returns (uint256) {
        return _barrels[tokenId];
    }

    function _setTokenURI(uint256 tokenId, string memory newuri) internal {
        _tokenURIs[tokenId] = newuri;
    }
}
