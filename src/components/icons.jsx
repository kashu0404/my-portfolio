// Small reusable SVG icons matching the approved design mockup.

export function BookIcon({ size = 14, color = "#2b3b66", strokeWidth = 1.8 }) {
  const height = Math.round((size * 18) / 24);
  return (
    <svg
      viewBox="0 0 24 18"
      width={size}
      height={height}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 4 C9 2.5 5 2 2 3 V15 C5 14 9 14.5 12 16 C15 14.5 19 14 22 15 V3 C19 2 15 2.5 12 4 Z" />
      <path d="M12 4 V16" />
    </svg>
  );
}

export function PageIcon({ size = 26, color = "#1e2a4a", strokeWidth = 1.6 }) {
  const height = Math.round((size * 18) / 24);
  return (
    <svg
      viewBox="0 0 24 18"
      width={size}
      height={height}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 4 C9 2.5 5 2 2 3 V15 C5 14 9 14.5 12 16 C15 14.5 19 14 22 15 V3 C19 2 15 2.5 12 4 Z" />
      <path d="M12 4 V16" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 18, color = "#8991b4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function CoffeeIcon({ size = 20, color = "#1e2a4a", strokeWidth = 1.7 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 8h13v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z" />
      <path d="M17 9.5h1.5a2.5 2.5 0 0 1 0 5H17" />
      <path d="M8 3.2c0 .9-1 .9-1 1.8s1 .9 1 1.8" />
      <path d="M12.5 3.2c0 .9-1 .9-1 1.8s1 .9 1 1.8" />
    </svg>
  );
}

export function CameraIcon({ size = 20, color = "#1e2a4a", strokeWidth = 1.7 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.2" />
    </svg>
  );
}

export function CodeIcon({ size = 20, color = "#1e2a4a", strokeWidth = 1.7 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 8 4 12l5 4" />
      <path d="M15 8l5 4-5 4" />
    </svg>
  );
}

export function ChartIcon({ size = 20, color = "#1e2a4a", strokeWidth = 1.7 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 20v-6" />
      <path d="M12 20V6" />
      <path d="M20 20v-9" />
      <path d="M2.5 20h19" />
    </svg>
  );
}
