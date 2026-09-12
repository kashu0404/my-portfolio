import { useEffect, useRef, useState } from "react";

// Wraps any element and fades/rises it into place the first time it
// scrolls into view. Falls back to visible-immediately if
// IntersectionObserver isn't available for some reason.
export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  style,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const combinedClassName = `reveal${visible ? " reveal-visible" : ""}${
    className ? ` ${className}` : ""
  }`;

  return (
    <Tag
      ref={ref}
      className={combinedClassName}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
