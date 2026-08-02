import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { RotateCcw, Loader2 } from "lucide-react";
import { getCampaignStatus, retryCampaign } from "../services/api";

const STATUS_STYLES = {
  Sent: "bg-brand-50 text-brand-700",
  Failed: "bg-red-50 text-red-600",
};

export default function RetryFailedPage() {
  const { campaignId } = useOutletContext();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [retrying, setRetrying] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!campaignId) {
      setLoading(false);
      return;
    }
    getCampaignStatus(campaignId)
      .then((data) => setResults(data.results.filter((r) => r.status === "Failed")))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [campaignId]);

  const retryAll = async () => {
    setRetrying(true);
    setError(null);
    try {
      const data = await retryCampaign(campaignId);
      setResults(data.results.filter((r) => r.status === "Failed"));
    } catch (err) {
      setError(err.message);
    } finally {
      setRetrying(false);
    }
  };

  if (!campaignId) {
    return (
      <section className="rounded-2xl border border-gray-200 bg-white p-6 text-left">
        <h2 className="text-base font-semibold text-gray-900">No campaign yet</h2>
        <p className="mt-1 text-sm text-gray-500">
          Start a campaign from Preview &amp; Send before retrying failures.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-900">Retry Failed</h2>
        <button
          onClick={retryAll}
          disabled={retrying || loading || results.length === 0}
          className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {retrying ? <Loader2 size={14} className="animate-spin" /> : <RotateCcw size={14} />}
          Retry All ({results.length})
        </button>
      </div>

      {error && <p className="mb-3 text-xs text-red-600">{error}</p>}

      {loading ? (
        <p className="text-sm text-gray-500">Loading...</p>
      ) : results.length === 0 ? (
        <p className="text-sm text-gray-500">No failed contacts to retry.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <th className="px-4 py-2.5 font-medium">Name</th>
                <th className="px-4 py-2.5 font-medium">Phone</th>
                <th className="px-4 py-2.5 font-medium">Event</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Reason</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={i} className="border-b border-gray-100 last:border-0">
                  <td className="px-4 py-2.5 font-medium text-gray-900">{r.name}</td>
                  <td className="px-4 py-2.5 text-gray-600">{r.phone}</td>
                  <td className="px-4 py-2.5 text-gray-600">{r.event}</td>
                  <td className="px-4 py-2.5">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[r.status]}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-gray-500">{r.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
