const RADIUS = 80;
const CIRCUMFERENCE = Math.PI * RADIUS; // half circle length

function colorFor(score) {
  if (score >= 75) return "#16A34A";
  if (score >= 50) return "#D97706";
  return "#DC2626";
}

function labelFor(score) {
  if (score >= 85) return "Strong match";
  if (score >= 70) return "Good match";
  if (score >= 50) return "Needs work";
  return "Weak match";
}

export default function ScoreGauge({ score = 0 }) {
  const clamped = Math.max(0, Math.min(100, score));
  const offset = CIRCUMFERENCE - (clamped / 100) * CIRCUMFERENCE;
  const color = colorFor(clamped);

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 110" className="w-56">
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="#DDE3ED"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke={color}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.8s ease, stroke 0.8s ease" }}
        />
        <text
          x="100"
          y="82"
          textAnchor="middle"
          className="font-display font-semibold"
          fontSize="34"
          fill="#1A2332"
        >
          {clamped}
        </text>
        <text x="100" y="100" textAnchor="middle" fontSize="10" fill="#5B6678" fontFamily="IBM Plex Mono, monospace">
          / 100
        </text>
      </svg>
      <p className="text-sm font-medium -mt-2" style={{ color }}>
        {labelFor(clamped)}
      </p>
    </div>
  );
}
