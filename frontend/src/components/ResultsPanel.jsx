import ScoreGauge from "./ScoreGauge";
import KeywordChips from "./KeywordChips";

const SECTION_LABELS = {
  skills: "Skills match",
  experience: "Experience signal",
  education: "Education",
  formatting: "ATS formatting",
};

function ScoreBar({ label, value }) {
  const color = value >= 75 ? "bg-good" : value >= 50 ? "bg-warn" : "bg-bad";
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-inkmuted font-medium">{label}</span>
        <span className="font-mono text-ink">{value}</span>
      </div>
      <div className="h-2 rounded-full bg-line overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-700`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function ResultsPanel({ result, scanning }) {
  if (scanning) {
    return (
      <div className="relative overflow-hidden rounded-lg border border-line bg-surface p-10 flex flex-col items-center justify-center gap-3 min-h-[420px]">
        <div className="absolute inset-x-0 top-0 h-1 bg-scan animate-scanline" />
        <p className="font-mono text-sm text-inkmuted">reading document · matching keywords · scoring…</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="rounded-lg border border-dashed border-line bg-surface p-10 flex flex-col items-center justify-center min-h-[420px] text-center">
        <p className="font-display font-medium text-ink">Results will appear here</p>
        <p className="text-sm text-inkmuted mt-1 max-w-xs">
          Upload a resume on the left, optionally paste a job description, and run a scan.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-line bg-surface p-6 space-y-6">
      <div className="flex flex-col sm:flex-row items-center gap-6 justify-between">
        <ScoreGauge score={result.overallScore} />
        <div className="w-full sm:w-56 space-y-3">
          {Object.entries(result.sectionScores).map(([key, value]) => (
            <ScoreBar key={key} label={SECTION_LABELS[key] || key} value={value} />
          ))}
        </div>
      </div>

      {!result.jdProvided && (
        <p className="text-xs font-mono text-inkmuted bg-paper border border-line rounded px-3 py-2">
          No job description was provided — showing general resume health instead of a role match.
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-6">
        <KeywordChips title="Matched keywords" keywords={result.matchedKeywords} variant="matched" />
        <KeywordChips title="Missing keywords" keywords={result.missingKeywords} variant="missing" />
      </div>

      {result.atsWarnings?.length > 0 && (
        <div>
          <p className="text-xs font-mono uppercase tracking-wide text-inkmuted mb-2">
            ATS warnings
          </p>
          <ul className="space-y-1.5">
            {result.atsWarnings.map((w, i) => (
              <li key={i} className="text-sm text-ink flex gap-2">
                <span className="text-warn">▲</span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
