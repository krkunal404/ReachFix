import { useState } from "react";
import { FileSpreadsheet, Users, ShieldAlert, Copy } from "lucide-react";
import StepCard from "./StepCard";

const PREVIEW_ROWS = 10;

const METRICS = [
  { key: "total", label: "Total Contacts", icon: FileSpreadsheet, iconBg: "bg-brand-50", iconColor: "text-brand-600" },
  { key: "valid", label: "Valid", icon: Users, iconBg: "bg-brand-50", iconColor: "text-brand-600" },
  { key: "invalid", label: "Invalid", icon: ShieldAlert, iconBg: "bg-red-50", iconColor: "text-red-500" },
  { key: "duplicates", label: "Duplicates", icon: Copy, iconBg: "bg-orange-50", iconColor: "text-orange-500" },
];

const STATUS_STYLES = {
  Valid: "bg-brand-50 text-brand-700",
  Invalid: "bg-red-50 text-red-600",
  Duplicate: "bg-orange-50 text-orange-600",
};

export default function ContactAnalysis({ summary, contacts, totalCount }) {
  const [showAll, setShowAll] = useState(false);
  const visibleContacts = showAll ? contacts : contacts.slice(0, PREVIEW_ROWS);

  return (
    <StepCard step={2} title="Contact Analysis">
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {METRICS.map(({ key, label, icon: Icon, iconBg, iconColor }) => (
          <div key={key} className="rounded-xl border border-gray-200 p-4 text-left">
            <div className="mb-3 flex items-center gap-2">
              <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${iconBg} ${iconColor}`}>
                <Icon size={16} />
              </span>
              <span className="text-sm text-gray-500">{label}</span>
            </div>
            <div className="text-2xl font-semibold text-gray-900">{summary[key]}</div>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <th className="px-4 py-2.5 font-medium">Name</th>
              <th className="px-4 py-2.5 font-medium">Phone</th>
              <th className="px-4 py-2.5 font-medium">Event</th>
              <th className="px-4 py-2.5 font-medium">City</th>
              <th className="px-4 py-2.5 font-medium">Status</th>
              <th className="px-4 py-2.5 font-medium">Reason</th>
            </tr>
          </thead>
          <tbody>
            {visibleContacts.map((c, i) => (
              <tr key={i} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-medium text-gray-900">{c.name}</td>
                <td className="px-4 py-2.5 text-gray-600">{c.phone}</td>
                <td className="px-4 py-2.5 text-gray-600">{c.event}</td>
                <td className="px-4 py-2.5 text-gray-600">{c.city}</td>
                <td className="px-4 py-2.5">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[c.status]}`}>
                    {c.status}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-gray-500">{c.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-500">
          Showing {visibleContacts.length} of {totalCount} contacts
        </span>
        {contacts.length > PREVIEW_ROWS && (
          <button
            onClick={() => setShowAll((v) => !v)}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            {showAll ? "Show Less" : "View All"}
          </button>
        )}
      </div>
    </StepCard>
  );
}
