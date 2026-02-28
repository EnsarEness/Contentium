export const CONTRACT_ADDRESS = "0x38951B950a21d1F67De57f43b366875C16aA78C5";

export const MONAD_TESTNET = {
    chainId: "0x279F", // 10143 in hex
    chainName: "Monad Testnet",
    nativeCurrency: { name: "MON", symbol: "MON", decimals: 18 },
    rpcUrls: ["https://testnet-rpc.monad.xyz/"],
    blockExplorerUrls: ["https://testnet.monadexplorer.com/"],
};

export const CONTRACT_ABI = [
    "function buyTokens() external payable",
    "function spendForContent() external",
    "function balanceOf(address account) external view returns (uint256)",
    "function symbol() external view returns (string)",
    "function TOKENS_PER_MON() external view returns (uint256)",
    "function COST_PER_GENERATE() external view returns (uint256)",
    "event TokensPurchased(address indexed buyer, uint256 monAmount, uint256 tokenAmount)",
    "event ContentGenerated(address indexed user, uint256 cost)",
];
