// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract EventTicket is ERC721, Ownable {
    
    uint256 private _nextTokenId;

    address public marketplaceAddress;

    constructor(address _marketplaceAddress) ERC721("EventTicket", "TICKET") {
        marketplaceAddress = _marketplaceAddress;
    }

    function mintTicket(address recipient) external returns (uint256) {
        require(msg.sender == marketplaceAddress, "Seul le shop peut creer des billets");
        
        _nextTokenId++;
        uint256 newItemId = _nextTokenId;

        _mint(recipient, newItemId);

        return newItemId;
    }

    function setMarketplace(address _marketplace) external onlyOwner {
        marketplaceAddress = _marketplace;
    }
}