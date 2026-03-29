import { formatCurrency, formatDate } from "../utils/formatters";

function BidTable({ bids }) {
  return (
    <div>
      <h3>Ranked Bids</h3>
      {bids.length === 0 ? (
        <p className="empty-state left">No bids available.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Supplier</th>
                <th>Amount</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {bids.map((bid) => (
                <tr key={bid._id}>
                  <td>{bid.rank}</td>
                  <td>{bid.supplierId}</td>
                  <td>{formatCurrency(bid.amount)}</td>
                  <td>{formatDate(bid.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default BidTable;
