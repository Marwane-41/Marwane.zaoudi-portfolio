export function About({ fr }) {
  const labels = fr
    ? [
        "Langages",
        "Ingénierie des données",
        "Apprentissage automatique",
        "Bases de données",
        "Visualisation",
        "Développement web et outils",
      ]
    : [
        "Programming languages",
        "Data engineering",
        "Machine learning",
        "Databases",
        "Data visualization",
        "Web development & tools",
      ];
  return (
    <>
      <section id="about">
        <div className="wrap split">
          <div>
            <h2>{fr ? "À propos" : "About Me"}</h2>
            <p>
              {fr
                ? "J’aime suivre une donnée depuis sa source jusqu’à l’écran où elle aide à prendre une décision. Je cherche un stage pour l’été 2027 en ingénierie des données, apprentissage automatique, science des données ou génie logiciel."
                : "I like following a dataset from its raw files to the screen where someone makes a decision. I’m seeking a Summer 2027 internship in data engineering, machine learning, data science or software engineering."}
            </p>
          </div>
          <div>
            <h3>Université Hassan II</h3>
            <p>
              Casablanca ·{" "}
              {fr ? "Informatique, 3ᵉ année" : "Computer Science, third year"}
            </p>
            <h3>University of Calgary</h3>
            <p>
              {fr ? "Études en informatique" : "Computer Science studies"} ·
              2020–2025
            </p>
            <details>
              <summary>
                {fr ? "Expérience et bénévolat" : "Work & volunteering"}
              </summary>
              <p>
                Delta Hotels Calgary · {fr ? "Cuisinier" : "Line cook"} ·
                2023–2025
              </p>
              <p>
                Ikrae High School ·{" "}
                {fr
                  ? "Collecte et distribution de dons"
                  : "Fundraising and donation distribution"}{" "}
                · 2017–2018
              </p>
            </details>
          </div>
        </div>
      </section>
      <section id="skills">
        <div className="wrap">
          <h2>{fr ? "Compétences techniques" : "Technical Skills"}</h2>
          <div className="skills">
            {[
              "Python, SQL, Java, JavaScript, C, C++, Bash, " +
                (fr ? "assembleur" : "Assembly"),
              "Apache Spark, PySpark, pandas, Dask",
              fr
                ? "Régression, gradient boosting, modélisation statistique"
                : "Regression, gradient boosting, statistical modeling",
              "MongoDB, MySQL",
              "Matplotlib, Dash, Plotly",
              "React, Next.js, HTML, Tailwind CSS, Node.js, Express, Git",
            ].map((s, i) => (
              <div key={s}>
                <h3>{labels[i]}</h3>
                <p>{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
