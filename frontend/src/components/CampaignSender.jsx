import { Play, Cloud, ShieldCheck, Loader2 } from "lucide-react";
import StepCard from "./StepCard";

export default function CampaignSender({ summary, onStart, starting, error }) {
  const canStart = summary.valid > 0 && !starting;

  return (
    <StepCard step={5} title="Send Campaign">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr_auto]">
        <div>
          <p className="mb-2 text-xs font-medium text-gray-500">Sending Method</p>
          <div className="rounded-xl border border-brand-500 bg-brand-50/40 p-4 text-left ring-1 ring-brand-500">
            <Cloud size={20} className="mb-2 text-brand-600" />
            <div className="text-sm font-medium text-gray-900">WhatsApp API</div>
            <div className="text-xs text-gray-500">Send via WhatsApp Cloud API</div>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-gray-500">Campaign Summary</p>
          <dl className="space-y-1.5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-gray-500">Total Contacts</dt>
              <dd className="font-medium text-gray-900">{summary.total}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-gray-500">Ready to Send</dt>
              <dd className="font-medium text-brand-600">{summary.valid}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-gray-500">Invalid</dt>
              <dd className="font-medium text-red-500">{summary.invalid}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-gray-500">Duplicates</dt>
              <dd className="font-medium text-orange-500">{summary.duplicates}</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col justify-center gap-3">
          <button
            onClick={onStart}
            disabled={!canStart}
            className="flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {starting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Starting...
              </>
            ) : (
              <>
                <Play size={16} fill="currentColor" />
                Start Campaign
              </>
            )}
          </button>
          <div className="flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-2 text-xs text-brand-700">
            <ShieldCheck size={14} />
            Only valid, non-duplicate contacts will be sent.
          </div>
          {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
      </div>
    </StepCard>
  );
}
