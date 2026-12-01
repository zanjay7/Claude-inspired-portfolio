/* Clawd, the pixel mascot. Everything is drawn from tiny character grids,
   so a new mood means a sprite here plus a layer in Clawd.jsx. */
export const COLORS = {
  body: "#D97757",
  eye: "#171311",
  heart: "#FF3D7F",
  cheek: "#FF9DB8",
  sweat: "#8CC6F2",
  smoke: "#9A948C",
};

export const FLAME_COLORS = { r: "#E8431A", o: "#FF8A1F", y: "#FFD23F" };

const BODY_ROW = "...oooooooooooooooo...";
const EYE_ROW = "oooooo" + "dd" + "oooooo" + "dd" + "oooooo";
const LEG_ROW = "....oo..oo..oo..oo....";

/** 22x13 grid: o = body, d = eye. Pass eyes:false when a mood draws its own. */
export function bodyRows({ eyes = true } = {}) {
  const eyeRow = eyes ? EYE_ROW : EYE_ROW.replaceAll("d", "o");
  return [...Array(3).fill(BODY_ROW), ...Array(3).fill(eyeRow), ...Array(3).fill(BODY_ROW), ...Array(4).fill(LEG_ROW)];
}

export const FLAME = ["..r..", ".rr..", ".ror.", "rooor", "rooyr", "royyr", ".ryr."];
export const FLAME_BIG = [
  "...r...", "...rr..", "..rrr..", "..rorr.", ".rroorr", ".roooor",
  "rrooyor", "rooyyor", "rooyyor", ".royyor", "..ryyr.",
];

export const HEART_S = ["#.#", "###", ".#."];
export const HEART_M = [".#.#.", "#####", ".###.", "..#.."];
export const HEART_L = [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."];
export const SPARKLE = [".#.", "###", ".#."];
export const SMILE = ["#..#", ".##."]; // drawn at the mouth position

export const MOOD_LABELS = { fire: "On fire", love: "Love", normal: "Classic" };