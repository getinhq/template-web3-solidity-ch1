// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "@openzeppelin/contracts/token/ERC721/ERC721.sol";

contract MyNFT is ERC721 {
    uint256 private _nextId;
    constructor() ERC721("MyNFT", "MNFT") {}

    function mint(address to) external {
        // TODO
    }
}
