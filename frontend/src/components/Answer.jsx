import { PROFILE } from "../data/profile";
import useStreamedLines from "../hooks/useStreamedLines";
import Spark from "./Spark";

export default function Answer({ id, prompt, lines, onBack }) {
  const { thinking, count, done } = useStreamedLines(lines);

  return (
    <div className="answer-area">
      <div className="user-message">
        <span className="user-prompt">&gt;</span>
        <span>{prompt}</span>
      </div>

      {thinking ? (
        <div className="thinking">
          <Spark size={14} className="spin" /> Thinking… <small>(esc to interrupt)</small>
        </div>
      ) : (
        <div className="streamed-content">
          <span className="message-dot answer-dot" aria-hidden="true">●</span>
          <div className="lines">
            {lines.slice(0, count).map((line, i) => (
              <div className="stream-line" key={i}>
                {line || "\u00A0"}
              </div>
            ))}
            {!done && <span className="typing-cursor" aria-hidden="true">▋</span>}
          </div>
        </div>
      )}

      {done && id === "contact" && (
        <div className="contact-links">
          <a href={`mailto:${PROFILE.email}`}>Email ↗</a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      )}

      {done && id === "resume" && (
        <a className="resume-button" href="/resume.pdf" target="_blank" rel="noreferrer">
          Open resume ↗
        </a>
      )}

      <button type="button" className="back-button" onClick={onBack}>
        ← Back to welcome
      </button>
    </div>
  );
}
