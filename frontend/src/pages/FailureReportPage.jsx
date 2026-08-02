import { Download } from "lucide-react";
import { results } from "../data/mockData";

const STATUS_STYLES = {
  Failed: "bg-red-50 text-red-600",
  Invalid: "bg-red-50 text-red-600",
  Duplicate: "bg-orange-50 text-orange-600",
};

function toCsv(rows) {
  const header = "name,phone,event,status,reason";
  const lines = rows.map((r) => [r.name, r.phone, r.event, r.status, r.reason].join(","));
  return [header, ...lines].join("\n");
}

export default function FailureReportPage() {
  const failures = results.filter((r) => r.status !== "Sent");

  const handleDownload = () => {
    const blob = new Blob([toCsv(failures)], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "failure_report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-900">Failure Report</h2>
          <p className="text-xs text-gray-500">
            Contacts that failed, were invalid, or were removed as duplicates.
          </p>
        </div>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <Download size={14} />
          Download CSV
        </button>
      </div>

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
            {failures.map((r, i) => (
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
    </section>
  );
}
