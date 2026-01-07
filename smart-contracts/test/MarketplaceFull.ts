import { loadFixture } from "@nomicfoundation/hardhat-toolbox/network-helpers";
import { expect } from "chai";
import { ethers } from "hardhat";

describe("Marketplace & Loyalty System", function () {
  async function deployFixture() {
    const [deployer, alice, bob] = await ethers.getSigners();

    // 1. Loyalty
    const LoyaltyManager = await ethers.getContractFactory("LoyaltyManager");
    const loyalty = await LoyaltyManager.deploy();

    // 2. Ticket
    const EventTicket = await ethers.getContractFactory("EventTicket");
    const ticket = await EventTicket.deploy(deployer.address); 

    // 3. Marketplace
    const TicketMarketplace = await ethers.getContractFactory("TicketMarketplace");
    const marketplace = await TicketMarketplace.deploy(await ticket.getAddress(), await loyalty.getAddress());

    // 4. Setup : Le ticket autorise le marketplace à créer des billets
    await ticket.setMarketplace(await marketplace.getAddress());

    return { ticket, marketplace, loyalty, deployer, alice, bob };
  }

  it("Cycle complet : Achat -> VIP -> Revente avec réduction", async function () {
    const { ticket, marketplace, loyalty, alice, bob, deployer } = await loadFixture(deployFixture);
    const mintPrice = ethers.parseEther("0.1");
    const resalePrice = ethers.parseEther("1.0");

    // --- Alice achète un billet ---
    // Note: on passe 1 comme eventId fictif
    await marketplace.connect(alice).buyInitialTicket(1, { value: mintPrice });
    
    // Alice autorise le marketplace à gérer son ticket (obligatoire avant revente)
    await ticket.connect(alice).approve(await marketplace.getAddress(), 1);

    // Alice met en vente
    await marketplace.connect(alice).listTicketForResale(1, resalePrice);

    // --- Alice devient VIP ---
    await loyalty.setPartnerStatus(alice.address, true);

    // --- Bob achète le billet ---
    // On capture la balance du projet (deployer) avant
    const oldProjectBal = await ethers.provider.getBalance(deployer.address);
    
    await marketplace.connect(bob).buyResaleTicket(1, { value: resalePrice });

    // --- Vérification Commission ---
    // Normalement 5% de 1.0 ETH = 0.05 ETH.
    // Mais Alice est VIP (50% reduc) = 0.025 ETH de commission pour le projet.
    const newProjectBal = await ethers.provider.getBalance(deployer.address);
    const profit = newProjectBal - oldProjectBal;

    expect(profit).to.equal(ethers.parseEther("0.025"));
    
    // Vérifier que Bob a bien le ticket
    expect(await ticket.ownerOf(1)).to.equal(bob.address);
  });
});