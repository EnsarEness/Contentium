const hre = require("hardhat");

async function main() {
    console.log("Deploying ContentiumToken to Monad Testnet...");

    const ContentiumToken = await hre.ethers.getContractFactory("ContentiumToken");
    const token = await ContentiumToken.deploy();
    await token.waitForDeployment();

    const address = await token.getAddress();
    console.log(`✅ ContentiumToken deployed at: ${address}`);
    console.log(`Explorer: https://testnet.monadexplorer.com/address/${address}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
