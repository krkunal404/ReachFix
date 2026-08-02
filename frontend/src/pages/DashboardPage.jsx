import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  Upload,
  PenSquare,
  Send,
  BarChart2,
  ArrowRight,
  FileSpreadsheet,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { getCampaignStatus } from "../services/api";

const QUICK_LINKS = [
  {
    to: "/upload-contacts",
    icon: Upload,
    title: "Upload Contacts",
    description: "Add a CSV of contacts and check for invalid or duplicate numbers.",
  },
  {
    to: "/compose-message",
    icon: PenSquare,
    title: "Compose Message",
    description: "Write your message template using personalization variables.",
  },
  {
    to: "/preview-send",
    icon: Send,
    title: "Preview & Send",
    description: "Preview a personalized message and launch the campaign.",
  },
  {
    to: "/results",
    icon: BarChart2,
    title: "Results",
    description: "See campaign outcomes, retry failures, and export reports.",
  },
];

export default function DashboardPage() {
  const { contactSummary, campaignId } = useOutletContext();
  const [campaign, setCampaign] = useState(null);

  useEffect(() => {
    if (!campaignId) return;
    getCampaignStatus(campaignId).then(setCampaign).catch(() => {});
  }, [campaignId]);

  const successRate =
    campaign && campaign.processed > 0
      ? `${((campaign.sent / campaign.processed) * 100).toFixed(1)}%`
      : "-";

  const glance = [
    { label: "Total Contacts", value: contactSummary.total, icon: FileSpreadsheet },
    { label: "Ready to Send", value: contactSummary.valid, icon: CheckCircle2 },
    { label: "Messages Sent", value: campaign ? campaign.sent : "-", icon: Send },
    { label: "Success Rate", value: successRate, icon: TrendingUp },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-gray-200 bg-white p-6 text-left">
        <h1 className="text-xl font-semibold text-gray-900">Welcome back 👋</h1>
        <p className="mt-1 text-sm text-gray-500">
          Here's a snapshot of your latest ReachFix campaign.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {glance.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-xl border border-gray-200 p-4">
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon size={16} />
                </span>
                <span className="text-sm text-gray-500">{label}</span>
              </div>
              <div className="text-2xl font-semibold text-gray-900">{value}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 text-left">
        <h2 className="mb-4 text-base font-semibold text-gray-900">Continue the workflow</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {QUICK_LINKS.map(({ to, icon: Icon, title, description }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-start gap-3 rounded-xl border border-gray-200 p-4 transition-colors hover:border-brand-500 hover:bg-brand-50/40"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Icon size={18} />
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between text-sm font-medium text-gray-900">
                  {title}
                  <ArrowRight
                    size={16}
                    className="text-gray-300 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-600"
                  />
                </div>
                <p className="mt-0.5 text-xs text-gray-500">{description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
