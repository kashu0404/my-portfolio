import { useState } from "react";
import Stars from "../components/Stars";
import SiteNav from "../components/SiteNav";
import { about, quote, contact } from "../data/content";

const SOLUTION = [1, 2, 3, 4, 3, 4, 1, 2, 2, 1, 4, 3, 4, 3, 2, 1];
const GIVEN = [1, 0, 0, 4, 0, 4, 1, 0, 2, 0, 0, 3, 0, 3, 2, 0];

function MiniSudoku() {
  const [grid, setGrid] = useState(GIVEN);
  const solved = grid.every((v, i) => v === SOLUTION[i]);

  const cycle = (i) => {
    const next = grid.slice();
    next[i] = (next[i] % 4) + 1;
    setGrid(next);
  };

  return (
    <div className="puzzle newsprint">
      <div className="sudoku" role="group" aria-label="Mini sudoku, 4 by 4">
        {grid.map((v, i) => {
          const r = Math.floor(i / 4);
          const c = i % 4;
          const cls = `sudoku__cell${r === 0 || r === 2 ? " t" : ""}${c === 0 || c === 2 ? " l" : ""}`;
          const label = `Row ${r + 1}, column ${c + 1}, ${v || "empty"}`;
          return GIVEN[i] ? (
            <div key={i} className={`${cls} given`} aria-label={label}>{v}</div>
          ) : (
            <button key={i} type="button" className={cls} aria-label={label} onClick={() => cycle(i)}>
              {v || ""}
            </button>
          );
        })}
      </div>
      <div className="puzzle__side">
        <span className="puzzle__title">The Daily Puzzle</span>
        <span className="puzzle__hint">easy · play sudoku with me.</span>
        {solved ? (
          <span className="puzzle__solved">solved! you&apos;re a puzzle person too.</span>
        ) : (
          <button type="button" className="text-btn" onClick={() => setGrid(GIVEN)}>reset puzzle</button>
        )}
      </div>
    </div>
  );
}

export default function About() {
  const pct = Math.round((about.booksRead / about.booksGoal) * 100);
  return (
    <div className="page page--book">
      <Stars />
      <div className="container stack">
        <SiteNav />

        <section className="book-intro">
          <h1>hi! i&apos;m kashmala!</h1>
          <p className="lede">{about.school}</p>
        </section>

        <div className="about-top">
          <div className="ruled about-card">
            <p className="kicker">in my own words</p>
            <p className="about-card__text">{about.paragraph}</p>
          </div>

          <div className="about-side">
            <figure className="quote-card">
              <span className="quote-card__ribbon" aria-hidden="true" />
              <span className="quote-card__mark" aria-hidden="true">&#8220;</span>
              <blockquote>{quote.text}</blockquote>
              <figcaption>
                {quote.author}, <cite>{quote.work}</cite>
              </figcaption>
            </figure>

            <div className="library-card">
              <div className="library-card__name">say hi</div>
              <div className="library-card__links">
                <a href={`mailto:${contact.email}`}>email</a>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">linkedin</a>
                <a href={contact.github} target="_blank" rel="noopener noreferrer">github</a>
                <a href={contact.resume} target="_blank" rel="noopener noreferrer">resume</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mini-row">
          <div className="reading notebook">
            <div className="reading__top">
              <div className="reading__count">
                <span className="kicker">reading log</span>
                <span className="reading__num">
                  {about.booksRead} / {about.booksGoal} <small>books this year</small>
                </span>
              </div>
              <div className="reading__stack" aria-hidden="true">
                <span style={{ width: 9, height: 30, background: "#3E5C76" }} />
                <span style={{ width: 11, height: 36, background: "#7A3E48" }} />
                <span style={{ width: 8, height: 26, background: "#C98A2E" }} />
                <span style={{ width: 10, height: 33, background: "#3F6B52" }} />
                <span style={{ width: 12, height: 36, background: "#9CC3E6" }} />
              </div>
            </div>
            <div className="progress" role="img" aria-label={`${about.booksRead} of ${about.booksGoal} books read`}>
              <div style={{ width: `${pct}%` }} />
            </div>
            <p className="reading__current">
              currently reading: <strong>{about.currentlyReading}</strong>
            </p>
          </div>

          <div className="recs">
            <span className="kicker">books i&apos;d recommend</span>
            <div className="pile">
              {about.recommended.map((b, i) => (
                <div key={i} className={`pile__book pile__book--${i % 3}`}>
                  <span className="pile__title">{b.title}</span>
                  <span className="pile__author">{b.author}</span>
                </div>
              ))}
            </div>
          </div>

          <MiniSudoku />
        </div>
      </div>
    </div>
  );
}
