import { ChevronDown, Info, CheckCheck } from "lucide-react";
import StepCard from "./StepCard";

export default function MessagePreview({ contactLabel, message, time, readyToSend, excluded }) {
  return (
    <StepCard step={4} title="Preview Message" className="h-full">
      <p className="mb-2 text-xs font-medium text-gray-500">Select a contact to preview</p>
      <div className="relative mb-4">
        <select className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:border-brand-500 focus:outline-none">
          <option>{contactLabel}</option>
        </select>
        <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>

      <div className="rounded-xl bg-brand-50/60 p-4">
        <div className="relative ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-white px-3.5 py-2.5 shadow-sm">
          <p className="whitespace-pre-line text-left text-sm text-gray-800">{message}</p>
          <div className="mt-1 flex items-center justify-end gap-1 text-[11px] text-gray-400">
            {time}
            <CheckCheck size={13} className="text-sky-500" />
          </div>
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
