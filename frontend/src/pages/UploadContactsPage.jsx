import { useOutletContext } from "react-router-dom";
import FileUpload from "../components/FileUpload";
import ContactAnalysis from "../components/ContactAnalysis";
import { contacts, contactSummary } from "../data/mockData";

export default function UploadContactsPage() {
  const { file, setFile } = useOutletContext();

  return (
    <div className="space-y-6">
      <FileUpload file={file} onFileSelect={setFile} />
      <ContactAnalysis
        summary={contactSummary}
        contacts={contacts}
        totalCount={contactSummary.total}
      />
    </div>
  );
}
