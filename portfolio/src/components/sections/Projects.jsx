import { useRef, useState } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";
import { projects, sales } from "../../projects";
import { Artwork } from "../Artwork";
const archive = [
  ["Fresh Start", "Marwane-41/Fresh-Start"],
  ["Cookistry", "Ekkiddle/cookistry"],
  ["Uni Sports", "karanjot-bassi/UniSports"],
  ["Portfolio", "Marwane-41/Marwane.zaoudi-portfolio"],
];
function Comparison({ fr }) {
  function mean(start) {
    return (
      sales.slice(start, start + 28).reduce((a, b) => a + b) / 28
    ).toLocaleString(fr ? "fr" : "en", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });
  }
  return (
    <figure>
      <figcaption>
        {fr
          ? "Chiffre d’affaires quotidien moyen, toutes régions confondues, sur les 28 jours avant et à partir du 15 janvier 2021 (prix de 3 à 5 $)."
          : "Average daily revenue across all regions in the 28 days before and the 28 days starting January 15, 2021, when the price rose from $3 to $5."}
      </figcaption>
      {[0, 28].map((start, i) => (
        <div key={start}>
          {(fr ? ["Avant", "Après"] : ["Before", "After"])[i]} · {mean(start)}
          <div className="meter" style={{ width: i ? "100%" : "74.36%" }} />
        </div>
      ))}
    </figure>
  );
}
export function Projects({ fr }) {
  const list = projects(fr),
    dialog = useRef(null);
  const [index, select] = useState(0);
  const item = list[index];
  return (
    <section id="projects">
      <div className="wrap">
        <h2>{fr ? "Projets à la une" : "Featured Projects"}</h2>
        <div className="cards">
          {list.map(({ url, title, stack, summary }, i) => (
            <article key={url}>
              <Artwork index={i} />
              <div className="body">
                <h3>
                  <button
                    aria-haspopup="dialog"
                    onClick={() => {
                      select(i);
                      dialog.current.showModal();
                    }}
                  >
                    {title}
                    <ArrowUpRight />
                  </button>
                </h3>
                <p>{summary}</p>
                <div className="tags">
                  {stack.split(", ").map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a href={url}>
                  <Github /> GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
        <details>
          <summary>{fr ? "Autres projets" : "More projects"}</summary>
          {archive.map(([title, path]) => (
            <a key={path} href={"https://github.com/" + path}>
              {title} ↗
            </a>
          ))}
        </details>
        <dialog
          ref={dialog}
          aria-labelledby="title"
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
        >
          <div className="body">
            <button
              className="close"
              aria-label={fr ? "Fermer" : "Close"}
              onClick={() => dialog.current.close()}
            >
              <X />
            </button>
            <h3 id="title">{item.title}</h3>
            <p>{item.stack}</p>
            <h4>{fr ? "Ma contribution" : "My contribution"}</h4>
            <p>{item.detail}</p>
            {index === 1 && <Comparison fr={fr} />}
            <a href={item.url} className="btn">
              <Github />
              {fr ? "Voir sur GitHub" : "View on GitHub"}
            </a>
          </div>
        </dialog>
      </div>
    </section>
  );
}
