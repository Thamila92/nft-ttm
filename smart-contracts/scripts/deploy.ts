import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Déploiement des contrats avec le compte :", deployer.address);

  const loyalty = await ethers.deployContract("LoyaltyManager");
  await loyalty.waitForDeployment();
  console.log("LoyaltyManager déployé à l'adresse :", await loyalty.getAddress());

  const ticket = await ethers.deployContract("EventTicket", [deployer.address]);
  await ticket.waitForDeployment();
  console.log("EventTicket déployé à l'adresse    :", await ticket.getAddress());

  const marketplace = await ethers.deployContract("TicketMarketplace", [
    await ticket.getAddress(),
    await loyalty.getAddress(),
  ]);
  await marketplace.waitForDeployment();
  const marketplaceAddress = await marketplace.getAddress();
  console.log("TicketMarketplace déployé à l'adresse :", marketplaceAddress);

  console.log("Configuration des permissions...");
  const tx = await ticket.setMarketplace(marketplaceAddress);
  await tx.wait(); 

  console.log("Configuration terminée [OK]");
}

// Gestion des erreurs
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});