require("@nomicfoundation/hardhat-toolbox");

const DEPLOYER_PRIVATE_KEY = "1c0a2d56818a574a34d0a4443c6163b02d6295a25e3dbe96782164cd2805dffa";

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
    solidity: "0.8.20",
    networks: {
        monadTestnet: {
            url: "https://testnet-rpc.monad.xyz/",
            chainId: 10143,
            accounts: [DEPLOYER_PRIVATE_KEY],
        },
    },
};
