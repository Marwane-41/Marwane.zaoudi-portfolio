import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Home } from "./components/sections/home";
import { About } from "./components/sections/about";
import { Projects } from "./components/sections/Projects";
import { Contact } from "./components/sections/contact";
function preference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
export default function App() {
  const [fr, setFr] = useState(
    () =>
      (new URLSearchParams(location.search).get("lang") ||
        preference("lang")) === "fr",
  );
  const [light, setLight] = useState(() => preference("theme") === "light");
  useEffect(() => {
    // On direct links the browser can resolve the fragment before React mounts.
    const section = document.getElementById(location.hash.slice(1));
    if (section?.matches("main > section")) {
      section.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  useEffect(() => {
    const lang = fr ? "fr" : "en",
      theme = light ? "light" : "dark";
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = theme;
    document.title =
      "Marwane Zaoudi | " +
      (fr
        ? "Ingénierie des données et apprentissage automatique"
        : "Data Engineering & Machine Learning");
    try {
      localStorage.setItem("lang", lang);
      localStorage.setItem("theme", theme);
    } catch {
      /* Private browsing */
    }
  }, [fr, light]);
  function switchLang() {
    const url = new URL(location.href);
    url.searchParams.set("lang", fr ? "en" : "fr");
    history.replaceState(null, "", url);
    setFr(!fr);
  }
  return (
    <>
      <a className="skip" href="#content">
        {fr ? "Aller au contenu" : "Skip to content"}
      </a>
      <Navbar {...{ fr, light, switchLang }} toggle={() => setLight(!light)} />
      <main id="content" tabIndex={-1}>
        <Home fr={fr} />
        <Projects fr={fr} />
        <About fr={fr} />
        <Contact fr={fr} />
      </main>
    </>
  );
}
