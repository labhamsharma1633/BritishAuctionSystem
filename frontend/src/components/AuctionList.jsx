import { getAuctionStatus } from "../utils/auction";
import { formatCurrency, formatDate } from "../utils/formatters";

function AuctionList({
  auctions,
  loadingAuctions,
  selectedAuctionId,
  onSelectAuction
}) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>Auction List</h2>
        <span>{auctions.length} total</span>
      </div>

      <div className="auction-list">
        {loadingAuctions ? <p className="empty-state">Loading auctions...</p> : null}

        {!loadingAuctions && auctions.length === 0 ? (
          <p className="empty-state">No auctions found yet.</p>
        ) : null}

        {auctions.map((auction) => {
          const status = getAuctionStatus(auction);
          const isSelected = selectedAuctionId === auction._id;

          return (
            <button
              type="button"
              key={auction._id}
              className={`auction-card ${isSelected ? "selected" : ""}`}
              onClick={() => onSelectAuction(auction._id)}
            >
              <div className="auction-card-top">
                <strong>{auction.name}</strong>
                <span className={`status-pill status-${status.toLowerCase()}`}>
                  {status.replace("_", " ")}
                </span>
              </div>
              <p>ID: {auction._id}</p>
              <p>Bid Close: {formatDate(auction.bidCloseTime)}</p>
              <p>Lowest Bid: {formatCurrency(auction.lowestBid)}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default AuctionList;
