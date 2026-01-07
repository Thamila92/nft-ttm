import { ethers } from "hardhat";

async function main() {

    const TICKET_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512"; 
    const MARKETPLACE_ADDRESS = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0"; 
    //const LOYALTY_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; 

    const [deployer, buyer] = await ethers.getSigners();

    const ticket = await ethers.getContractAt("EventTicket", TICKET_ADDRESS);
    const marketplace = await ethers.getContractAt("TicketMarketplace", MARKETPLACE_ADDRESS);

    console.log("--------------------------------------------------");
    console.log("Interaction avec les contrats déployés...");
    console.log("Acheteur simulé :", buyer.address);


    const balanceBefore = await ticket.balanceOf(buyer.address);
    console.log(`Solde de billets avant achat : ${balanceBefore.toString()}`);

    console.log("Tentative d'achat d'un billet (0.1 ETH)...");

    const price = ethers.parseEther("0.1");
    const tx = await marketplace.connect(buyer).buyInitialTicket(1, { value: price });
    
    await tx.wait();
    console.log("Achat confirmé ! Transaction hash:", tx.hash);

    const balanceAfter = await ticket.balanceOf(buyer.address);
    console.log(`Solde de billets après achat : ${balanceAfter.toString()}`);

    if (balanceAfter > balanceBefore) {
        console.log("Succès : Le NFT a bien été livré !");
    } else {
        console.log("Erreur : Le solde n'a pas bougé.");
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});