function PageHeader({ loadingAuctions, onRefresh }) {
  return (
    <header className="page-header">
      <div>
        <p className="eyebrow">Auction Management System</p>
        <h1>Clean panel for  backend workflow</h1>
        <p className="subtext">
          Easily create and control auctions, track real-time bidding activity, and analyze supplier performance with a streamlined dashboard.

        </p>
      </div>
      <button
        className="secondary-button"
        type="button"
        onClick={onRefresh}
        disabled={loadingAuctions}
      >
        {loadingAuctions ? "Refreshing..." : "Refresh Auctions"}
      </button>
    </header>
  );
}

export default PageHeader;
