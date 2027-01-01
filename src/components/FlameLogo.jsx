export default function FlameLogo({ className = "h-8 w-8" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M33.2 6.5c1.8 8.2-2.4 12.4-6.3 16.4-3.3 3.4-5.8 6.6-5.8 11.4 0 7.3 5.4 12.4 12.1 12.4 7.2 0 12.8-5.5 12.8-13.1 0-6.3-3.3-10.4-6.6-14.2 1.9 5.2.4 8.7-2.3 11.1 1.2-6.8-1.1-12.2-3.9-16.2z"
        fill="url(#emberFlame)"
      />
      <path
        d="M31.6 28.4c.7 3.4-1.1 5.2-2.6 6.8-1.3 1.4-2.3 2.8-2.3 4.8 0 3.1 2.3 5.3 5.2 5.3 3.1 0 5.5-2.4 5.5-5.6 0-2.6-1.4-4.4-2.8-6 .8 2.2.2 3.7-1 4.7.5-2.9-.5-5.2-2-7z"
        fill="#f6d7a2"
      />
      <defs>
        <linearGradient id="emberFlame" x1="21" y1="8" x2="46" y2="48">
          <stop stopColor="#f0c27a" />
          <stop offset="0.55" stopColor="#d08a3a" />
          <stop offset="1" stopColor="#8a3d12" />
        </linearGradient>
      </defs>
    </svg>
  );
}
