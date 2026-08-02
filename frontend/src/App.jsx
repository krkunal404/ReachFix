import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import FileUpload from "./components/FileUpload";
import ContactAnalysis from "./components/ContactAnalysis";
import MessageAssistant from "./components/MessageAssistant";
import MessagePreview from "./components/MessagePreview";
import CampaignSender from "./components/CampaignSender";
import ResultsDashboard from "./components/ResultsDashboard";
import {
  contacts,
  contactSummary,
  previewMessage,
  campaignSummary,
  results,
  resultSummary,
} from "./data/mockData";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState(
    "Hi {{name}},\n\nReminder: {{event}} starts tomorrow in {{city}}.\n\nSee you there!\n- ReachFix Team"
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex">
        <Sidebar active="Dashboard" open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 space-y-6 p-4 sm:p-6">
          <FileUpload file={file} onFileSelect={setFile} />

          <ContactAnalysis
            summary={contactSummary}
            contacts={contacts}
            totalCount={contactSummary.total}
          />

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            <MessageAssistant message={message} setMessage={setMessage} />
            <MessagePreview
              contactLabel={previewMessage.contact}
              message={message}
              time={previewMessage.time}
              readyToSend={previewMessage.readyToSend}
              excluded={previewMessage.excluded}
            />
          </div>

          <CampaignSender summary={campaignSummary} onStart={() => {}} />

          <ResultsDashboard
            results={results}
            summary={resultSummary}
            onRetryFailed={() => {}}
            onDownloadFailures={() => {}}
          />
        </main>
      </div>
    </div>
  );
}
