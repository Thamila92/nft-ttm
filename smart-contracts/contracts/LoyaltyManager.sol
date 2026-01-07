// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/access/Ownable.sol";

contract LoyaltyManager is Ownable {
    mapping(address => bool) public isPartner;

    function setPartnerStatus(address _partner, bool _status) external onlyOwner {
        isPartner[_partner] = _status;
    }

    function isVip(address _user) external view returns (bool) {
        return isPartner[_user];
    }
}