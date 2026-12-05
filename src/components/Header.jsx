import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const NAV = [
  { id: "projects", label: "Projets" },
  { id: "about", label: "Parcours" },
  { id: "skills", label: "Stack" },
  { id: "contact", label: "Contact" },
];

function Header() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const menu = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-12% 0px -60% 0px" },
    );
    for (const item of NAV) {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector("a")?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <nav
        className="header-inner container"
        aria-label="Navigation principale"
      >
        <a
          className="wordmark"
          href="#home"
          aria-label="Aymane KOURBISSE — accueil"
          onClick={() => setOpen(false)}
        >
          <span className="monogram">
            AK<span>_</span>
          </span>
          <span className="wordmark-name">
            AYMANE KOURBISSE<span>IA & APPLICATIONS</span>
          </span>
        </a>
        <ul className="desktop-nav">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="header-actions">
          <a className="header-availability" href="#contact">
            <span className="status-dot" aria-hidden="true" /> Disponible
          </a>
          <ThemeToggle />
          <button
            ref={menuButton}
            className="menu-toggle"
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            <span aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
        </div>
        <div
          ref={menu}
          id="mobile-navigation"
          className="mobile-nav"
          hidden={!open}
        >
          <ul>
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "location" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Header;
