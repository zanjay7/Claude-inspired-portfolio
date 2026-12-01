/** Draws a character grid as crisp pixels. "#" uses currentColor unless a palette is given. */
export default function PixelSprite({ rows, palette }) {
  return (
    <svg viewBox={`0 0 ${rows[0].length} ${rows.length}`} shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) => {
          const fill = palette ? palette[ch] : ch === "#" ? "currentColor" : null;
          return fill ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} /> : null;
        })
      )}
    </svg>
  );
}
