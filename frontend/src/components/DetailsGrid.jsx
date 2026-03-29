import { formatCurrency } from "../utils/formatters";

function DetailsGrid({ selectedAuction, selectedAuctionStatus }) {
  return (
    <div className="details-grid">
      <div className="stat-box">
        <span>Status</span>
        <strong>{selectedAuctionStatus.replace("_", " ")}</strong>
      </div>
      <div className="stat-box">
        <span>Lowest Bid</span>
        <strong>{formatCurrency(selectedAuction.lowestBid)}</strong>
      </div>
      <div className="stat-box">
        <span>Trigger Window</span>
        <strong>{selectedAuction.triggerWindow} min</strong>
      </div>
      <div className="stat-box">
        <span>Extension Time</span>
        <strong>{selectedAuction.extensionTime} min</strong>
      </div>
    </div>
  );
}

export default DetailsGrid;
