export default function BridgeMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 18V14" />
      <path d="M21 18V14" />
      <path d="M2 14C6 6 18 6 22 14" />
      <path d="M2 18h20" />
    </svg>
  );
}
