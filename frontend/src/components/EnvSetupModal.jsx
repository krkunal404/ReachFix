import { X, KeyRound, ArrowRight, Copy, Check } from "lucide-react";
import { useState } from "react";

const ENV_SNIPPET = `WHATSAPP_ACCESS_TOKEN=your_meta_access_token
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
GROQ_API_KEY=your_groq_api_key`;

export default function EnvSetupModal({ onClose, onContinue }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ENV_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard access denied — ignore, the snippet is still visible to copy manually
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <KeyRound size={20} />
            </span>
            <div>
              <h2 className="text-base font-semibold text-gray-900">Before you start</h2>
              <p className="text-sm text-gray-500">One-time setup, on your machine</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-gray-600">
          ReachFix sends messages through the WhatsApp Business Platform (Meta Cloud API).
          Create a <code className="rounded bg-gray-100 px-1 py-0.5 text-xs">.env</code> file
          inside the <code className="rounded bg-gray-100 px-1 py-0.5 text-xs">backend/</code>{" "}
          folder (copy <code className="rounded bg-gray-100 px-1 py-0.5 text-xs">backend/.env.example</code>)
          and add your keys:
        </p>

        <div className="relative mt-3">
          <pre className="overflow-x-auto rounded-xl bg-gray-900 p-4 text-xs leading-relaxed text-gray-100">
{ENV_SNIPPET}
          </pre>
          <button
            onClick={handleCopy}
            className="absolute right-2 top-2 flex items-center gap-1 rounded-lg bg-white/10 px-2 py-1 text-xs text-gray-200 hover:bg-white/20"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <ul className="mt-4 space-y-1.5 text-xs text-gray-500">
          <li>
            <span className="font-medium text-gray-700">WHATSAPP_ACCESS_TOKEN</span> and{" "}
            <span className="font-medium text-gray-700">WHATSAPP_PHONE_NUMBER_ID</span> — required
            to actually send messages.
          </li>
          <li>
            <span className="font-medium text-gray-700">GROQ_API_KEY</span> — optional, only
            needed for AI-drafted messages.
          </li>
        </ul>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            onClick={onClose}
            className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Go back
          </button>
          <button
            onClick={onContinue}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
          >
            I've added it, continue to Dashboard
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
