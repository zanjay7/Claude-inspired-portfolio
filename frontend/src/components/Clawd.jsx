import { COLORS, FLAME, FLAME_BIG, FLAME_COLORS, HEART_L, HEART_M, HEART_S, MOOD_LABELS, SMILE, SPARKLE, bodyRows } from "../data/clawd";

const W = 34;
const H = 28;
const OX = 6; // body offset on the scene grid (body is 22x13)
const OY = 8;

function toCells(rows, colorOf) {
  return rows.flatMap((row, y) =>
    [...row].flatMap((ch, x) => {
      const fill = colorOf(ch);
      return fill ? [{ x, y, fill }] : [];
    })
  );
}

const bodyCells = (eyes) =>
  toCells(bodyRows({ eyes }), (ch) => (ch === "o" ? COLORS.body : ch === "d" ? COLORS.eye : null));
const solid = (rows, color) => toCells(rows, (ch) => (ch === "#" ? color : null));

const BODY_WITH_EYES = bodyCells(true);
const BODY_NO_EYES = bodyCells(false);
const FLAME_CELLS = toCells(FLAME, (ch) => FLAME_COLORS[ch]);
const FLAME_BIG_CELLS = toCells(FLAME_BIG, (ch) => FLAME_COLORS[ch]);
const HEART_EYE = solid(HEART_S, COLORS.heart);
const SMILE_CELLS = solid(SMILE, COLORS.eye);
const SPARKLE_CELLS = solid(SPARKLE, "#FFE9F1");

/* ---- fire ---- */
const BACK_FLAMES = [
  { big: true, x: 0, y: 9, d: 0, t: 0.55 }, { big: true, x: 27, y: 9, d: 0.2, t: 0.6 },
  { big: true, x: 3, y: 17, d: 0.1, t: 0.5 }, { big: true, x: 9, y: 17, d: 0.35, t: 0.65 },
  { big: true, x: 15, y: 17, d: 0.05, t: 0.55 }, { big: true, x: 21, y: 17, d: 0.3, t: 0.6 },
  { big: true, x: 27, y: 17, d: 0.15, t: 0.5 },
  { x: 10, y: 2, d: 0.2, t: 0.45 }, { x: 15, y: 0, d: 0, t: 0.5 }, { x: 20, y: 2, d: 0.3, t: 0.42 },
];
const FRONT_FLAMES = [
  { x: 3, y: 20, d: 0.1, t: 0.4 }, { x: 10, y: 21, d: 0.3, t: 0.45 },
  { x: 17, y: 20, d: 0, t: 0.4 }, { x: 24, y: 21, d: 0.2, t: 0.45 },
];
const EMBERS = [
  { x: 9, y: 14, d: 0, dx: -2, s: 1 }, { x: 13, y: 12, d: 0.4, dx: 2, s: 1 }, { x: 17, y: 13, d: 0.8, dx: -1, s: 2 },
  { x: 21, y: 12, d: 1.2, dx: 3, s: 1 }, { x: 25, y: 14, d: 1.6, dx: -3, s: 1 }, { x: 11, y: 10, d: 0.2, dx: 1, s: 1 },
  { x: 19, y: 9, d: 1, dx: -2, s: 2 }, { x: 15, y: 11, d: 1.4, dx: 2, s: 1 }, { x: 7, y: 12, d: 0.6, dx: -3, s: 1 },
  { x: 27, y: 11, d: 0.9, dx: 2, s: 1 },
];
const SMOKE = [{ x: 11, y: 3, d: 0 }, { x: 17, y: 1, d: 0.9 }, { x: 22, y: 3, d: 1.7 }];
const SWEAT = [{ x: 7, d: 0 }, { x: 26, d: 0.5 }];

