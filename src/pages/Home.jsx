import { Link } from "react-router-dom";
import { hero, contact } from "../data/content";
import { PageIcon, BookIcon } from "../components/icons";
import Nav from "../components/Nav";
import Reveal from "../components/Reveal";
import SparkleOnClick from "../components/SparkleOnClick";
import InterestStrip from "../components/InterestStrip";

export default function Home() {
  return (
    <div className="page">
      <div className="page-inner" style={{ textAlign: "center" }}>
        <Nav />

        <Reveal as="div" className="page-badge">
          <PageIcon />
        </Reveal>

        <Reveal
          as="h1"
          delay={70}
          className="font-pixel"
          style={{
            fontSize: 22,
            color: "var(--text-bright)",
            marginBottom: 18,
          }}
        >
          {hero.greeting}
        </Reveal>
        <Reveal
          as="p"
          delay={140}
          style={{ fontSize: 16, color: "var(--text-dim)", marginBottom: 32 }}
        >
          {hero.tagline}
        </Reveal>

        <Reveal
          as="div"
          delay={210}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            marginBottom: 32,
          }}
        >
          {hero.bullets.map((bullet) => (
            <div
              key={bullet}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 9,
                fontSize: 15,
                color: "var(--text-body)",
              }}
            >
              <BookIcon />
              <span>{bullet}</span>
            </div>
          ))}
        </Reveal>

        <Reveal as="div" delay={245} style={{ marginBottom: 32 }}>
          <p
            className="mono"
            style={{ fontSize: 12, color: "var(--text-faint)", marginBottom: 14 }}
          >
            when i&apos;m not doing that:
          </p>
          <InterestStrip />
        </Reveal>

        <Reveal as="div" delay={280} style={{ display: "flex", gap: 12, marginBottom: 40 }}>
          <SparkleOnClick>
            <a href={hero.primaryButton.href} className="btn btn-outline">
              {hero.primaryButton.label}
            </a>
          </SparkleOnClick>
          <SparkleOnClick>
            <Link to={hero.secondaryButton.to} className="btn btn-solid">
              {hero.secondaryButton.label}
            </Link>
          </SparkleOnClick>
        </Reveal>


        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 13,
            color: "var(--text-faint)",
          }}
        >
          <span>&copy; Kashmala Fareed</span>
          <span className="footer-links">
            <a href={`mailto:${contact.email}`}>email</a>
            <a href={contact.linkedin.url} target="_blank" rel="noreferrer">
              {contact.linkedin.label}
            </a>
            <a href={contact.github.url} target="_blank" rel="noreferrer">
              {contact.github.label}
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
