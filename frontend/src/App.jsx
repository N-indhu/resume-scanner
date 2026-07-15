import { useState } from "react";
import Header from "./components/Header";
import UploadPanel from "./components/UploadPanel";
import ResultsPanel from "./components/ResultsPanel";
import { scanResume } from "./api";

export default function App() {
  const [result, setResult] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(payload) {
    setScanning(true);
    setError("");
    setResult(null);
    try {
      const data = await scanResume(payload);
      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setScanning(false);
    }
  }

  return (
    <div className="min-h-screen font-body">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-10 grid lg:grid-cols-[380px_1fr] gap-8">
        <section className="rounded-lg border border-line bg-surface p-6 h-fit">
          <h2 className="font-display font-semibold text-ink mb-1">Run a scan</h2>
          <p className="text-sm text-inkmuted mb-5">
            Everything runs locally against a keyword & formatting engine — no resume data is sent to a third party.
          </p>
          <UploadPanel onSubmit={handleSubmit} loading={scanning} />
          {error && (
            <p className="mt-4 text-sm text-bad bg-bad/5 border border-bad/20 rounded px-3 py-2">
              {error}
            </p>
          )}
        </section>

        <section>
          <ResultsPanel result={result} scanning={scanning} />
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-6 pb-10">
        <p className="text-xs font-mono text-inkmuted text-center">
          Scanlight — keyword-based ATS heuristics, not a hiring decision. Always tailor your resume for the specific role.
        </p>
      </footer>
    </div>
  );
}
