const BUBBLES = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 6 + ((i * 7) % 18),
  delay: (i * 1.3) % 9,
  duration: 9 + ((i * 5) % 9),
}));

/** Decorative rising bubbles. Hidden for users who prefer reduced motion. */
export default function Bubbles() {
  return (
    <div className="bubbles" aria-hidden="true">
      {BUBBLES.map((b, i) => (
        <span
          key={i}
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
