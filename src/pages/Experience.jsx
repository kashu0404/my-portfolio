import { useState } from "react";
import Stars from "../components/Stars";
import SiteNav from "../components/SiteNav";
import { planets } from "../data/content";

// Surface textures so each planet looks a little more real.
const HL = "radial-gradient(circle at 30% 28%, rgba(255,255,255,.45) 0, rgba(255,255,255,0) 32%)";
const SKIN = {
  unity: `${HL}, radial-gradient(circle at 64% 68%, rgba(60,10,25,.28) 0 9%, rgba(0,0,0,0) 10%), radial-gradient(circle at 38% 62%, rgba(60,10,25,.22) 0 6%, rgba(0,0,0,0) 7%), radial-gradient(circle at 70% 36%, rgba(60,10,25,.2) 0 5%, rgba(0,0,0,0) 6%), radial-gradient(circle at 35% 35%, #FAD0D8 0, #D27587 50%, #4A1E2A 100%)`,
  opg: `${HL}, repeating-linear-gradient(168deg, rgba(255,255,255,.10) 0 5px, rgba(90,50,5,.14) 5px 12px, rgba(255,255,255,0) 12px 17px), radial-gradient(circle at 35% 35%, #FFE7B0 0, #DE9C38 50%, #5A3407 100%)`,
  ongov: `${HL}, repeating-linear-gradient(174deg, rgba(255,255,255,.12) 0 7px, rgba(8,28,80,.22) 7px 16px, rgba(255,255,255,.05) 16px 24px, rgba(8,28,80,.12) 24px 30px), radial-gradient(ellipse at 62% 64%, rgba(255,255,255,.25) 0 6%, rgba(0,0,0,0) 8%), radial-gradient(circle at 35% 35%, #D4F2FF 0, #3E9FD8 48%, #0A1F4A 100%)`,
  research: `${HL}, radial-gradient(circle at 62% 60%, rgba(30,15,70,.32) 0 8%, rgba(0,0,0,0) 9%), radial-gradient(circle at 40% 68%, rgba(30,15,70,.25) 0 5%, rgba(0,0,0,0) 6%), repeating-linear-gradient(160deg, rgba(255,255,255,.08) 0 6px, rgba(40,20,90,.14) 6px 14px), radial-gradient(circle at 35% 35%, #E6DCFF 0, #8B6FE0 50%, #1F1450 100%)`,
  next: `${HL}, radial-gradient(ellipse at 40% 45%, rgba(20,80,45,.55) 0 14%, rgba(0,0,0,0) 15%), radial-gradient(ellipse at 66% 62%, rgba(20,80,45,.5) 0 10%, rgba(0,0,0,0) 11%), radial-gradient(circle at 35% 35%, #D8F8E4 0, #4DB07E 50%, #0E3A26 100%)`,
};

export default function Experience() {
  const [picked, setPicked] = useState(planets[0].id);
  const [visited, setVisited] = useState([planets[0].id]);
  const sel = planets.find((p) => p.id === picked);

  const pick = (id) => {
    setPicked(id);
    if (!visited.includes(id)) setVisited([...visited, id]);
  };

  return (
    <div className="page page--space">
      <Stars />
      <div className="container stack">
        <SiteNav />

        <section className="book-intro">
          <h1>Experience</h1>
          <p className="lede">Visit every planet to read about my experience.</p>
          <p className="visited">
            planets visited: <span>{visited.length} / {planets.length}</span>
          </p>
        </section>

        <div className="orbit">
          <div className="orbit__line" aria-hidden="true" />
          <div className="orbit__planets">
            {planets.map((p, i) => {
              const on = p.id === picked;
              const s = p.size;
              return (
                <div key={p.id} className={`planet-wrap ${on ? "still" : `float d${i % 4}`}`}>
                  <div className="planet-box" style={{ width: s, height: s }}>
                    <button
                      type="button"
                      className="planet"
                      aria-label={`Planet: ${p.name}`}
                      aria-pressed={on}
                      onClick={() => pick(p.id)}
                      style={{
                        width: s,
                        height: s,
                        background: SKIN[p.id],
                        boxShadow: `inset -${Math.round(s / 6)}px -${Math.round(s / 10)}px ${Math.round(s / 5)}px rgba(0,0,0,.55), 0 0 ${Math.round(s / 4)}px ${p.color}55${on ? `, 0 0 0 4px #070914, 0 0 0 6px ${p.color}, 0 0 40px ${p.color}` : ""}`,
                      }}
                    />
                    {p.ring && (
                      <span
                        className="planet-ring"
                        aria-hidden="true"
                        style={{
                          width: Math.round(s * 1.75),
                          height: Math.round(s * 0.42),
                          marginLeft: -Math.round(s * 0.875),
                          marginTop: -Math.round(s * 0.21),
                        }}
                      />
                    )}
                  </div>
                  <span className="planet-label" style={{ color: on ? "#7FD6FF" : "#A9B6D6" }}>{p.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <section className="mission-log" aria-live="polite">
          <div className="mission-log__top">
            <span className="mission-log__status">{sel.status}</span>
          </div>
          <h2>{sel.name}</h2>
          <p>{sel.text}</p>
        </section>
      </div>
    </div>
  );
}
