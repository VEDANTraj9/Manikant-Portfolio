const HIP = { x: 284, y: 292 };
const CRANK = { x: 302, y: 372 };
const PEDAL_REACH = 17;
const THIGH = 50;
const SHIN = 52;
const FRAMES = 24;
const DEGREES = 180 / Math.PI;

/** Where hip and knee must bend for the foot to sit on the pedal at a given crank angle. */
function legPose(crankAngle: number) {
  const footX = CRANK.x + PEDAL_REACH * Math.cos(crankAngle);
  const footY = CRANK.y + PEDAL_REACH * Math.sin(crankAngle);
  const reach = Math.hypot(footX - HIP.x, footY - HIP.y);
  const toFoot = Math.atan2(footY - HIP.y, footX - HIP.x);
  const thigh = toFoot - Math.acos((THIGH ** 2 + reach ** 2 - SHIN ** 2) / (2 * THIGH * reach));
  const kneeX = HIP.x + THIGH * Math.cos(thigh);
  const kneeY = HIP.y + THIGH * Math.sin(thigh);
  const shin = Math.atan2(footY - kneeY, footX - kneeX);
  // Both bones are drawn pointing straight down (90 degrees).
  return { thigh: (thigh * DEGREES - 90).toFixed(2), shin: ((shin - thigh) * DEGREES).toFixed(2) };
}

const keyframes = (bone: "thigh" | "shin") =>
  `@keyframes ride-${bone}{${Array.from({ length: FRAMES + 1 }, (_, i) => {
    const share = i / FRAMES;
    return `${(share * 100).toFixed(2)}%{transform:rotate(${legPose(share * 2 * Math.PI)[bone]}deg)}`;
  }).join("")}}`;

const LEG_MOTION = keyframes("thigh") + keyframes("shin");
const origin = (x: number, y: number) => ({ transformOrigin: `${x}px ${y}px` });

function Leg({ color, far = false }: { color: string; far?: boolean }) {
  const rest = legPose(far ? Math.PI : 0);
  const knee = { x: HIP.x, y: HIP.y + THIGH };
  return (
    <g className={far ? "ride-far-leg" : undefined} strokeLinecap="round">
      <g className="ride-thigh" style={{ ...origin(HIP.x, HIP.y), transform: `rotate(${rest.thigh}deg)` }}>
        <path d={`M${HIP.x} ${HIP.y}V${knee.y}`} stroke={color} strokeWidth="17" />
        <g className="ride-shin" style={{ ...origin(knee.x, knee.y), transform: `rotate(${rest.shin}deg)` }}>
          <path d={`M${knee.x} ${knee.y}v${SHIN - 8}`} stroke={color} strokeWidth="13" />
          <path d={`M${knee.x - 3} ${knee.y + SHIN}l-1 0h17`} stroke="#fbf8f2" strokeWidth="9" />
        </g>
      </g>
    </g>
  );
}

function Wheel({ x }: { x: number }) {
  return (
    <g className="ride-wheel" style={origin(x, 372)} fill="none">
      <circle cx={x} cy="372" r="38" stroke="#16141b" strokeWidth="6" />
      <path d={`M${x - 36} 372h72M${x} 336v72M${x - 25} 347l50 50M${x + 25} 347l-50 50`} stroke="#d8d2c8" strokeWidth="1.6" />
      <circle cx={x} cy="372" r="5" fill="#16141b" />
    </g>
  );
}

/** Bearded rider in a black shirt on an orange bicycle. */
export default function Cyclist() {
  return (
    <g fill="none" strokeLinejoin="round">
      <style>{LEG_MOTION}</style>
      <ellipse cx="310" cy="412" rx="118" ry="7" fill="#16141b" opacity="0.25" />
      <Leg color="#24466f" far />
      <Wheel x={238} />
      <Wheel x={382} />
      <g stroke="#ff4f2b" strokeWidth="7" strokeLinecap="round">
        <path d="M238 372h64l58-66h-74zM286 306l-48 66M302 372l-19-72M382 372l-26-82" />
      </g>
      <path d="M272 299h24M354 288h16l6 8" stroke="#16141b" strokeWidth="7" strokeLinecap="round" />
      <g className="ride-crank" style={origin(CRANK.x, CRANK.y)} stroke="#16141b" strokeWidth="5" strokeLinecap="round">
        <circle cx={CRANK.x} cy={CRANK.y} r="9" fill="#fbf8f2" />
        <path d={`M${CRANK.x - PEDAL_REACH} ${CRANK.y}h${PEDAL_REACH * 2}`} />
      </g>
      <Leg color="#34639c" />
      <g className="ride-body">
        <path d="M285 288C288 262 300 240 318 226" stroke="#16141b" strokeWidth="31" strokeLinecap="round" />
        <path d="M322 212l7-14" stroke="#d99a6c" strokeWidth="14" strokeLinecap="round" />
        <path d="M334 256l32 27" stroke="#d99a6c" strokeWidth="9" strokeLinecap="round" />
        <path d="M320 228l15 28" stroke="#2c2934" strokeWidth="15" strokeLinecap="round" />
        <circle cx="335" cy="183" r="20" fill="#e3a87c" />
        <path d="M333 181c3 10 9 9 22 6 1 12-6 20-16 20-12 0-20-8-21-20 6-2 10-4 15-6z" fill="#1d1712" />
        <path d="M316 190c-8-20 0-36 18-37 14-3 24 5 23 17-9-4-17-3-25 0 0 8-4 15-9 20z" fill="#1d1712" />
        <path d="M344 192h9" stroke="#f6d9c4" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="347" cy="180" r="2.2" fill="#1d1712" />
      </g>
    </g>
  );
}
