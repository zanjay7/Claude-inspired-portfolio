import Clawd from "./Clawd";
import Spark from "./Spark";

const CLOUD_CLASSES = ["cloud-a", "cloud-b", "cloud-c"];

function Cloud({ className }) {
  return (
    <svg className={`cloud ${className}`} viewBox="0 0 14 6" shapeRendering="crispEdges" aria-hidden="true">
      <g fill="currentColor">
        <rect x="4" y="0" width="5" height="2" />
        <rect x="2" y="2" width="10" height="2" />
        <rect x="0" y="4" width="14" height="2" />
      </g>
    </svg>
  );
}

export default function Mascot({ mood }) {
  return (
    <div className="mascot-scene">
      {CLOUD_CLASSES.map((c) => (
        <Cloud key={c} className={c} />
      ))}
      <Spark size={11} className="twinkle t1" />
      <Spark size={8} className="twinkle t2" />

      <div className="pixel-mascot">
        <Clawd mood={mood} />
        <div className="mascot-shadow" />
      </div>
    </div>
  );
}