import { apiRequest } from "./apiClient";

export async function fetchAuctions() {
  const data = await apiRequest("/auctions");
  return data.auctions || [];
}

export async function fetchAuctionById(auctionId) {
  const data = await apiRequest(`/auctions/${auctionId}`);
  return data.auction || null;
}

export async function fetchBidsByAuction(auctionId) {
  const data = await apiRequest(`/bids/${auctionId}`);
  return data.bids || [];
}

export async function createAuction(form) {
  const payload = {
    ...form,
    triggerWindow: Number(form.triggerWindow),
    extensionTime: Number(form.extensionTime)
  };

  const data = await apiRequest("/auctions/create", {
    method: "POST",
    body: JSON.stringify(payload)
  });

  return data.auction;
}

export async function placeBid({ auctionId, bidderName, amount }) {
  return apiRequest("/bids/place", {
    method: "POST",
    body: JSON.stringify({
      auctionId,
      bidderName,
      amount: Number(amount)
    })
  });
}
