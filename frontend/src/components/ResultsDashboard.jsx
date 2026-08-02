import { Send, XCircle, AlertTriangle, Copy, TrendingUp, RotateCcw, Download, List } from "lucide-react";
import ProgressDisplay from "./ProgressDisplay";

const STATUS_STYLES = {
  Sent: "bg-brand-50 text-brand-700",
  Failed: "bg-red-50 text-red-600",
  Invalid: "bg-red-50 text-red-600",
  Duplicate: "bg-orange-50 text-orange-600",
};

const METRICS = (r) => [
  { label: "Sent", value: r.sent, icon: Send, iconBg: "bg-brand-50", iconColor: "text-brand-600", valueColor: "text-brand-600" },
  { label: "Failed", value: r.failed, icon: XCircle, iconBg: "bg-red-50", iconColor: "text-red-500", valueColor: "text-red-500" },
  { label: "Invalid", value: r.invalid, icon: AlertTriangle, iconBg: "bg-orange-50", iconColor: "text-orange-500", valueColor: "text-orange-500" },
  { label: "Duplicates", value: r.duplicates, icon: Copy, iconBg: "bg-orange-50", iconColor: "text-orange-500", valueColor: "text-orange-500" },
  { label: "Success Rate", value: `${r.successRate}%`, icon: TrendingUp, iconBg: "bg-brand-50", iconColor: "text-brand-600", valueColor: "text-brand-600" },
];

export default function ResultsDashboard({ results, summary, onRetryFailed, onDownloadFailures }) {
  const failedCount = results.filter((r) => r.status === "Failed").length;

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6">
      <h2 className="mb-4 text-base font-semibold text-gray-900">Results</h2>

      <div className="mb-4 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {METRICS(summary).map(({ label, value, icon: Icon, iconBg, iconColor, valueColor }) => (
          <div key={label} className="rounded-xl border border-gray-200 p-4 text-left">
            <div className="mb-3 flex items-center gap-2">
              <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${iconBg} ${iconColor}`}>
                <Icon size={16} />
              </span>
              <span className="text-sm text-gray-500">{label}</span>
            </div>
            <div className={`text-2xl font-semibold ${valueColor}`}>{value}</div>
          </div>
        ))}
      </div>

      <ProgressDisplay
        sent={summary.sent}
        failed={summary.failed}
        invalid={summary.invalid}
        duplicates={summary.duplicates}
        processed={summary.processed}
        total={summary.total}
      />

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_240px]">
        <div>
          <p className="mb-2 text-sm font-semibold text-gray-900">Results Breakdown</p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-2.5 font-medium">Name</th>
                  <th className="px-4 py-2.5 font-medium">Phone</th>
                  <th className="px-4 py-2.5 font-medium">Event</th>
                  <th className="px-4 py-2.5 font-medium">Status</th>
                  <th className="px-4 py-2.5 font-medium">Reason</th>
                  <th className="px-4 py-2.5 font-medium">Time</th>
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
                    <td className="px-4 py-2.5 text-gray-500">{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold text-gray-900">Actions</p>
          <div className="flex flex-col gap-2">
            <button
              onClick={onRetryFailed}
              className="flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Retry Failed ({failedCount})
              <RotateCcw size={14} />
            </button>
            <button
              onClick={onDownloadFailures}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Download Failure Report
              <Download size={14} />
            </button>
            <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
              View Full Log
              <List size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
