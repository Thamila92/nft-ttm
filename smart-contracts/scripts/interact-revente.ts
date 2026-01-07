import { ethers } from "hardhat";

async function main() {
    const TICKET_ADDRESS = "0x7f15c04786126BaccEF35Edd1edE23f7496BA193";
    const MARKETPLACE_ADDRESS = "0xECCC70c077c4cE49F98e7fd9792A307e6Ef91F51";

    const signers = await ethers.getSigners();
    const deployer = signers[0];
    
    const seller = signers.length > 1 ? signers[1] : deployer;
    const buyer = signers.length > 2 ? signers[2] : deployer;

    const ticket = await ethers.getContractAt("EventTicket", TICKET_ADDRESS);
    const marketplace = await ethers.getContractAt("TicketMarketplace", MARKETPLACE_ADDRESS);

    console.log("--- DÉBUT DE LA SIMULATION REVENTE (SEPOLIA) ---");
    console.log("Compte utilisé :", deployer.address);

    console.log("\n 1 Achat d'un billet neuf...");
    const mintPrice = ethers.parseEther("0.1");

    const txBuy = await marketplace.connect(seller).buyInitialTicket(1, { value: mintPrice });
    console.log("Transaction envoyée... (Attente validation)");
    
    const receipt = await txBuy.wait();
    console.log("Achat confirmé.");

    if(!receipt) throw new Error("Pas de reçu de transaction");
    
    const filter = ticket.filters.Transfer(undefined, seller.address);
    const events = await ticket.queryFilter(filter, receipt.blockNumber);
    const lastEvent = events[events.length - 1]; 
    
    const tokenId = lastEvent.args[2]; 
    
    console.log(`Token ID récupéré via les événements : ${tokenId}`);

    console.log("\ 2 Approbation du Marketplace...");
    const txApprove = await ticket.connect(seller).approve(MARKETPLACE_ADDRESS, tokenId);
    await txApprove.wait();
    console.log("Marketplace approuvé.");

    const resalePrice = ethers.parseEther("0.001"); 
    console.log(`\n 3 Mise en vente pour ${ethers.formatEther(resalePrice)} ETH...`);
    const txList = await marketplace.connect(seller).listTicketForResale(tokenId, resalePrice);
    await txList.wait();
    console.log("Billet listé.");

    console.log("\n 4 Rachat du billet (Revente)...");
    
    try {
        const txResell = await marketplace.connect(buyer).buyResaleTicket(tokenId, { value: resalePrice });
        await txResell.wait();
        console.log("Vente réussie !");
    } catch (error) {
        console.log("Erreur lors du rachat");
        console.error(error);
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});