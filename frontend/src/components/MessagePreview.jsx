import { useEffect, useState } from "react";
import { ChevronDown, Info, Loader2 } from "lucide-react";
import StepCard from "./StepCard";
import { previewMessage } from "../services/api";

export default function MessagePreview({ contacts, message }) {
  const [selectedPhone, setSelectedPhone] = useState(contacts[0]?.phone || "");
  const [rendered, setRendered] = useState("");
  const [readyToSend, setReadyToSend] = useState(0);
  const [excluded, setExcluded] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (contacts.length && !selectedPhone) {
      setSelectedPhone(contacts[0].phone);
    }
  }, [contacts, selectedPhone]);

  useEffect(() => {
    if (!selectedPhone || !message.trim()) return;
    setLoading(true);
    setError(null);
    previewMessage(message, selectedPhone)
      .then((data) => {
        setRendered(data.rendered);
        setReadyToSend(data.ready_to_send);
        setExcluded(data.excluded);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [selectedPhone, message]);

  return (
    <StepCard step={4} title="Preview Message" className="h-full">
      <p className="mb-2 text-xs font-medium text-gray-500">Select a contact to preview</p>
      <div className="relative mb-4">
        <select
          value={selectedPhone}
          onChange={(e) => setSelectedPhone(e.target.value)}
          disabled={contacts.length === 0}
          className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:border-brand-500 focus:outline-none disabled:bg-gray-50 disabled:text-gray-400"
        >
          {contacts.length === 0 ? (
            <option>No valid contacts yet</option>
          ) : (
            contacts.map((c) => (
              <option key={c.phone} value={c.phone}>
                {c.name} ({c.phone})
              </option>
            ))
          )}
        </select>
        <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>

      <div className="rounded-xl bg-brand-50/60 p-4">
        <div className="relative ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-white px-3.5 py-2.5 shadow-sm">
          {loading ? (
            <p className="flex items-center gap-1.5 text-sm text-gray-400">
              <Loader2 size={14} className="animate-spin" />
              Loading preview...
            </p>
          ) : error ? (
            <p className="text-sm text-red-600">{error}</p>
          ) : (
            <p className="whitespace-pre-line text-left text-sm text-gray-800">{rendered}</p>
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-200 py-3 text-center">
          <div className="text-xs text-gray-500">Ready to send</div>
          <div className="text-xl font-semibold text-brand-600">{readyToSend}</div>
        </div>
        <div className="relative rounded-xl border border-gray-200 py-3 text-center">
          <div className="text-xs text-gray-500">Excluded</div>
          <div className="text-xl font-semibold text-orange-500">{excluded}</div>
          <Info size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300" />
        </div>
      </div>
    </StepCard>
  );
}
