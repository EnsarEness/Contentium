// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ContentiumToken is ERC20, Ownable {
    uint256 public constant TOKENS_PER_MON = 10;
    uint256 public constant COST_PER_GENERATE = 5 * 10**18; // 5 CTM

    event TokensPurchased(address indexed buyer, uint256 monAmount, uint256 tokenAmount);
    event ContentGenerated(address indexed user, uint256 cost);

    constructor() ERC20("Contentium Token", "CTM") Ownable(msg.sender) {
        // Deployer gets 10000 CTM initial supply
        _mint(msg.sender, 10000 * 10**18);
    }

    // Buy CTM with MON: 1 MON = 10 CTM
    function buyTokens() external payable {
        require(msg.value > 0, "Send MON to buy tokens");
        uint256 tokenAmount = msg.value * TOKENS_PER_MON;
        _mint(msg.sender, tokenAmount);
        emit TokensPurchased(msg.sender, msg.value, tokenAmount);
    }

    // Spend 5 CTM to generate content (burns tokens)
    function spendForContent() external {
        require(balanceOf(msg.sender) >= COST_PER_GENERATE, "Not enough CTM tokens");
        _burn(msg.sender, COST_PER_GENERATE);
        emit ContentGenerated(msg.sender, COST_PER_GENERATE);
    }

    // Owner can withdraw MON from contract
    function withdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }
}
