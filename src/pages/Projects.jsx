import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import { projects } from "../data/content";

const CHIP_CLASS = {
  blue: "chip chip-blue",
  green: "chip chip-green",
  gray: "chip chip-gray",
  brown: "chip chip-brown",
};

const TAG_COLORS = ["blue", "green", "gray", "brown"];

export default function Projects() {
  return (
    <Layout>
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
        {projects.map((project, i) => (
          <Reveal as="div" className="card" key={project.name} delay={i * 70}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: 10,
                marginBottom: 10,
              }}
            >
              <span
                className="font-pixel"
                style={{ fontSize: 18, lineHeight: 1.5, color: "var(--text-bright)" }}
              >
                {project.name}
              </span>
              <span className="mono" style={{ fontSize: 12, color: "var(--accent-blue)" }}>
                {project.year}
              </span>
            </div>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.5,
                color: "var(--text-body)",
                marginBottom: 14,
              }}
            >
              {project.description}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
              {project.tags.map((tag, ti) => (
                <span
                  key={tag}
                  className={CHIP_CLASS[TAG_COLORS[(i + ti) % TAG_COLORS.length]]}
                >
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="mono"
              style={{ fontSize: 13 }}
            >
              view on github &#8599;
            </a>
          </Reveal>
        ))}
      </div>
    </Layout>
  );
}
