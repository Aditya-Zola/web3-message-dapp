import { ethers } from "ethers";
import hre from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  // ✅ Ambil RPC langsung dari .env
  const rpcUrl = process.env.SEPOLIA_RPC as string;
  const privateKey = process.env.PRIVATE_KEY as string;

  if (!rpcUrl || !privateKey) {
    throw new Error("RPC URL atau PRIVATE_KEY tidak ditemukan di .env");
  }

  const provider = new ethers.JsonRpcProvider(rpcUrl);
  const wallet = new ethers.Wallet(privateKey, provider);

  const artifact = await hre.artifacts.readArtifact("Message");

  const factory = new ethers.ContractFactory(
    artifact.abi,
    artifact.bytecode,
    wallet
  );

  const contract = await factory.deploy("Hello Web3!");
  await contract.waitForDeployment();

  console.log(
    "✅ Message contract deployed to:",
    await contract.getAddress()
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
