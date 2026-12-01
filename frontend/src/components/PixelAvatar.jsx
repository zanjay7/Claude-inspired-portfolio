import { AVATARS, PALETTE } from "../data/avatars";

export default function PixelAvatar({ id, size = 40, className = "" }) {
  const rows = AVATARS[id] ?? AVATARS.crab;
  return (
    <span className={`avatar-tile ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 8 8" width="100%" height="100%" shapeRendering="crispEdges" role="img" aria-label={`${id} avatar`}>
        {rows.flatMap((row, y) =>
          [...row].map((ch, x) =>
            ch === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={PALETTE[ch]} />
          )
        )}
      </svg>
    </span>
  );
}
