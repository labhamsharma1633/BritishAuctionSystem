import ActivityLog from "./ActivityLog";
import BidForm from "./BidForm";
import BidTable from "./BidTable";
import DetailsGrid from "./DetailsGrid";
import { formatCurrency, formatDate } from "../utils/formatters";

function AuctionDetailsPanel({
  bids,
  bidForm,
  loadingDetails,
  selectedAuction,
  selectedAuctionStatus,
  submittingBid,
  onBidInputChange,
  onPlaceBid
}) {
  return (
    <section className="panel details-panel">
      <div className="panel-heading">
        <h2>Auction Details</h2>
        <span>Matches `/api/auctions/:id` and `/api/bids/:auctionId`</span>
      </div>

      {loadingDetails ? <p className="empty-state">Loading auction details...</p> : null}

      {!loadingDetails && !selectedAuction ? (
        <p className="empty-state">Select an auction to view details and bids.</p>
      ) : null}

      {!loadingDetails && selectedAuction ? (
        <>
          <DetailsGrid
            selectedAuction={selectedAuction}
            selectedAuctionStatus={selectedAuctionStatus}
          />

          <div className="detail-lines">
            <p>
              <strong>Name:</strong> {selectedAuction.name}
            </p>
            <p>
              <strong>Start Time:</strong> {formatDate(selectedAuction.startTime)}
            </p>
            <p>
              <strong>Bid Close Time:</strong> {formatDate(selectedAuction.bidCloseTime)}
            </p>
            <p>
              <strong>Forced Close Time:</strong> {formatDate(selectedAuction.forcedCloseTime)}
            </p>
            <p>
              <strong>Auction ID:</strong> {selectedAuction._id}
            </p>
            <p>
              <strong>Lowest Bid:</strong> {formatCurrency(selectedAuction.lowestBid)}
            </p>
          </div>

          <div className="two-column">
            <BidForm
              bidForm={bidForm}
              selectedAuctionStatus={selectedAuctionStatus}
              submittingBid={submittingBid}
              onChange={onBidInputChange}
              onSubmit={onPlaceBid}
            />

            <BidTable bids={bids} />
          </div>

          <ActivityLog activityLog={selectedAuction.activityLog} />
        </>
      ) : null}
    </section>
  );
}

export default AuctionDetailsPanel;
