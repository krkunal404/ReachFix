import { useOutletContext, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import MessageAssistant from "../components/MessageAssistant";

export default function ComposeMessagePage() {
  const { message, setMessage } = useOutletContext();
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <MessageAssistant message={message} setMessage={setMessage} />
      <div className="flex justify-end">
        <button
          onClick={() => navigate("/preview-send")}
          className="flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Continue to Preview & Send
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
