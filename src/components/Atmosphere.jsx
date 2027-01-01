export function FlameField({ count = 9, className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-full ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="flame"
          style={{
            left: `${8 + (i / Math.max(count - 1, 1)) * 84}%`,
            animationDelay: `${i * 0.07}s`,
            opacity: 0.78 + (i % 3) * 0.07,
          }}
        />
      ))}
    </div>
  );
}

export function SmokeField({ count = 7, className = "" }) {
  return (
    <div className={`steam-field pointer-events-none absolute inset-x-[12%] top-[-8%] z-30 h-[78%] ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="smoke"
          style={{
            left: `${10 + (i / Math.max(count - 1, 1)) * 78}%`,
            animationDelay: `${i * 0.45}s`,
            animationDuration: `${3.6 + (i % 3) * 0.55}s`,
            width: `${68 + (i % 3) * 18}px`,
            height: `${130 + (i % 4) * 22}px`,
          }}
        />
      ))}
    </div>
  );
}
