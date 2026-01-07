"use client";

import { useState, useEffect } from "react";
import { ethers } from "ethers";
import TicketMarketplaceJSON from "./contracts/TicketMarketplace.json";
import EventTicketJSON from "./contracts/EventTicket.json";
import { MARKETPLACE_ADDRESS, TICKET_ADDRESS } from "./contracts/config";


// Interface pour typer
interface TicketItem {
  id: number;
  seller: string;
  price: string;
}

export default function Home() {
  const [account, setAccount] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [myTickets, setMyTickets] = useState<number[]>([]);
  const [marketItems, setMarketItems] = useState<TicketItem[]>([]); // Liste des objets à vendre
  
  const [resaleInput, setResaleInput] = useState<{ [key: number]: string }>({});

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        setAccount(accounts[0]);
        setStatus("Connecté ! ✅");
      } catch (error) {
        console.error(error);
      }
    } else {
      alert("Installe Metamask !");
    }
  };

  const fetchData = async () => {
    if (!account) return;
    setStatus("Actualisation des données... 🔄");
    
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const ticketContract = new ethers.Contract(TICKET_ADDRESS, EventTicketJSON.abi, provider);
      const marketplaceContract = new ethers.Contract(MARKETPLACE_ADDRESS, TicketMarketplaceJSON.abi, provider);

      const myOwnedIds: number[] = [];
      const itemsForSale: TicketItem[] = [];

      for (let i = 1; i <= 20; i++) {
        
        try {
          const owner = await ticketContract.ownerOf(i);
          if (owner.toLowerCase() === account.toLowerCase()) {
            myOwnedIds.push(i);
          }
        } catch (err) {
        }

        try {
          const listing = await marketplaceContract.secondaryMarket(i);
          const isActive = listing[2];
          if (isActive) {
            itemsForSale.push({
              id: i,
              seller: listing[1],
              price: ethers.formatEther(listing[0]) // On convertit Wei en ETH
            });
          }
        } catch (err) {
          console.log("Erreur lecture market", err);
        }
      }
      
      setMyTickets(myOwnedIds);
      setMarketItems(itemsForSale);
      setStatus("Données à jour ! ✨");

    } catch (error) {
      console.error(error);
      setStatus("Erreur chargement.");
    }
  };

  useEffect(() => {
    if (account) fetchData();
  }, [account]);

  const buyTicket = async () => {
    if (!account) return;
    try {
      setLoading(true);
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const marketplaceContract = new ethers.Contract(MARKETPLACE_ADDRESS, TicketMarketplaceJSON.abi, signer);

      const tx = await marketplaceContract.buyInitialTicket(1, { value: ethers.parseEther("0.1") });
      setStatus("Mint en cours... ⏳");
      await tx.wait();
      
      await fetchData();
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const listTicket = async (tokenId: number) => {
    const priceStr = resaleInput[tokenId];
    if (!priceStr) return alert("Prix requis");

    try {
      setLoading(true);
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      
      const ticketContract = new ethers.Contract(TICKET_ADDRESS, EventTicketJSON.abi, signer);
      const marketplaceContract = new ethers.Contract(MARKETPLACE_ADDRESS, TicketMarketplaceJSON.abi, signer);

      // Approve
      const approved = await ticketContract.getApproved(tokenId);
      if (approved.toLowerCase() !== MARKETPLACE_ADDRESS.toLowerCase()) {
        setStatus("Approbation en cours... ✍️");
        const txApprove = await ticketContract.approve(MARKETPLACE_ADDRESS, tokenId);
        await txApprove.wait();
      }

      // List
      setStatus("Mise en vente... 💰");
      const txList = await marketplaceContract.listTicketForResale(tokenId, ethers.parseEther(priceStr));
      await txList.wait();

      await fetchData();
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const buySecondHand = async (item: TicketItem) => {
    try {
      setLoading(true);
      setStatus(`Achat du ticket #${item.id} à ${item.seller.slice(0,4)}...`);
      
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const marketplaceContract = new ethers.Contract(MARKETPLACE_ADDRESS, TicketMarketplaceJSON.abi, signer);

      const priceWei = ethers.parseEther(item.price);
      const tx = await marketplaceContract.buyResaleTicket(item.id, { value: priceWei });
      
      setStatus("Transaction envoyée... ⏳");
      await tx.wait();
      
      setStatus("Achat réussi ! 🎉");
      await fetchData();
      setLoading(false);

    } catch (error) {
      console.error(error);
      setStatus("Erreur achat occasion ❌");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white font-sans p-8">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
            NFT Market
          </h1>
          {!account ? (
            <button onClick={connectWallet} className="bg-blue-600 px-6 py-2 rounded-full font-bold hover:bg-blue-700">
              Connexion Wallet
            </button>
          ) : (
            <div className="flex items-center gap-4">
               <span className="text-yellow-400 text-sm animate-pulse">{status}</span>
               <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
                 👤 {account.slice(0,6)}...
               </div>
            </div>
          )}
        </div>

        {account && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-300 border-b border-gray-700 pb-2">1. Billetterie Officielle</h2>
              <div className="bg-gradient-to-b from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700 shadow-lg">
                <h3 className="text-2xl font-bold mb-2">Concert VIP</h3>
                <p className="text-gray-400 mb-6">Prix fixe : 0.1 ETH</p>
                <button 
                  onClick={buyTicket} disabled={loading}
                  className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 disabled:opacity-50"
                >
                  {loading ? "..." : "Acheter Neuf (Mint)"}
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-300 border-b border-gray-700 pb-2">2. Mes Billets 🎒</h2>
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                {myTickets.length === 0 && <p className="text-gray-500 italic">Vide.</p>}
                {myTickets.map(id => (
                  <div key={id} className="bg-slate-800 p-4 rounded-lg border border-slate-600">
                    <p className="font-bold text-lg mb-2">Ticket #{id}</p>
                    <div className="flex gap-2">
                      <input 
                        type="number" placeholder="Prix ETH"
                        className="bg-slate-900 border border-slate-700 rounded px-2 py-1 w-24 text-sm"
                        onChange={(e) => setResaleInput({...resaleInput, [id]: e.target.value})}
                      />
                      <button 
                        onClick={() => listTicket(id)} disabled={loading}
                        className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded text-sm font-bold flex-1"
                      >
                        Vendre
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-300 border-b border-gray-700 pb-2">3. Marché d'Occasion ♻️</h2>
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                {marketItems.length === 0 && <p className="text-gray-500 italic">Aucune annonce pour le moment.</p>}
                {marketItems.map(item => (
                  <div key={item.id} className="bg-slate-800 p-4 rounded-lg border border-slate-600 shadow-md relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-green-600 text-xs px-2 py-1">En Vente</div>
                    <p className="font-bold text-lg">Ticket #{item.id}</p>
                    <p className="text-sm text-gray-400 mb-3">Vendeur : {item.seller.slice(0,6)}...</p>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-green-400">{item.price} ETH</span>
                      
                      {item.seller.toLowerCase() === account?.toLowerCase() ? (
                        <span className="text-xs text-gray-500 italic">C'est votre annonce</span>
                      ) : (
                        <button 
                          onClick={() => buySecondHand(item)} disabled={loading}
                          className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-bold text-sm"
                        >
                          Acheter
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}
