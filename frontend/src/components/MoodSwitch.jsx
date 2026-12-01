import Spark from "./Spark";

const svgProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

const MODES = [
  {
    id: "fire",
    label: "On fire",
    icon: (
      <svg {...svgProps}>
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
      </svg>
    ),
  },
  {
    id: "love",
    label: "Love",
    icon: (
      <svg {...svgProps}>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
  { id: "normal", label: "Classic", icon: <Spark size={15} /> },
];

export default function MoodSwitch({ mood, onChange }) {
  return (
    <div className="mood-switch" role="radiogroup" aria-label="Logo mood">
      {MODES.map(({ id, label, icon }) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={mood === id}
          aria-label={label}
          title={label}
          className={mood === id ? `mood-option selected ${id}` : `mood-option ${id}`}
          onClick={() => onChange(id)}
        >
          {icon}
        </button>
      ))}
    </div>
  );
}
