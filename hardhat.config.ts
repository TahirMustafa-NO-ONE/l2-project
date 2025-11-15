import hardhatToolboxViemPlugin from "@nomicfoundation/hardhat-toolbox-viem";
import { defineConfig } from "hardhat/config";

// mark string literals as SensitiveString (Hardhat v3)
type SensitiveString = string & { __brand: "SensitiveString" };
const ss = (v: string) => v as SensitiveString;

export default defineConfig({
  plugins: [hardhatToolboxViemPlugin],
  solidity: {
    profiles: {
      default: { version: "0.8.28" },
      production: {
        version: "0.8.28",
        settings: { optimizer: { enabled: true, runs: 200 } },
      },
    },
  },
  networks: {
    hardhatMainnet: { type: "edr-simulated", chainType: "l1" },
    hardhatOp: { type: "edr-simulated", chainType: "op" },
    sepolia: {
      type: "http",
      chainType: "l1",
      url: ss("https://eth-sepolia.g.alchemy.com/v2/RIxUYIF3vqfjwVRXXtE5S"),
      accounts: [ss("0xe1721a91b33a6c890056b425de6d2c64ae97692200cf1ef3bd442d00354f60c7")],
    },
    optimismSepolia: {
      type: "http",
      chainType: "op",
      url: ss("https://opt-sepolia.g.alchemy.com/v2/RIxUYIF3vqfjwVRXXtE5S"),
      accounts: [ss("0xe1721a91b33a6c890056b425de6d2c64ae97692200cf1ef3bd442d00354f60c7")],
    },
  },
});