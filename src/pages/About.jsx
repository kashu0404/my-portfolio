import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import { timeline, resumeUrl } from "../data/content";
import { ChevronDownIcon } from "../components/icons";

const CHIP_CLASS = {
  blue: "chip chip-blue",
  green: "chip chip-green",
  gray: "chip chip-gray",
  brown: "chip chip-brown",
};

export default function About() {
  return (
    <Layout>
      <span
        className="mono"
        style={{
          background: "var(--card-bg)",
          border: "1px solid var(--border-strong)",
          borderRadius: 6,
          padding: "6px 14px",
          fontSize: 13,
          color: "var(--text-dim)",
          marginBottom: 40,
          display: "inline-block",
        }}
      >
        the story so far
      </span>

      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
        {timeline.map((entry, i) => (
          <Reveal
            as="div"
            className="card"
            key={entry.key}
            delay={i * 90}
            style={{ padding: "32px 28px", textAlign: "center" }}
          >
            <div
              className="font-pixel"
              style={{
                fontSize: 20,
                color: entry.key === "now" ? "var(--text-bright)" : "var(--text-body)",
                marginBottom: 20,
              }}
            >
              {entry.title}
            </div>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.5,
                color: entry.key === "now" ? "var(--text)" : "var(--text-body)",
                marginBottom: 14,
              }}
            >
              {entry.body}
            </p>

            {entry.tags?.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                  justifyContent: "center",
                  marginBottom: 20,
                }}
              >
                {entry.tags.map((tag) => (
                  <span key={tag.label} className={CHIP_CLASS[tag.color] || "chip chip-gray"}>
                    {tag.label}
                  </span>
                ))}
              </div>
            )}

            {entry.resumeButton ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-solid"
                style={{ display: "inline-flex" }}
              >
                view my resume
              </a>
            ) : (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: 13,
                    color: "var(--accent-blue)",
                  }}
                >
                  {entry.when}
                </span>
                <ChevronDownIcon />
              </div>
            )}
          </Reveal>
        ))}
      </div>

      <p style={{ marginTop: 32, fontSize: 14, color: "var(--text-dim)" }}>
        want the play-by-play? <Link to="/work">see my work</Link>
      </p>
    </Layout>
  );
}
