const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyNFT", function () {
  it("mints and transfers", async function () {
    const [a, b] = await ethers.getSigners();
    const NFT = await ethers.getContractFactory("MyNFT");
    const nft = await NFT.deploy();
    await nft.mint(a.address);
    await nft.transferFrom(a.address, b.address, 0);
    expect(await nft.ownerOf(0)).to.equal(b.address);
  });
});
