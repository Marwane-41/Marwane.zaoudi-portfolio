import { Github, Linkedin, Mail, Download, MapPin } from "lucide-react";
import { Terrain } from "../Terrain";
export function Social({ full = false }) {
  return (
    <div className="social">
      {[
        [Github, "GitHub", "https://github.com/Marwane-41"],
        [Linkedin, "LinkedIn", "https://www.linkedin.com/in/marwane-zaoudi/"],
        [Mail, "Email", "mailto:zaoudimarwane5@gmail.com"],
      ].map((entry) => {
        const [Icon, name, url] = entry;
        return (
          <a key={name} href={url} aria-label={name} title={name}>
            <Icon />
            {full && (name === "Email" ? url.slice(7) : name)}
          </a>
        );
      })}
    </div>
  );
}
export function Home({ fr }) {
  return (
    <section id="home">
      <div className="wrap hero">
        <div className="intro">
          <div className="status">
            <i />
            {fr
              ? "Disponible pour un stage · Été 2027"
              : "Available for Summer 2027 internships"}
          </div>
          <h1>
            Marwane Zaoudi<span>.</span>
          </h1>
          <h2>
            {fr ? "Étudiant en informatique" : "Computer Science Student"}{" "}
            <b>|</b>{" "}
            {fr
              ? "Ingénierie des données et apprentissage automatique"
              : "Data Engineering & Machine Learning"}
          </h2>
          <p>
            {fr
              ? "En troisième année à l’Université Hassan II de Casablanca, je construis des pipelines de données, expérimente avec des modèles prédictifs et développe des applications web."
              : "I’m a third-year student at Université Hassan II in Casablanca. I build data pipelines, experiment with machine learning models and turn real datasets into practical applications."}
          </p>
          <div className="actions">
            <a
              className="btn"
              href={
                import.meta.env.BASE_URL +
                "Marwane-Zaoudi-" +
                (fr ? "FR" : "EN") +
                ".pdf"
              }
              download
            >
              <Download />
              {fr ? "Télécharger le CV" : "Download CV"}
            </a>
            <Social />
          </div>
        </div>
        <div className="landscape">
          <Terrain />
          <small>
            <MapPin /> Casablanca, {fr ? "Maroc" : "Morocco"}
          </small>
        </div>
      </div>
    </section>
  );
}
