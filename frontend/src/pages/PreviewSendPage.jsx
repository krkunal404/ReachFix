import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import MessagePreview from "../components/MessagePreview";
import CampaignSender from "../components/CampaignSender";
import { startCampaign } from "../services/api";

export default function PreviewSendPage() {
  const { message, contacts, contactSummary, setCampaignId } = useOutletContext();
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const validContacts = contacts.filter((c) => c.status === "Valid");

  const handleStart = async () => {
    setStarting(true);
    setError(null);
    try {
      const campaignId = await startCampaign(message);
      setCampaignId(campaignId);
      navigate("/results");
    } catch (err) {
      setError(err.message);
    } finally {
      setStarting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-2xl">
        <MessagePreview contacts={validContacts} message={message} />
      </div>

      <CampaignSender
        summary={contactSummary}
        onStart={handleStart}
        starting={starting}
        error={error}
      />
    </div>
  );
}
