import { sales } from "../projects";
function MapArt() {
  return (
    <>
      <defs>
        <pattern
          id="blocks"
          width="61"
          height="18"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 18V0H61M31 0v18"
            stroke="#5a5145"
            strokeWidth="2"
            fill="none"
          />
          <path d="M4 5h21m10 8h16" stroke="#2c2b29" strokeWidth="5" />
        </pattern>
      </defs>
      <g transform="rotate(-29 200 100)">
        <path
          fill="url(#blocks)"
          d="M-80 -150H355V350H-80zM380 -150h120v500H380z"
        />
        <path
          d="M-40 0L320 210M55 -40L100 290M20 126H460"
          fill="none"
          stroke="#79634a"
          strokeWidth="2"
        />
        <path
          d="M91 90h61V54h92v54h61"
          stroke="#ffae42"
          strokeWidth="4"
          fill="none"
          style={{ filter: "drop-shadow(0 0 4px orange)" }}
        />
        {[
          [91, 90],
          [305, 108],
        ].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="16" fill="#ffae4255" />
            <circle
              cx={x}
              cy={y}
              r="7"
              fill="#ffae42"
              stroke="white"
              strokeWidth="3"
            />
          </g>
        ))}
      </g>
    </>
  );
}
function Plot() {
  const points = sales
    .map((s, i) => [(i * 400) / 55, 155 - (s - 6000) * 0.034].join(","))
    .join(" ");
  return (
    <>
      <defs>
        <linearGradient id="area" x2="0" y2="1">
          <stop stopColor="#aa86ff" stopOpacity=".58" />
          <stop offset="1" stopColor="#9777ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M200 12V200" stroke="#d3bcff" strokeDasharray="4 4" />
      <polygon points={"0,200 " + points + " 400,200"} fill="url(#area)" />
      <polyline
        points={points}
        stroke="#bf9aff"
        strokeWidth="3"
        fill="none"
        strokeLinejoin="round"
      />
      <circle cx="203.6" cy="60" r="5" fill="white" />
    </>
  );
}
function Buildings() {
  return (
    <g stroke="#64daca" strokeWidth=".85">
      {[
        [102, 100],
        [202, 38],
        [298, 83],
        [163, 132],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path fill="#154942" d="M-57 0v170l57 29V29z" />
          <path fill="#0b2929" d="M57 0v170L0 199V29z" />
          <path fill="#287a70" d="M0 -29L57 0 0 29 -57 0Z" />
          <path fill="none" d="M-39 0L0 -20 39 0 0 20Z" />
          {Array.from({ length: 11 }, (_, i) => (
            <path
              key={i}
              transform={`translate(0 ${i * 15})`}
              d="M-57 0L0 29 57 0M-50 10l43 22M7 32l43 -22"
              fill="none"
              opacity=".8"
            />
          ))}
        </g>
      ))}
    </g>
  );
}
export function Artwork({ index }) {
  return (
    <svg
      className={"art a" + index}
      viewBox="0 0 400 200"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      {
        [<MapArt key="map" />, <Plot key="plot" />, <Buildings key="build" />][
          index
        ]
      }
    </svg>
  );
}
