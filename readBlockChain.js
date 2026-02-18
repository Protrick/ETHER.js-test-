const { ethers } = require("ethers");

const provider = new ethers.JsonRpcProvider(
  `https://mainnet.infura.io/v3/8337ec8e610b417ea5418c53ec02e142`
);

const querryBC = async() => {
    const block = await provider.getBlock();
    console.log("current block:", block);
}

querryBC();