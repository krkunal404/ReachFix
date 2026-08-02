import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import FileUpload from "../components/FileUpload";
import ContactAnalysis from "../components/ContactAnalysis";
import { uploadContacts } from "../services/api";

export default function UploadContactsPage() {
  const { file, setFile, contacts, setContacts, contactSummary, setContactSummary } =
    useOutletContext();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileSelect = async (picked) => {
    setFile(picked);
    setError(null);
    setUploading(true);
    try {
      const data = await uploadContacts(picked);
      setContacts(data.contacts);
      setContactSummary(data.summary);
    } catch (err) {
      setError(err.message);
      setContacts([]);
      setContactSummary({ total: 0, valid: 0, invalid: 0, duplicates: 0 });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileUpload
        file={file}
        onFileSelect={handleFileSelect}
        uploading={uploading}
        error={error}
        summary={!uploading && !error && contacts.length > 0 ? contactSummary : null}
      />
      {contacts.length > 0 && (
        <ContactAnalysis
          summary={contactSummary}
          contacts={contacts}
          totalCount={contactSummary.total}
        />
      )}
    </div>
  );
}
