import { loadFixture } from "@nomicfoundation/hardhat-toolbox/network-helpers";
import { expect } from "chai";
import { ethers } from "hardhat";

describe("EventTicket", function () {
  async function deployTicketFixture() {
    const [owner, marketplace, buyer] = await ethers.getSigners();

    // On récupère le "moule" (Factory) du contrat
    const EventTicket = await ethers.getContractFactory("EventTicket");
    
    // CORRECTION ICI : On utilise bien "EventTicket" pour déployer
    const ticket = await EventTicket.deploy(marketplace.address);

    return { ticket, owner, marketplace, buyer };
  }

  describe("Deployment", function () {
    it("Devrait définir la bonne adresse du marketplace", async function () {
      const { ticket, marketplace } = await loadFixture(deployTicketFixture);
      expect(await ticket.marketplaceAddress()).to.equal(marketplace.address);
    });

    it("Devrait avoir le bon nom et symbole", async function () {
      const { ticket } = await loadFixture(deployTicketFixture);
      expect(await ticket.name()).to.equal("EventTicket");
      expect(await ticket.symbol()).to.equal("TICKET");
    });
  });

  describe("Minting", function () {
    it("Devrait permettre au Marketplace de créer un billet", async function () {
      const { ticket, marketplace, buyer } = await loadFixture(deployTicketFixture);

      // On connecte le contrat au compte "marketplace" pour simuler un appel venant de lui
      await ticket.connect(marketplace).mintTicket(buyer.address);

      // Vérifie que l'acheteur a bien reçu 1 billet
      expect(await ticket.balanceOf(buyer.address)).to.equal(1);
    });

    it("Devrait INTERDIRE à quelqu'un d'autre de créer un billet", async function () {
      const { ticket, buyer } = await loadFixture(deployTicketFixture);

      // On essaie de minter avec le compte "buyer", ça doit échouer
      await expect(
        ticket.connect(buyer).mintTicket(buyer.address)
      ).to.be.revertedWith("Seul le shop peut creer des billets");
    });
  });
  
  describe("Administration", function () {
      it("Devrait permettre à l'owner de changer l'adresse du marketplace", async function () {
          const { ticket, owner, buyer } = await loadFixture(deployTicketFixture);
          
          // L'owner change l'adresse pour celle du buyer
          await ticket.connect(owner).setMarketplace(buyer.address);
          
          expect(await ticket.marketplaceAddress()).to.equal(buyer.address);
      });
  });
});