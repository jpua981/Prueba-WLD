import { createPublicClient, http, formatEther } from "viem";
import { defineChain } from "viem";

// 🪙 Contrato oficial de Worldcoin en World Chain Mainnet
const WLD_CONTRACT = "0x2cFc85d8E48F8EAB294be644d9e25C3030863003";

// 🌐 Definición de red World Chain
const worldChain = defineChain({
  id: 480,
  name: "World Chain Mainnet",
  network: "worldchain-mainnet",
  nativeCurrency: {
    decimals: 18,
    name: "Worldcoin",
    symbol: "WLD",
  },
  rpcUrls: {
    default: {
      http: [
        "https://worldchain-mainnet.blockpi.network/v1/rpc/public",
        "https://worldchain-mainnet.g.alchemy.com/public",
      ],
    },
  },
});

// 🧮 ABI directo (sin importar de viem)
const erc20Abi = [
  {
    constant: true,
    inputs: [{ name: "_owner", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "balance", type: "uint256" }],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
];

// 🔍 Consulta del balance real en World Chain
export async function fetchWorldTokens(address: string) {
  if (!address) return [];

  try {
    const client = createPublicClient({
      chain: worldChain,
      transport: http(worldChain.rpcUrls.default.http[0]),
    });

    const balance = await client.readContract({
      address: WLD_CONTRACT as `0x${string}`,
      abi: erc20Abi,
      functionName: "balanceOf",
      args: [address as `0x${string}`],
    });

    const balanceInWLD = parseFloat(formatEther(balance));

    return [
      {
        symbol: "WLD",
        name: "Worldcoin",
        balance: balanceInWLD,
        priceUsd: 2.41,
      },
    ];
  } catch (err) {
    console.error("❌ Error obteniendo balance en World Chain:", err);
    return [];
  }
}
