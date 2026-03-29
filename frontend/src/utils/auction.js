export function getAuctionStatus(auction) {
  if (!auction) return "UNKNOWN";

  const now = Date.now();
  const forcedCloseTime = new Date(auction.forcedCloseTime).getTime();
  const bidCloseTime = new Date(auction.bidCloseTime).getTime();

  if (Number.isFinite(forcedCloseTime) && now > forcedCloseTime) {
    return "FORCED_CLOSED";
  }

  if (Number.isFinite(bidCloseTime) && now > bidCloseTime) {
    return "CLOSED";
  }

  return auction.status || "ACTIVE";
}
