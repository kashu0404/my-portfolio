import { useCallback, useState } from "react";

let idCounter = 0;
const DEFAULT_COLORS = ["#e1568f", "#2b3b66", "#e2c36c"];

// Wraps a button/link and throws a small burst of colored dots from
// the click point. Purely decorative — never blocks the wrapped
// element's own click behavior (navigation, mailto, etc).
export default function SparkleOnClick({ children, colors = DEFAULT_COLORS }) {
  const [sparkles, setSparkles] = useState([]);

  const handleClick = useCallback(
    (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const originX = event.clientX - rect.left;
      const originY = event.clientY - rect.top;

      const burst = Array.from({ length: 6 }).map((_, i) => {
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
        const distance = 22 + Math.random() * 14;
        return {
          id: idCounter++,
          x: originX,
          y: originY,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance,
          color: colors[i % colors.length],
        };
      });

      setSparkles((prev) => [...prev, ...burst]);
      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => !burst.some((b) => b.id === s.id)));
      }, 650);
    },
    [colors]
  );

  return (
    <span className="sparkle-wrap" onClickCapture={handleClick}>
      {children}
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="sparkle-dot"
          style={{
            left: s.x,
            top: s.y,
            background: s.color,
            "--dx": `${s.dx}px`,
            "--dy": `${s.dy}px`,
          }}
        />
      ))}
    </span>
  );
}
