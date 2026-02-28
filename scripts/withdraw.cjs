const hre = require("hardhat");

async function main() {
    const CONTRACT_ADDRESS = "0x38951B950a21d1F67De57f43b366875C16aA78C5";

    const contract = await hre.ethers.getContractAt(
        ["function withdraw() external", "function owner() view returns (address)"],
        CONTRACT_ADDRESS
    );

    const balance = await hre.ethers.provider.getBalance(CONTRACT_ADDRESS);
    console.log(`Contract MON bakiyesi: ${hre.ethers.formatEther(balance)} MON`);

    if (balance === 0n) {
        console.log("Contract'ta çekilecek MON yok.");
        return;
    }

    console.log("Çekiliyor...");
    const tx = await contract.withdraw();
    await tx.wait();
    console.log(`✅ ${hre.ethers.formatEther(balance)} MON cüzdanına çekildi!`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
