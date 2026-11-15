import Stars from "../components/Stars";
import SiteNav from "../components/SiteNav";
import { sideNotes } from "../data/content";

export default function OnTheSide() {
  return (
    <div className="page page--book">
      <Stars />
      <div className="container stack">
        <SiteNav />

        <section className="book-intro">
          <h1>On the Side</h1>
          <p className="lede">Other things that keep me going.</p>
        </section>

        <div className="notes">
          {sideNotes.map((n) => (
            <div key={n.title} className="note" style={{ background: n.bg, transform: `rotate(${n.rot}deg)` }}>
              <span className="note__pin" aria-hidden="true" style={{ background: n.pin }} />
              <span className="note__date" style={{ color: n.dateColor }}>{n.date}</span>
              <h3 className="note__title">{n.title}</h3>
              <p className="note__text">{n.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
