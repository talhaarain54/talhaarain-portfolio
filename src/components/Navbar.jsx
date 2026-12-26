import { useState } from "react";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { NAV, PROFILE } from "../data/content.js";

export default function Navbar({ theme, onToggleTheme, active }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="wrap nav__row">
        <a className="nav__logo" href="#home" onClick={close} aria-label="Home">
          <span className="nav__mark">MT</span>
          <span className="nav__name">{PROFILE.name.split(" ").slice(1, 2)}</span>
        </a>

        <nav className={`nav__links ${open ? "is-open" : ""}`} aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={close}
              className={active === n.id ? "is-active" : ""}
              aria-current={active === n.id ? "true" : undefined}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a className="btn btn--primary nav__hire" href="#contact">Hire me</a>
        <button
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <FiSun /> : <FiMoon />}
        </button>
        <button
          className="icon-btn nav__burger"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}
