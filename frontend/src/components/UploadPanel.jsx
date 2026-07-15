import { useRef, useState } from "react";

export default function UploadPanel({ onSubmit, loading }) {
  const [file, setFile] = useState(null);
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  function handleFiles(fileList) {
    const f = fileList?.[0];
    if (f) setFile(f);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!file) return;
    onSubmit({ file, jobTitle, jobDescription });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="text-xs font-mono uppercase tracking-wide text-inkmuted">
          01 · Resume file
        </label>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            handleFiles(e.dataTransfer.files);
          }}
          onClick={() => inputRef.current?.click()}
          className={`mt-2 cursor-pointer rounded-lg border-2 border-dashed p-6 text-center transition-colors
            ${dragOver ? "border-scan bg-scan-dim" : "border-line bg-paper"}`}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
          {file ? (
            <p className="font-mono text-sm text-ink">{file.name}</p>
          ) : (
            <>
              <p className="text-sm text-ink font-medium">Drop your resume here</p>
              <p className="text-xs text-inkmuted mt-1">PDF, DOCX, or TXT · up to 5MB</p>
            </>
          )}
        </div>
      </div>

      <div>
        <label className="text-xs font-mono uppercase tracking-wide text-inkmuted">
          02 · Target role (optional)
        </label>
        <input
          type="text"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          placeholder="e.g. Frontend Engineer"
          className="focus-ring mt-2 w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-inkmuted/70"
        />
      </div>

      <div>
        <label className="text-xs font-mono uppercase tracking-wide text-inkmuted">
          03 · Job description (optional, improves match accuracy)
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          rows={7}
          placeholder="Paste the job description here to score how well your resume matches it..."
          className="focus-ring mt-2 w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-inkmuted/70 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={!file || loading}
        className="focus-ring w-full rounded-md bg-ink text-paper font-display font-medium text-sm py-3 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-ink/90 transition-colors"
      >
        {loading ? "Scanning…" : "Scan resume"}
      </button>
    </form>
  );
}
