export function MolecularBackground({
  className = "",
}: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Atoms / nodes */}
      <circle cx="80" cy="60" r="14" fill="currentColor" opacity="0.12" />
      <circle cx="180" cy="40" r="10" fill="currentColor" opacity="0.1" />
      <circle cx="290" cy="80" r="16" fill="currentColor" opacity="0.1" />
      <circle cx="150" cy="140" r="12" fill="currentColor" opacity="0.09" />
      <circle cx="260" cy="180" r="14" fill="currentColor" opacity="0.12" />
      <circle cx="340" cy="130" r="10" fill="currentColor" opacity="0.08" />
      <circle cx="60" cy="200" r="10" fill="currentColor" opacity="0.07" />
      <circle cx="200" cy="240" r="12" fill="currentColor" opacity="0.09" />
      <circle cx="360" cy="240" r="8" fill="currentColor" opacity="0.07" />
      {/* Bonds */}
      <line
        x1="80"
        y1="60"
        x2="180"
        y2="40"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.1"
      />
      <line
        x1="180"
        y1="40"
        x2="290"
        y2="80"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.1"
      />
      <line
        x1="290"
        y1="80"
        x2="340"
        y2="130"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.08"
      />
      <line
        x1="150"
        y1="140"
        x2="80"
        y2="60"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.08"
      />
      <line
        x1="150"
        y1="140"
        x2="260"
        y2="180"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.09"
      />
      <line
        x1="260"
        y1="180"
        x2="340"
        y2="130"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.08"
      />
      <line
        x1="60"
        y1="200"
        x2="150"
        y2="140"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.07"
      />
      <line
        x1="200"
        y1="240"
        x2="260"
        y2="180"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.08"
      />
      <line
        x1="360"
        y1="240"
        x2="260"
        y2="180"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.06"
      />
      <line
        x1="290"
        y1="80"
        x2="150"
        y2="140"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.06"
      />
    </svg>
  );
}
