function AuctionForm({ form, submittingAuction, onChange, onSubmit }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>Create Auction</h2>
        <span>Matches `/api/auctions/create`</span>
      </div>

      <form className="form-grid" onSubmit={onSubmit}>
        <label>
          Auction Name
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="Office Furniture RFQ"
            required
          />
        </label>

        <label>
          Start Time
          <input
            type="datetime-local"
            name="startTime"
            value={form.startTime}
            onChange={onChange}
            required
          />
        </label>

        <label>
          Bid Close Time
          <input
            type="datetime-local"
            name="bidCloseTime"
            value={form.bidCloseTime}
            onChange={onChange}
            required
          />
        </label>

        <label>
          Forced Close Time
          <input
            type="datetime-local"
            name="forcedCloseTime"
            value={form.forcedCloseTime}
            onChange={onChange}
            required
          />
        </label>

        <label>
          Trigger Window (minutes)
          <input
            type="number"
            min="0"
            name="triggerWindow"
            value={form.triggerWindow}
            onChange={onChange}
            placeholder="5"
            required
          />
        </label>

        <label>
          Extension Time (minutes)
          <input
            type="number"
            min="0"
            name="extensionTime"
            value={form.extensionTime}
            onChange={onChange}
            placeholder="10"
            required
          />
        </label>

        <button className="primary-button" type="submit" disabled={submittingAuction}>
          {submittingAuction ? "Creating..." : "Create Auction"}
        </button>
      </form>
    </section>
  );
}

export default AuctionForm;
