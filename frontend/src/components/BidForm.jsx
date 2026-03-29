function BidForm({
  bidForm,
  selectedAuctionStatus,
  submittingBid,
  onChange,
  onSubmit
}) {
  return (
    <div>
      <h3>Place Bid</h3>
      <form className="form-grid compact" onSubmit={onSubmit}>
        <label>
          Bidder Name
          <input
            name="bidderName"
            value={bidForm.bidderName}
            onChange={onChange}
            placeholder="Supplier A"
            required
          />
        </label>

        <label>
          Amount
          <input
            type="number"
            min="0"
            step="0.01"
            name="amount"
            value={bidForm.amount}
            onChange={onChange}
            placeholder="25000"
            required
          />
        </label>

        <button
          className="primary-button"
          type="submit"
          disabled={
            submittingBid ||
            selectedAuctionStatus === "CLOSED" ||
            selectedAuctionStatus === "FORCED_CLOSED"
          }
        >
          {submittingBid ? "Submitting..." : "Place Bid"}
        </button>
      </form>
    </div>
  );
}

export default BidForm;
