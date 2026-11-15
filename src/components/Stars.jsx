// Decorative starfield behind a page. `twinkle` animates the stars.
const STARS = [
  [70, 90, 1.3], [240, 40, 1], [400, 150, 1.6], [610, 70, 1.1], [780, 190, 1.4],
  [950, 60, 1], [1120, 120, 1.7], [1240, 40, 1.1], [30, 400, 1.5], [1250, 460, 1.2],
  [120, 720, 1], [340, 930, 1.5], [660, 880, 1.1], [900, 960, 1.6], [1180, 820, 1.2],
  [520, 330, 1], [1030, 300, 1.3], [210, 560, 1.1], [820, 640, 1], [1100, 600, 1.4],
];

export default function Stars({ twinkle = false }) {
  return (
    <svg
      className="stars"
      aria-hidden="true"
      viewBox="0 0 1280 1000"
      preserveAspectRatio="xMidYMid slice"
    >
      {STARS.map(([x, y, r], i) => (
        <circle
          key={i}
          className={twinkle ? "twinkle" : undefined}
          cx={x}
          cy={y}
          r={r}
          fill="#fff"
          opacity={twinkle ? undefined : 0.4 + (i % 4) * 0.15}
          style={twinkle ? { animationDelay: `-${(i * 0.37) % 3}s`, animationDuration: `${2.8 + (i % 5) * 0.4}s` } : undefined}
        />
      ))}
    </svg>
  );
}
