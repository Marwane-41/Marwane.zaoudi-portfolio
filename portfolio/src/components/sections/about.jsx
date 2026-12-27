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
                ? "J’ai étudié l’informatique à l’Université de Calgary de 2020 à 2025. Aujourd’hui, je poursuis mon parcours en troisième année à l’Université Hassan II de Casablanca. Ce que j’aime dans l’informatique, c’est partir d’une question toute simple et découvrir ce qu’il faut construire pour y répondre."
                : "I studied computer science at the University of Calgary from 2020 to 2025. Today I’m in my third year at Université Hassan II in Casablanca. My favorite part of computer science is starting with a simple question and figuring out what I need to build to answer it."}
            </p>
            <p>
              {fr
                ? "Combien de temps prendra une course en taxi à New York ? Avec mon équipe, j’ai dû commencer par une autre question. Quelles courses peut-on vraiment utiliser pour entraîner un modèle ? J’ai travaillé sur le nettoyage des données avec PySpark, puis nous avons testé plusieurs modèles en tenant compte de l’heure de départ et du jour de la semaine."
                : "Take a New York taxi ride. Before my team could predict how long it would take, we had to decide which trips we could trust. I worked on cleaning the records in PySpark, then we experimented with how pickup time and day of the week could help our models estimate trip duration."}
            </p>
            <p>
              {fr
                ? "J’aime aussi construire l’interface qui permet à quelqu’un d’explorer les résultats. Pour la simulation Quantium, j’ai créé un tableau de bord pour comparer les ventes par région autour d’une hausse de prix. Avec LandlordHub, je suis passé du côté de la gestion locative en reliant l’interface React à une API Express pour suivre les loyers."
                : "I also like building the part people actually use. For the Quantium simulation, I built a dashboard so someone could pick a region and see how sales changed around a price increase. With LandlordHub, I connected a React interface to an Express API so landlords could track rent payments."}
            </p>
          </div>
          <div className="experience">
            <h3>{fr ? "En dehors du code" : "Away from the keyboard"}</h3>
            <p>
              {fr
                ? "Pendant mes études à Calgary, j’ai travaillé en cuisine chez Delta Hotels de 2023 à 2025. En plein service, il fallait suivre plusieurs commandes à la fois et prévenir les collègues dès qu’un plat prenait du retard. J’en ai gardé deux habitudes qui me servent en équipe aujourd’hui. Je fais attention aux détails et je dis rapidement quand je bloque."
                : "While studying in Calgary, I worked as a line cook at Delta Hotels from 2023 to 2025. During a rush, I had to keep several orders straight and let the team know when something was running behind. I’ve taken two habits from the kitchen into group projects. I pay attention to the small details and speak up early when I’m stuck."}
            </p>
            <p>
              {fr
                ? "Au lycée Ikrae, en 2017 et 2018, j’ai aussi participé à des collectes de fonds et à la distribution de dons aux personnes dans le besoin."
                : "Earlier, in 2017 and 2018, I volunteered at Ikrae High School, helping raise funds and distribute donations to people in need."}
            </p>
            <h3>{fr ? "Été 2027" : "Summer 2027"}</h3>
            <p>
              {fr
                ? "Je cherche un stage en ingénierie des données, apprentissage automatique, science des données ou génie logiciel. J’aimerais apprendre comment une équipe fait évoluer un pipeline ou une application au fil des retours des utilisateurs."
                : "I’m looking for an internship in data engineering, machine learning, data science or software engineering. I’d love to learn how a team maintains a pipeline or an application as the people using it ask new questions."}
            </p>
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
