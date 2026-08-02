import { useState } from "react";
import { Smile, Sparkles, Loader2, RotateCcw, Trash2 } from "lucide-react";
import StepCard from "./StepCard";
import { generateMessage } from "../services/api";

const VARIABLES = ["{{name}}", "{{event}}", "{{city}}", "{{phone}}"];
const TONES = ["Friendly", "Professional", "Concise"];

export default function MessageAssistant({ message, setMessage }) {
  const [context, setContext] = useState("");
  const [tone, setTone] = useState("Friendly");
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!context.trim()) return;
    setGenerating(true);
    setError(null);
    try {
      const generated = await generateMessage(context, tone);
      setMessage(generated);
    } catch (err) {
      setError(err.message);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <StepCard step={3} title="Compose Message" className="h-full">
      <p className="mb-2 text-xs font-medium text-gray-500">
        What do you want to communicate?
      </p>
      <textarea
        value={context}
        onChange={(e) => setContext(e.target.value)}
        placeholder="e.g. Tomorrow's Python workshop has moved from 10 AM to 2 PM."
        rows={2}
        className="mb-3 w-full resize-none rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      />

      <div className="mb-3 flex flex-wrap items-center gap-2">
        {TONES.map((t) => (
          <button
            key={t}
            onClick={() => setTone(t)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              tone === t
                ? "bg-brand-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {t}
          </button>
        ))}
        <button
          onClick={handleGenerate}
          disabled={generating || !context.trim()}
          className="ml-auto flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {generating ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Generating message...
            </>
          ) : (
            <>
              <Sparkles size={14} />
              Generate with AI
            </>
          )}
        </button>
      </div>

      {error && <p className="mb-3 text-xs text-red-600">{error}</p>}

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
          rows={6}
          className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-sm text-gray-800 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
        <Smile size={16} className="absolute bottom-3 right-3 text-gray-400" />
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={handleGenerate}
            disabled={generating || !context.trim()}
            className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw size={12} />
            Regenerate
          </button>
          <button
            onClick={() => setMessage("")}
            className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-700"
          >
            <Trash2 size={12} />
            Clear
          </button>
        </div>
        <div className="text-xs text-gray-400">Characters: {message.length}</div>
      </div>
    </StepCard>
  );
}
