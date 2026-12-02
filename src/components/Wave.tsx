export default function Wave({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      className={`wave ${className}`}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      <path d="M0 40 C 180 80, 360 0, 540 30 S 900 80, 1080 40 S 1320 0, 1440 30 L1440 80 L0 80 Z" fill="currentColor" />
    </svg>
  );
}
