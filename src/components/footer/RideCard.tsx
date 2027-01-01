import Cyclist from "@/components/footer/Cyclist";
import "./ride.css";

/** Boards along the road: places worked at and projects shipped. */
const BUILDINGS = [
  { name: "APPSPINE", wall: "#f2ede4", board: "#ff4f2b", ink: "#16141b", height: 176 },
  { name: "MOJIJA", wall: "#f7b733", board: "#16141b", ink: "#f2ede4", height: 142 },
  { name: "NAVAMBHAW", wall: "#e9785a", board: "#fbf8f2", ink: "#16141b", height: 196 },
  { name: "KAIRA", wall: "#8fc7b5", board: "#7a1f3d", ink: "#fbf8f2", height: 150 },
  { name: "ROYAL WHEELS", wall: "#f3d9b1", board: "#1f4e8c", ink: "#fbf8f2", height: 166 },
  { name: "ONLINEMART", wall: "#c9b6e4", board: "#16141b", ink: "#ffcf4a", height: 138 },
];

const GROUND = 322;
const PLOT = 200;
const COPIES = [0, 1200];

function Building({ index }: { index: number }) {
  const { name, wall, board, ink, height } = BUILDINGS[index];
  const left = index * PLOT;
  const top = GROUND - height;
  const rows = Math.floor((height - 74) / 30);
  return (
    <g>
      <path d={`M${left + 14} ${GROUND}V${top}h160v${height}z`} fill={wall} />
      <path d={`M${left + 8} ${top}h172v9H${left + 8}z`} fill="#16141b" />
      {Array.from({ length: rows * 4 }, (_, i) => (
        <rect key={i} x={left + 28 + (i % 4) * 36} y={top + 60 + Math.floor(i / 4) * 30} width="22" height="17" rx="2" fill="#2b4d6b" opacity="0.75" />
      ))}
      <rect x={left + 20} y={top + 19} width="148" height="31" rx="5" fill={board} />
      <text x={left + 94} y={top + 41} textAnchor="middle" fontSize="18" fill={ink} className="font-display font-extrabold">
        {name}
      </text>
      <path d={`M${left + 82} ${GROUND}v-20h24v20z`} fill="#16141b" />
      <g>
        <path d={`M${left + 190} ${GROUND + 6}v-40`} stroke="#5d3a22" strokeWidth="7" />
        <circle cx={left + 190} cy={GROUND - 52} r="25" fill="#2f8f4e" />
        <circle cx={left + 180} cy={GROUND - 40} r="17" fill="#3fa75f" />
      </g>
    </g>
  );
}

/** Cartoon of the site owner cycling past his work. The scene slides, the rider stays. */
export default function RideCard() {
  return (
    <div className="w-full rotate-3 overflow-hidden rounded-2xl shadow-2xl">
      <svg viewBox="0 0 640 440" role="img" aria-label="Cartoon of Manikant cycling past the companies and projects he has worked on" className="block w-full">
        <path d="M0 0h640v440H0z" fill="#4fb3e8" />
        <g className="ride-clouds" fill="#ffffff" opacity="0.9">
          {COPIES.map((x) =>
            [60, 380, 690, 1000].map((cloud, i) => (
              <path key={x + cloud} d={`M${x + cloud} ${52 + (i % 2) * 34}a16 16 0 0 1 20-22 25 25 0 0 1 46 2 17 17 0 0 1 14 20z`} />
            ))
          )}
        </g>
        <g className="ride-scene">
          {COPIES.map((x) => (
            <g key={x} transform={`translate(${x} 0)`}>
              {BUILDINGS.map((building, index) => (
                <Building key={building.name} index={index} />
              ))}
            </g>
          ))}
        </g>
        <path d="M0 322h640v22H0z" fill="#cfc6b6" />
        <path d="M0 344h640v96H0z" fill="#3b4250" />
        <g className="ride-road" fill="#f2ede4">
          {Array.from({ length: 31 }, (_, i) => (
            <path key={i} d={`M${i * 60} 421h34v6h-34z`} />
          ))}
        </g>
        <Cyclist />
      </svg>
    </div>
  );
}