/* ---- love ---- */
const FLOATERS = [
  { rows: HEART_L, x: 0, y: 10, d: 0, sway: 2, color: "#FF3D7F" },
  { rows: HEART_M, x: 29, y: 9, d: 0.8, sway: -2, color: "#FF7AA8" },
  { rows: HEART_S, x: 4, y: 4, d: 1.5, sway: 1.5, color: "#FFB3CB" },
  { rows: HEART_M, x: 13, y: 3, d: 0.4, sway: -2, color: "#FF3D7F" },
  { rows: HEART_L, x: 22, y: 1, d: 1.2, sway: 2, color: "#FF5C8A" },
  { rows: HEART_S, x: 30, y: 4, d: 2, sway: -1.5, color: "#FF7AA8" },
  { rows: HEART_S, x: 9, y: 6, d: 2.4, sway: 1, color: "#FFB3CB" },
].map((f) => ({ ...f, cells: solid(f.rows, f.color) }));
const SPARKLES = [{ x: 2, y: 2, d: 0 }, { x: 30, y: 2, d: 0.7 }, { x: 31, y: 17, d: 1.3 }, { x: 1, y: 18, d: 0.4 }];

const Cells = ({ cells }) => cells.map((c) => <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="1" height="1" fill={c.fill} />);
const At = ({ x, y, children }) => <g transform={`translate(${x} ${y})`}>{children}</g>;

function Flame({ f }) {
  return (
    <At x={f.x} y={f.y}>
      <g className="flame" style={{ "--d": `${f.d}s`, "--t": `${f.t}s` }}>
        <Cells cells={f.big ? FLAME_BIG_CELLS : FLAME_CELLS} />
      </g>
    </At>
  );
}

export default function Clawd({ mood = "normal" }) {
  const fire = mood === "fire";
  const love = mood === "love";

  return (
    <svg className={`clawd mood-${mood}`} viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges" role="img" aria-label={`Clawd mascot, ${MOOD_LABELS[mood]} mode`}>
      {fire && BACK_FLAMES.map((f) => <Flame key={`b${f.x}-${f.y}`} f={f} />)}

      {love &&
        [0, 0.55].map((d) => (
          <ellipse key={d} className="pulse-ring" cx={OX + 11} cy={OY + 6.5} rx="11" ry="8" fill="none" stroke="#FF5C8A" strokeWidth=".6" shapeRendering="geometricPrecision" style={{ "--d": `${d}s` }} />
        ))}

      <g className="clawd-body">
        <At x={OX} y={OY}>
          <Cells cells={love ? BODY_NO_EYES : BODY_WITH_EYES} />
          {love && (
            <>
              {[5, 13].map((x) => (
                <At key={x} x={x} y={3}>
                  <g className="heart-eye"><Cells cells={HEART_EYE} /><rect width="1" height="1" fill="#FFD0E0" /></g>
                </At>
              ))}
              {[4, 16].map((x) => <rect key={x} x={x} y="6" width="2" height="2" fill={COLORS.cheek} />)}
              <At x={9} y={7}><Cells cells={SMILE_CELLS} /></At>
            </>
          )}
        </At>
      </g>

      {fire && FRONT_FLAMES.map((f) => <Flame key={`f${f.x}-${f.y}`} f={f} />)}

      {fire && (
        <>
          {EMBERS.map((e, i) => (
            <rect key={i} className="ember" x={e.x} y={e.y} width={e.s} height={e.s} fill={i % 2 ? "#FF8A1F" : "#FFD23F"} style={{ "--d": `${e.d}s`, "--dx": `${e.dx}px` }} />
          ))}
          {SMOKE.map((s) => (
            <rect key={s.x} className="smoke" x={s.x} y={s.y} width="3" height="2" fill={COLORS.smoke} style={{ "--d": `${s.d}s` }} />
          ))}
          {SWEAT.map((s) => (
            <rect key={s.x} className="sweat" x={s.x} y="9" width="1" height="2" fill={COLORS.sweat} style={{ "--d": `${s.d}s` }} />
          ))}
        </>
      )}

      {love && (
        <>
          {FLOATERS.map((h) => (
            <At key={`${h.x}-${h.y}`} x={h.x} y={h.y}>
              <g className="love-heart" style={{ "--d": `${h.d}s`, "--sway": `${h.sway}px` }}><Cells cells={h.cells} /></g>
            </At>
          ))}
          {SPARKLES.map((s) => (
            <At key={`${s.x}-${s.y}`} x={s.x} y={s.y}>
              <g className="sparkle" style={{ "--d": `${s.d}s` }}><Cells cells={SPARKLE_CELLS} /></g>
            </At>
          ))}
        </>
      )}
    </svg>
  );
}