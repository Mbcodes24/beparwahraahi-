const css = `
.travel { width: 100%; max-width: 680px; }
.travel svg { display: block; width: 100%; height: auto; overflow: hidden; }
.travel .bus { animation: travel-bus 7s linear infinite; }
.travel .cloud { animation: travel-cloud 24s linear infinite; }
.travel .wheel { transform-box: fill-box; transform-origin: center; animation: travel-spin .7s linear infinite; }
.travel .bounce { animation: travel-bounce .45s ease-in-out infinite alternate; }
@keyframes travel-bus { from { transform: translateX(700px); } to { transform: translateX(-200px); } }
@keyframes travel-cloud { from { transform: translateX(-100px); } to { transform: translateX(700px); } }
@keyframes travel-spin { to { transform: rotate(360deg); } }
@keyframes travel-bounce { to { transform: translateY(-2px); } }
@media (prefers-reduced-motion: reduce) {
  .travel * { animation: none !important; }
    .travel .bus { transform: translateX(300px); }
}
`;

const RED = "#f20d0d";
const DARK = "#141414";

function Wheel({ x, y, r = 13 }) {
  return (
    <g className="wheel">
      <circle cx={x} cy={y} r={r} fill={DARK} />
      <circle cx={x} cy={y} r={r / 2} fill="#fff" />
      <path d={`M${x - r / 2} ${y}h${r}M${x} ${y - r / 2}v${r}`} stroke={DARK} strokeWidth="2" />
    </g>
  );
}

export default function TravelAnimation() {
  return (
    <div className="travel" aria-hidden="true">
      <style>{css}</style>
      <svg viewBox="0 30 680 225">
        <path className="cloud" d="M20 45a16 16 0 0 1 22-14 22 22 0 0 1 40 4 13 13 0 0 1 2 26H30a10 10 0 0 1-10-16z" fill="#eee" />
        <path d="M0 222L110 140l80 60 110-92 140 114 90-70 150 70z" fill="#f4f4f4" />

        {/* road */}
        <rect y="222" width="680" height="30" fill="#333" />
        <path d="M0 237h680" stroke="#fff" strokeWidth="3" strokeDasharray="24 18" />

        {/* bus, moving left */}
        <g className="bus">
          <g className="bounce">
            <rect y="170" width="170" height="60" rx="14" fill={RED} />
            <rect x="8" y="180" width="26" height="28" rx="5" fill="#fff" />
            {[42, 72, 102, 132].map((x) => (
              <rect key={x} x={x} y="180" width="24" height="22" rx="3" fill="#fff" />
            ))}
            <text x="103" y="219" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" fontFamily="Arial, sans-serif">
              BEPARWAH RAAHI
            </text>
            <circle cx="6" cy="219" r="4" fill="#ffd54a" />
          </g>
          <Wheel x={36} y={230} r={13} />
          <Wheel x={136} y={230} r={13} />
        </g>
      </svg>
    </div>
  );
}