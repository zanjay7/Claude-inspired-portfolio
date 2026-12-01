import { FLAME, FLAME_COLORS, HEART_L } from "../data/clawd";
import PixelSprite from "./PixelSprite";
import Spark from "./Spark";

const FLAMES = [{ x: -12, d: 0, t: 0.5 }, { x: 0, d: 0.15, t: 0.42 }, { x: 12, d: 0.3, t: 0.55 }];
const EMBERS = [{ x: -8, d: 0 }, { x: -2, d: 0.3 }, { x: 6, d: 0.6 }, { x: 12, d: 0.9 }, { x: 2, d: 1.1 }, { x: -12, d: 1.3 }];
const HEARTS = [
  { x: -10, d: 0, c: "#FF3D7F" }, { x: 0, d: 0.5, c: "#FF7AA8" }, { x: 10, d: 1, c: "#FF3D7F" },
  { x: -4, d: 1.5, c: "#FFB3CB" }, { x: 7, d: 1.9, c: "#FF5C8A" },
];

/** The Claude logo; follows the mascot's mood (fire / love / normal). */
export default function BrandLogo({ mood = "normal", size = 28 }) {
  return (
    <span className={`brand-logo mood-${mood}`} style={{ width: size, height: size }}>
      {mood === "fire" && (
        <>
          {FLAMES.map((f) => (
            <span key={f.x} className="logo-flame" style={{ "--x": `${f.x}px`, "--d": `${f.d}s`, "--t": `${f.t}s` }}>
              <PixelSprite rows={FLAME} palette={FLAME_COLORS} />
            </span>
          ))}
          {EMBERS.map((e) => (
            <span key={e.x} className="logo-ember" style={{ "--x": `${e.x}px`, "--d": `${e.d}s` }} />
          ))}
        </>
      )}

      {mood === "love" && (
        <>
          {[0, 0.55].map((d) => <span key={d} className="logo-ring" style={{ "--d": `${d}s` }} />)}
          {HEARTS.map((h) => (
            <span key={h.x} className="logo-heart" style={{ "--x": `${h.x}px`, "--d": `${h.d}s`, color: h.c }}>
              <PixelSprite rows={HEART_L} />
            </span>
          ))}
        </>
      )}

      <Spark size={size} />
    </span>
  );
}