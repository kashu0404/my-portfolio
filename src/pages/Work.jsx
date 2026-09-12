import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import { work } from "../data/content";

const CHIP_CLASS = {
  blue: "chip chip-blue",
  green: "chip chip-green",
  gray: "chip chip-gray",
  brown: "chip chip-brown",
};

export default function Work() {
  return (
    <Layout>
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
        {work.map((role, i) => (
          <Reveal as="div" className="card" key={`${role.org}-${role.role}`} delay={i * 70}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                justifyContent: "space-between",
                marginBottom: 6,
                gap: 12,
              }}
            >
              <span
                className="font-pixel"
                style={{ fontSize: 18, lineHeight: 1.5, color: "var(--text-bright)" }}
              >
                {role.role}
              </span>
              <span
                className="mono"
                style={{ fontSize: 12, whiteSpace: "nowrap", color: "var(--accent-blue)" }}
              >
                {role.when}
              </span>
            </div>
            <p style={{ fontSize: 15, color: "var(--text-body)", marginBottom: 4 }}>
              {role.org}
            </p>
            {role.sub && (
              <p className="text-faint" style={{ fontSize: 13, marginBottom: 14 }}>
                {role.sub}
              </p>
            )}
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.5,
                color: "var(--text-body)",
                marginTop: role.sub ? 0 : 14,
                marginBottom: 14,
              }}
            >
              {role.description}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {role.skills.map((skill) => (
                <span key={skill} className={CHIP_CLASS[role.tag] || "chip chip-gray"}>
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Layout>
  );
}
