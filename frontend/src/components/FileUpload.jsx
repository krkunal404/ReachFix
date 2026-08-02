import { useRef } from "react";
import { FileText, CheckCircle2, Download, Loader2, AlertCircle } from "lucide-react";
import StepCard from "./StepCard";

export default function FileUpload({ file, onFileSelect, uploading, error, summary }) {
  const inputRef = useRef(null);

  const handleFiles = (fileList) => {
    const picked = fileList?.[0];
    if (picked) onFileSelect?.(picked);
  };

  return (
    <StepCard step={1} title="Upload Contacts">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="mb-4 text-sm text-gray-500">
            Upload a CSV file with your contacts. Required column:{" "}
            <span className="rounded bg-brand-50 px-1.5 py-0.5 font-medium text-brand-700">phone</span>
          </p>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFiles(e.dataTransfer.files);
            }}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-brand-600 ring-1 ring-gray-200">
                <FileText size={20} />
              </div>
              <div className="text-left">
                <div className="text-sm font-medium text-gray-900">
                  {file ? file.name : "No file selected"}
                </div>
                <div className="text-xs text-gray-500">
                  {file ? `${(file.size / 1024).toFixed(2)} KB` : "Upload a .csv file to begin"}
                </div>
              </div>

              {uploading && (
                <span className="ml-2 flex items-center gap-1 text-xs font-medium text-gray-500">
                  <Loader2 size={14} className="animate-spin" />
                  Uploading...
                </span>
              )}
              {!uploading && error && (
                <span className="ml-2 flex items-center gap-1 text-xs font-medium text-red-600">
                  <AlertCircle size={14} />
                  {error}
                </span>
              )}
              {!uploading && !error && summary && (
                <span className="ml-2 flex items-center gap-1 text-xs font-medium text-brand-600">
                  <CheckCircle2 size={14} />
                  {summary.total} contacts detected &middot; Upload Successful
                </span>
              )}
            </div>

            <button
              onClick={() => inputRef.current?.click()}
              className="rounded-lg border border-gray-300 px-3.5 py-1.5 text-sm font-medium text-gray-700 hover:bg-white"
            >
              {file ? "Replace File" : "Choose File"}
            </button>
            <input
              ref={inputRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>

          <a
            href="/sample_contacts.csv"
            download
            className="mt-3 flex w-fit items-center gap-1.5 text-sm font-medium text-brand-600 hover:underline"
          >
            <Download size={14} />
            Need a sample file? Download Sample CSV
          </a>
        </div>

        <div className="rounded-xl bg-gray-50 p-4 text-left">
          <div className="mb-2 text-sm font-semibold text-gray-900">CSV Format</div>
          <code className="block text-xs text-gray-600">name, phone, event, city</code>
          <code className="mt-1 block text-xs text-gray-600">
            Rahul, +919876543210, Python Workshop, Delhi
          </code>
          <code className="mt-1 block text-xs text-gray-600">
            Priya, +919812345678, AI Workshop, Mumbai
          </code>
          <div className="mt-1 text-xs text-gray-400">...</div>
          <p className="mt-3 text-xs text-gray-500">
            All columns except 'phone' can be used as variables.
          </p>
        </div>
      </div>
    </StepCard>
  );
}
