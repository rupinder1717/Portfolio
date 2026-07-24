import { profile } from "../data/content";
import "./Nav.css";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const initials = profile.name
  .split(" ")
  .map((w) => w[0])
  .join("");

export default function Nav() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="nav">
      <button className="nav__brand" onClick={() => scrollTo("home")}>
        <svg
          className="nav__logo"
          width="22"
          height="20"
          viewBox="0 0 22 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 2 L11 6.5 L16 2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="1.5" y="6.5" width="19" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
          <rect x="4.5" y="9.5" width="10.5" height="6" rx="1" fill="currentColor" opacity="0.3" />
          <circle cx="17" cy="15.3" r="0.9" fill="currentColor" />
        </svg>
        <span>{initials}</span>
      </button>
      <ul className="nav__links">
        {sections.map((s) => (
          <li key={s.id}>
            <button onClick={() => scrollTo(s.id)}>{s.label}</button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
