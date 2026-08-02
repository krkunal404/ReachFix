import { useState } from "react";
import { RotateCcw, CheckCircle2 } from "lucide-react";
import { results as initialResults } from "../data/mockData";

const STATUS_STYLES = {
  Sent: "bg-brand-50 text-brand-700",
  Failed: "bg-red-50 text-red-600",
};

export default function RetryFailedPage() {
  const [rows, setRows] = useState(initialResults.filter((r) => r.status === "Failed"));

  const retryOne = (phone) => {
    setRows((prev) =>
      prev.map((r) => (r.phone === phone ? { ...r, status: "Sent", reason: "-" } : r))
    );
  };

  const retryAll = () => {
    setRows((prev) => prev.map((r) => ({ ...r, status: "Sent", reason: "-" })));
  };

  const failedCount = rows.filter((r) => r.status === "Failed").length;

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-900">Retry Failed</h2>
        <button
          onClick={retryAll}
          disabled={failedCount === 0}
          className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw size={14} />
          Retry All ({failedCount})
        </button>
      </div>

      {rows.length === 0 ? (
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
                <th className="px-4 py-2.5 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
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
                  <td className="px-4 py-2.5 text-right">
                    {r.status === "Failed" ? (
                      <button
                        onClick={() => retryOne(r.phone)}
                        className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50"
                      >
                        <RotateCcw size={12} />
                        Retry
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-600">
                        <CheckCircle2 size={12} />
                        Sent
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
