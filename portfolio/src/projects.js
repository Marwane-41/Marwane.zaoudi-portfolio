export function projects(fr) {
  return [
    [
      "Project_Seng550",
      fr
        ? "Prédiction de la durée des trajets en taxi à New York"
        : "NYC Taxi Trip Duration Prediction",
      "Python, PySpark, Machine Learning",
      fr
        ? "Comment estimer la durée d’un trajet à partir de la distance, du lieu et de l’horaire ?"
        : "How well can distance, location and pickup time explain the duration of a New York taxi ride?",
      fr
        ? "Dans ce projet en équipe, j’ai travaillé sur le nettoyage des courses avec PySpark et le filtrage des durées aberrantes. Nous avons extrait l’heure de départ et le jour de la semaine, puis testé la régression linéaire et les arbres à gradient renforcé."
        : "On a team project, I worked on cleaning trip records in PySpark and filtering out implausible durations. We extracted pickup hour and day of week and experimented with linear regression and gradient-boosted trees.",
    ],
    [
      "data-analytics-simulation-quantium",
      fr
        ? "Simulation d’analyse de données Quantium"
        : "Quantium Data Analytics Simulation",
      "Python, pandas, Dash, Plotly",
      fr
        ? "Analyse des ventes de Pink Morsels par région avant et après une hausse de prix."
        : "I analyzed Pink Morsel transactions and built a dashboard to explore regional sales around a price increase.",
      fr
        ? "J’ai fusionné trois fichiers CSV avec pandas, isolé les transactions du produit et multiplié les quantités par les prix. Mon tableau de bord Dash permet de filtrer les courbes Plotly par région."
        : "I combined three CSV files in pandas, isolated Pink Morsels and multiplied quantities by unit prices. I added a region selector to the Dash app so users can compare sales trends in Plotly.",
    ],
    [
      "LandlordHub",
      "LandlordHub",
      "React, Node.js, Express, MongoDB",
      fr
        ? "Une application de gestion locative pour suivre les locataires, les loyers et les retards de paiement."
        : "I built a rental management app for landlords to manage tenant records, log rent payments and spot overdue balances.",
      fr
        ? "J’ai relié l’interface React à une API Express sous Node.js. MongoDB conserve les coordonnées, les numéros de logement et les paiements. Le tableau de bord récapitule les loyers perçus."
        : "I connected a React dashboard to an Express API running on Node.js. MongoDB stores tenant contact details, unit numbers and payment records. Landlords can edit records and review rent collected across units.",
    ],
  ].map(([repo, title, stack, summary, detail]) => ({
    url: "https://github.com/Marwane-41/" + repo,
    title,
    stack,
    summary,
    detail,
  }));
}
// Daily revenue across all regions from formatted_sales.csv, Dec 18 2020 – Feb 11 2021.
export const sales = [
  6882, 6618, 6576, 6366, 6483, 6675, 6462, 6699, 6639, 6798, 6702, 6576, 6429,
  6858, 6501, 6501, 6735, 6792, 6405, 6912, 6711, 6513, 6606, 6396, 6513, 6330,
  6546, 6582, 8795, 8985, 8990, 8910, 9200, 9385, 8810, 9080, 8705, 8800, 8715,
  8840, 8090, 8740, 9050, 9225, 9050, 8935, 9060, 8705, 9105, 8745, 8925, 8225,
  9075, 9105, 8355, 8915,
];
