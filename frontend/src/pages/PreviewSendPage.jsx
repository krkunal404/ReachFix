import { useOutletContext } from "react-router-dom";
import MessagePreview from "../components/MessagePreview";
import CampaignSender from "../components/CampaignSender";
import { previewMessage, campaignSummary } from "../data/mockData";

export default function PreviewSendPage() {
  const { message } = useOutletContext();

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-2xl">
        <MessagePreview
          contactLabel={previewMessage.contact}
          message={message}
          time={previewMessage.time}
          readyToSend={previewMessage.readyToSend}
          excluded={previewMessage.excluded}
        />
      </div>

      <CampaignSender summary={campaignSummary} onStart={() => {}} />
    </div>
  );
}
