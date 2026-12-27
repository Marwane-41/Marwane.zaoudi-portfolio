import { useState, useRef, useEffect } from "react";
import { Menu, X, Sun, Moon, Globe2 } from "lucide-react";
export function Navbar({ fr, light, switchLang, toggle }) {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("home");
  const trigger = useRef(null);
  const labels = fr
    ? ["Accueil", "Projets", "À propos", "Compétences", "Contact"]
    : ["Home", "Projects", "About", "Skills", "Contact"];
  useEffect(() => {
    function update() {
      const current = [...document.querySelectorAll("main>section")]
        .filter((el) => el.getBoundingClientRect().top < innerHeight * 0.36)
        .pop();
      setActive(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2
          ? "contact"
          : current?.id || "home",
      );
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          trigger.current.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a
          className="brand"
          href="#home"
          aria-label="Marwane Zaoudi"
          onClick={() => setOpen(false)}
        >
          MZ<span>.</span>
        </a>
        <div className="controls">
          <button onClick={switchLang} aria-label={fr ? "English" : "Français"}>
            <Globe2 />
            {fr ? "EN" : "FR"}
          </button>
          <button
            aria-label={fr ? "Mode clair" : "Light mode"}
            aria-pressed={light}
            onClick={toggle}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <button
            className="menu"
            ref={trigger}
            aria-expanded={open}
            aria-controls="nav"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="nav" data-open={open}>
          {["home", "projects", "about", "skills", "contact"].map((id, i) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {labels[i]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
