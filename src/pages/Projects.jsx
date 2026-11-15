import { useEffect, useState } from "react";
import Stars from "../components/Stars";
import SiteNav from "../components/SiteNav";
import { projects } from "../data/content";

function Cover({ p, tall }) {
  return (
    <div className={`cover${tall ? " cover--tall" : ""}`} style={{ background: p.imgBg }}>
      <img src={p.img} alt={p.alt} style={{ objectFit: p.fit }} />
    </div>
  );
}

function ProjectView({ p, onClose }) {
  // Close with Escape, and stop the page behind from scrolling.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="project-view"
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="project-view__inner">
        <div className="project-view__head">
          <h2>{p.title}</h2>
          <button type="button" className="close-btn" aria-label="Close project" onClick={onClose}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <Cover p={p} tall />
        <div className="project-view__body">
          <div className="project-view__text">
            <div className="chips">
              {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
            <p>{p.more}</p>
          </div>
          <div className="project-view__actions">
            {p.github && (
              <a className="btn btn--pink" href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            )}
            {p.devpost && (
              <a className="btn" href={p.devpost} target="_blank" rel="noopener noreferrer">Devpost</a>
            )}
            {p.comingSoon && <span className="stamp">more coming soon</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [openId, setOpenId] = useState(null);
  const open = projects.find((p) => p.id === openId);

  return (
    <div className="page page--book">
      <Stars />
      <div className="container stack">
        <SiteNav />

        <section className="book-intro">
          <h1>Projects</h1>
          <p className="lede">Some projects from hackathons and academia.</p>
        </section>

        <div className="project-grid">
          {projects.map((p) => (
            <article key={p.id} className="project-card">
              <button type="button" className="project-card__cover" aria-label={`Open ${p.title}`} onClick={() => setOpenId(p.id)}>
                <Cover p={p} />
              </button>
              <div className="project-card__body">
                <div className="project-card__title">
                  <span className="initial" aria-hidden="true">{p.title.charAt(0).toUpperCase()}</span>
                  <h3>{p.title}</h3>
                </div>
                <div className="chips">
                  {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <p>{p.text}</p>
                <button type="button" className="read-more" onClick={() => setOpenId(p.id)}>read more +</button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {open && <ProjectView p={open} onClose={() => setOpenId(null)} />}
    </div>
  );
}
