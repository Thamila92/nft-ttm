// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

interface IEventTicket {
    function mintTicket(address to) external returns (uint256);
    function transferFrom(address from, address to, uint256 tokenId) external;
    function ownerOf(uint256 tokenId) external view returns (address);
}

interface ILoyaltyManager {
    function isVip(address user) external view returns (bool);
}

contract TicketMarketplace is Ownable {
    IEventTicket ticketContract;
    ILoyaltyManager loyaltyContract;
    
    uint256 public baseCommissionPercent = 5; 

    struct Listing {
        uint256 price;
        address seller;
        bool isActive;
    }

    mapping(uint256 => Listing) public secondaryMarket;

    event TicketListed(uint256 indexed tokenId, uint256 price, address seller);
    event TicketSold(uint256 indexed tokenId, address buyer, uint256 price);

    constructor(address _ticketAddress, address _loyaltyAddress) Ownable() {
        ticketContract = IEventTicket(_ticketAddress);
        loyaltyContract = ILoyaltyManager(_loyaltyAddress);
    }

    function buyInitialTicket(uint256 _eventId) external payable {
        uint256 ticketPrice = 0.1 ether; 
        require(msg.value >= ticketPrice, "Montant insuffisant");

        ticketContract.mintTicket(msg.sender);
    }

    
    function listTicketForResale(uint256 _tokenId, uint256 _price) external {
        require(ticketContract.ownerOf(_tokenId) == msg.sender, "Vous n'etes pas le proprietaire");
        require(_price > 0, "Le prix doit etre positif");

        secondaryMarket[_tokenId] = Listing(_price, msg.sender, true);
        
        emit TicketListed(_tokenId, _price, msg.sender);
    }

    function buyResaleTicket(uint256 _tokenId) external payable {
        Listing storage item = secondaryMarket[_tokenId]; 
        require(item.isActive, "Ce billet n'est pas en vente");
        require(msg.value >= item.price, "Prix insuffisant");

        uint256 commissionFee = (item.price * baseCommissionPercent) / 100;
        
        if (loyaltyContract.isVip(item.seller)) {
            commissionFee = commissionFee / 2; 
        }

        uint256 sellerAmount = item.price - commissionFee;

        item.isActive = false;

        payable(item.seller).transfer(sellerAmount);
        payable(owner()).transfer(commissionFee); 

        ticketContract.transferFrom(item.seller, msg.sender, _tokenId);
        
        emit TicketSold(_tokenId, msg.sender, item.price);
    }
}