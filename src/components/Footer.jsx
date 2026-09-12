import { contact } from "../data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <span>&copy; Kashmala</span>
      <span className="footer-links">
        <a href={`mailto:${contact.email}`}>email</a>
        <a href={contact.linkedin.url} target="_blank" rel="noreferrer">
          {contact.linkedin.label}
        </a>
        <a href={contact.github.url} target="_blank" rel="noreferrer">
          {contact.github.label}
        </a>
      </span>
    </footer>
  );
}
