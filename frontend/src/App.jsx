import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import UploadContactsPage from "./pages/UploadContactsPage";
import ComposeMessagePage from "./pages/ComposeMessagePage";
import PreviewSendPage from "./pages/PreviewSendPage";
import ResultsPage from "./pages/ResultsPage";
import RetryFailedPage from "./pages/RetryFailedPage";
import FailureReportPage from "./pages/FailureReportPage";

export default function App() {
  const [file, setFile] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [contactSummary, setContactSummary] = useState({
    total: 0,
    valid: 0,
    invalid: 0,
    duplicates: 0,
  });
  const [message, setMessage] = useState(
    "Hi {{name}},\n\nReminder: {{event}} starts tomorrow in {{city}}.\n\nSee you there!\n- ReachFix Team"
  );
  const [campaignId, setCampaignId] = useState(null);

  const sharedState = {
    file,
    setFile,
    contacts,
    setContacts,
    contactSummary,
    setContactSummary,
    message,
    setMessage,
    campaignId,
    setCampaignId,
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route element={<Layout sharedState={sharedState} />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="upload-contacts" element={<UploadContactsPage />} />
          <Route path="compose-message" element={<ComposeMessagePage />} />
          <Route path="preview-send" element={<PreviewSendPage />} />
          <Route path="results" element={<ResultsPage />} />
          <Route path="retry-failed" element={<RetryFailedPage />} />
          <Route path="failure-report" element={<FailureReportPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
