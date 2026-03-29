import { useEffect, useMemo, useState } from "react";
import AlertMessage from "./components/AlertMessage";
import AuctionDetailsPanel from "./components/AuctionDetailsPanel";
import AuctionForm from "./components/AuctionForm";
import AuctionList from "./components/AuctionList";
import PageHeader from "./components/PageHeader";
import { initialAuctionForm, initialBidForm } from "./constants/forms";
import {
  createAuction,
  fetchAuctionById,
  fetchAuctions,
  fetchBidsByAuction,
  placeBid
} from "./services/auctionApi";
import { getAuctionStatus } from "./utils/auction";

function App() {
  const [auctionForm, setAuctionForm] = useState(initialAuctionForm);
  const [bidForm, setBidForm] = useState(initialBidForm);
  const [auctions, setAuctions] = useState([]);
  const [selectedAuctionId, setSelectedAuctionId] = useState("");
  const [selectedAuction, setSelectedAuction] = useState(null);
  const [bids, setBids] = useState([]);
  const [loadingAuctions, setLoadingAuctions] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [submittingAuction, setSubmittingAuction] = useState(false);
  const [submittingBid, setSubmittingBid] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const selectedAuctionStatus = useMemo(
    () => getAuctionStatus(selectedAuction),
    [selectedAuction]
  );

  async function loadAuctions(preferredAuctionId) {
    setLoadingAuctions(true);
    setError("");
    try {
      const list = await fetchAuctions();
      setAuctions(list);

      const nextSelectedId =
        preferredAuctionId || selectedAuctionId || list[0]?._id || "";
      if (nextSelectedId) {
        setSelectedAuctionId(nextSelectedId);
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoadingAuctions(false);
    }
  }

  async function loadAuctionDetails(auctionId) {
    if (!auctionId) {
      setSelectedAuction(null);
      setBids([]);
      return;
    }

    setLoadingDetails(true);
    setError("");
    try {
      const [auction, rankedBids] = await Promise.all([
        fetchAuctionById(auctionId),
        fetchBidsByAuction(auctionId)
      ]);
      setSelectedAuction(auction);
      setBids(rankedBids);
    } catch (requestError) {
      setError(requestError.message);
      setSelectedAuction(null);
      setBids([]);
    } finally {
      setLoadingDetails(false);
    }
  }

  useEffect(() => {
    loadAuctions();
  }, []);

  useEffect(() => {
    if (selectedAuctionId) {
      loadAuctionDetails(selectedAuctionId);
    }
  }, [selectedAuctionId]);

  function handleAuctionInputChange(event) {
    const { name, value } = event.target;
    setAuctionForm((current) => ({
      ...current,
      [name]: value
    }));
  }

  function handleBidInputChange(event) {
    const { name, value } = event.target;
    setBidForm((current) => ({
      ...current,
      [name]: value
    }));
  }

  async function handleCreateAuction(event) {
    event.preventDefault();
    setSubmittingAuction(true);
    setError("");
    setSuccess("");

    try {
      const createdAuction = await createAuction(auctionForm);
      const createdAuctionId = createdAuction?._id || "";
      setSuccess("Auction created successfully.");
      setAuctionForm(initialAuctionForm);
      await loadAuctions(createdAuctionId);
      if (createdAuctionId) {
        await loadAuctionDetails(createdAuctionId);
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmittingAuction(false);
    }
  }

  async function handlePlaceBid(event) {
    event.preventDefault();
    if (!selectedAuctionId) {
      setError("Select an auction before placing a bid.");
      return;
    }

    setSubmittingBid(true);
    setError("");
    setSuccess("");

    try {
      await placeBid({
        auctionId: selectedAuctionId,
        bidderName: bidForm.bidderName,
        amount: bidForm.amount
      });

      setSuccess("Bid placed successfully.");
      setBidForm(initialBidForm);
      await loadAuctionDetails(selectedAuctionId);
      await loadAuctions(selectedAuctionId);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmittingBid(false);
    }
  }

  return (
    <div className="page-shell">
      <PageHeader
        loadingAuctions={loadingAuctions}
        onRefresh={() => loadAuctions(selectedAuctionId)}
      />

      <AlertMessage type="error" message={error} />
      <AlertMessage type="success" message={success} />

      <main className="content-grid">
        <AuctionForm
          form={auctionForm}
          submittingAuction={submittingAuction}
          onChange={handleAuctionInputChange}
          onSubmit={handleCreateAuction}
        />

        <AuctionList
          auctions={auctions}
          loadingAuctions={loadingAuctions}
          selectedAuctionId={selectedAuctionId}
          onSelectAuction={setSelectedAuctionId}
        />

        <AuctionDetailsPanel
          bids={bids}
          bidForm={bidForm}
          loadingDetails={loadingDetails}
          selectedAuction={selectedAuction}
          selectedAuctionStatus={selectedAuctionStatus}
          submittingBid={submittingBid}
          onBidInputChange={handleBidInputChange}
          onPlaceBid={handlePlaceBid}
        />
      </main>
    </div>
  );
}

export default App;
