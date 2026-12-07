import { Link, NavLink } from "react-router-dom";
import { books, contact } from "../data/content";

export function BookIcon({ size = 24 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#F2B544" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2.5z" />
      <path d="M6 19h13v2H6" />
    </svg>
  );
}

// Pill nav shown on every book page. The active pill uses that book's spine colour.
export default function SiteNav() {
  return (
    <nav className="site-nav" aria-label="Site">
      <Link to="/" className="site-nav__home">
        <BookIcon />
        Kashmala&apos;s Library
      </Link>
      <div className="site-nav__links">
        {books.map((b) => (
          <NavLink
            key={b.path}
            to={b.path}
            end={b.path === "/"}
            className="site-nav__link"
            style={({ isActive }) =>
              isActive
                ? {
                    background: b.bg,
                    color: b.fg,
                    fontWeight: 700,
                    boxShadow: b.glow ? "0 0 0 2px #7FD6FF, 0 0 14px rgba(127,214,255,.45)" : "none",
                  }
                : undefined
            }
          >
            {b.title}
          </NavLink>
        ))}
        <a className="site-nav__resume" href={contact.resume} target="_blank" rel="noopener noreferrer">
          Resume <span aria-hidden="true">↗</span>
        </a>
      </div>
    </nav>
  );
}
