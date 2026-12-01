/* Claude burst, traced from the official mark: twelve flat-tipped rays that widen
   toward the centre, at uneven angles. [angle°, length, tip half-width].
   Colour comes from `currentColor`, so it follows the theme. */
/* Lower = thinner rays. 1 is the original thickness. */
const THICKNESS = 0.4;

const RAYS = [
  [335, 11.8, 1.9], [8, 10.8, 1.3], [40, 10.3, 1.8], [80, 10.9, 1.2],
  [101, 10.9, 1.2], [130, 10.6, 1.4], [149, 10.4, 1.3], [183, 10.5, 1.3],
  [212, 10.6, 1.4], [237, 10.1, 1.2], [268, 10.9, 1.2], [304, 11, 1.5],
];

export default function Spark({ size = 16, className = "" }) {
  return (
    <svg className={`spark ${className}`} width={size} height={size} viewBox="-13 -13 26 26" aria-hidden="true">
      <g fill="currentColor" stroke="currentColor" strokeWidth="0.5" strokeLinejoin="round">
        {RAYS.map(([angle, len, tip]) => (
          <path
            key={angle}
            d={`M${-3 * THICKNESS} 0 L${-tip * THICKNESS} ${-len} L${tip * THICKNESS} ${-len} L${3 * THICKNESS} 0 Z`}
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="3" />
      </g>
    </svg>
  );
}