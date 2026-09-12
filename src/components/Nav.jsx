import { NavLink } from "react-router-dom";
import { nav } from "../data/content";

export default function Nav() {
  return (
    <nav className="nav">
      {nav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/"}
          className={({ isActive }) =>
            `nav-link${isActive ? " active" : ""}`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
