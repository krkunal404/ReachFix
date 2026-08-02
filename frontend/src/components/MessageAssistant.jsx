import { Smile } from "lucide-react";
import StepCard from "./StepCard";

const VARIABLES = ["{{name}}", "{{event}}", "{{city}}", "{{phone}}"];

export default function MessageAssistant({ message, setMessage }) {
  return (
    <StepCard step={3} title="Compose Message" className="h-full">
      <p className="mb-2 text-xs font-medium text-gray-500">Available Variables:</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {VARIABLES.map((v) => (
          <button
            key={v}
            onClick={() => setMessage((m) => `${m}${v}`)}
            className="rounded-md bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100"
          >
            {v}
          </button>
        ))}
      </div>

      <div className="relative">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={7}
          className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-sm text-gray-800 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
        <Smile size={16} className="absolute bottom-3 right-3 text-gray-400" />
      </div>
      <div className="mt-2 text-right text-xs text-gray-400">
        Characters: {message.length}
      </div>
    </StepCard>
  );
}
