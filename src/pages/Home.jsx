import { Link } from "react-router-dom";
import Stars from "../components/Stars";
import { BookIcon } from "../components/SiteNav";
import { books, quote, contact } from "../data/content";

const DROP_DELAYS = [0.75, 0.95, 1.15, 1.35];

// Shelf style: "pixel" for pixel-art books, "classic" for realistic hardcovers.
const SHELF_STYLE = "pixel";

// Tiny pixel-art icons for the pixel books. Each letter is a colour, "." is empty.
const PIXEL_ICONS = [
  ["...aaa...", "..aaaab..", "ccccccccc", "..abbbb..", "...bbb..."], // planet with a ring
  ["...a...", "..aaa..", "..aca..", "..aaa..", ".baaab.", "b.ddd.b", "...d..."], // rocket
  ["...a...", "..aaa..", "aaaaaaa", "..aaa..", "...a..."], // sparkle
  ["..aaa..", ".aa....", "aa.....", "aa.....", ".aa....", "..aaa.."], // crescent moon
];

function PixelIcon({ rows, palette, size = 4 }) {
  return (
    <svg
      aria-hidden="true"
      width={rows[0].length * size}
      height={rows.length * size}
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      shapeRendering="crispEdges"
    >
      {rows.flatMap((row, y) =>
        row.split("").map((ch, x) =>
          ch === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={palette[ch]} />
        )
      )}
    </svg>
  );
}

function PixelSpine({ b, i }) {
  const look = LOOKS[i % LOOKS.length];
  return (
    <Link
      to={b.path}
      className="pixel-spine dropin"
      aria-label={b.title}
      style={{
        width: b.w,
        height: b.h,
        "--h": `${b.h}px`,
        "--c": b.bg,
        "--foil": look.foil,
        animationDelay: `${DROP_DELAYS[i]}s`,
      }}
    >
      <span className="pixel-spine__bands" aria-hidden="true" />
      <span className="pixel-spine__num" aria-hidden="true">{look.num}</span>
      <span className="pixel-spine__title">{b.title}</span>
      <PixelIcon rows={PIXEL_ICONS[i % PIXEL_ICONS.length]} palette={{ a: look.foil, b: "#C98A2E", c: "#7FD6FF", d: "#F28C38" }} />
      <span className="pixel-spine__bands" aria-hidden="true" />
    </Link>
  );
}

// Each book gets its own binding so the shelf doesn't look copy-pasted.
const LOOKS = [
  { kind: "bands", foil: "#E6CF94", num: "I" },
  { kind: "stars", foil: "#E6CF94", num: "II" },
  { kind: "label", foil: "#EDE3CC", num: "III" },
  { kind: "stripe", foil: "#EFE6D2", num: "IV" },
];

export default function Home() {
  return (
    <div className="page page--home">
      <Stars />
      <span className="shooting-star" aria-hidden="true" />

      <div className="container">
        <header className="home-header">
          <BookIcon size={28} />
          <span className="home-header__title">Kashmala&apos;s Library</span>
        </header>

        <div className="home-layout">
          <div className="home-main">
            <section className="home-hero">
              <h1>
                hi! i&apos;m kashmala!
              </h1>
              <p className="lede">
                Get to know me using one of these books.
              </p>
            </section>

            <div>
              <nav className="shelf" aria-label="Books">
                {SHELF_STYLE === "pixel" && books.map((b, i) => <PixelSpine key={b.path} b={b} i={i} />)}
                {SHELF_STYLE !== "pixel" && books.map((b, i) => {
                  const look = LOOKS[i % LOOKS.length];
                  return (
                    <Link
                      key={b.path}
                      to={b.path}
                      className={`spine spine--${look.kind} dropin`}
                      aria-label={b.title}
                      style={{
                        width: b.w,
                        height: b.h,
                        "--h": `${b.h}px`,
                        "--c": b.bg,
                        "--foil": look.foil,
                        animationDelay: `${DROP_DELAYS[i]}s`,
                      }}
                    >
                      <span className="spine__bands" aria-hidden="true" />
                      <span className="spine__num" aria-hidden="true">{look.num}</span>
                      <span className="spine__title">{b.title}</span>
                      <span className="spine__mark" aria-hidden="true">
                        {look.kind === "stars" ? "\u2726" : "K"}
                      </span>
                      <span className="spine__bands spine__bands--low" aria-hidden="true" />
                    </Link>
                  );
                })}
              </nav>
              <div className={SHELF_STYLE === "pixel" ? "shelf-board shelf-board--pixel" : "shelf-board"} aria-hidden="true" />
            </div>
          </div>

          <aside className="home-aside">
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
          </aside>
        </div>
      </div>
    </div>
  );
}
