import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import ResultsDashboard from "../components/ResultsDashboard";
import { failureReportUrl, getCampaignStatus } from "../services/api";

export default function ResultsPage() {
  const { campaignId } = useOutletContext();
  const [campaign, setCampaign] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!campaignId) return;

    let cancelled = false;
    const poll = async () => {
      try {
        const data = await getCampaignStatus(campaignId);
        if (cancelled) return;
        setCampaign(data);
        if (!data.done) {
          timer = setTimeout(poll, 1000);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      }
    };

    let timer = setTimeout(poll, 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [campaignId]);

  if (!campaignId) {
    return (
      <section className="rounded-2xl border border-gray-200 bg-white p-6 text-left">
        <h2 className="text-base font-semibold text-gray-900">No campaign yet</h2>
        <p className="mt-1 text-sm text-gray-500">
          Start a campaign from Preview &amp; Send to see results here.
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-2xl border border-gray-200 bg-white p-6 text-left">
        <p className="text-sm text-red-600">{error}</p>
      </section>
    );
  }

  if (!campaign) {
    return (
      <section className="rounded-2xl border border-gray-200 bg-white p-6 text-left">
        <p className="text-sm text-gray-500">Loading campaign status...</p>
      </section>
    );
  }

  const successRate =
    campaign.processed > 0 ? ((campaign.sent / campaign.processed) * 100).toFixed(2) : "0.00";

  return (
    <ResultsDashboard
      results={campaign.results}
      summary={{ ...campaign, successRate }}
      onRetryFailed={() => navigate("/retry-failed")}
      onDownloadFailures={() => window.open(failureReportUrl(campaignId), "_blank")}
    />
  );
}
