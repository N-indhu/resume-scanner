export default function KeywordChips({ title, keywords, variant }) {
  const styles =
    variant === "matched"
      ? "bg-scan-dim text-scan border-scan/30"
      : "bg-highlight/10 text-warn border-highlight/40";

  if (!keywords || keywords.length === 0) {
    return (
      <div>
        <p className="text-xs font-mono uppercase tracking-wide text-inkmuted mb-2">{title}</p>
        <p className="text-sm text-inkmuted italic">None found</p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-xs font-mono uppercase tracking-wide text-inkmuted mb-2">
        {title} ({keywords.length})
      </p>
      <div className="flex flex-wrap gap-2">
        {keywords.map((kw) => (
          <span
            key={kw}
            className={`font-mono text-xs px-2 py-1 rounded border ${styles}`}
          >
            {kw}
          </span>
        ))}
      </div>
    </div>
  );
}
