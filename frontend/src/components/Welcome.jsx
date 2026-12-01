import { PROFILE } from "../data/profile";
import Mascot from "./Mascot";
import MoodSwitch from "./MoodSwitch";
import Spark from "./Spark";

export default function Welcome({ onOpen, onNavigate, mood, onMoodChange }) {
  return (
    <div className="welcome-panel">
      <div className="welcome-title">
        <Spark size={13} /> Claude Code <b>v1.1.1</b>
      </div>

      <div className="welcome-main">
        <h1 className="welcome-message">Welcome to Sanjay's Portfolio!</h1>
        <Mascot mood={mood} />
        <MoodSwitch mood={mood} onChange={onMoodChange} />
        <p className="welcome-role">Full Stack Python Developer</p>
        <p className="welcome-location">Python · Django · React</p>
        <p className="welcome-location">{PROFILE.location}</p>
      </div>

      <nav className="welcome-sidebar" aria-label="Portfolio topics">
        <h3>Tips for getting started</h3>
        <p>Ask anything about my education, projects, skills or experience.</p>
        <div className="sidebar-divider" />
        <h3>Available topics</h3>
        {Object.entries(PROFILE.sections).map(([id, section]) => (
          <button key={id} type="button" onClick={() => onOpen(id)}>
            &gt; {section.title}
          </button>
        ))}
        <div className="sidebar-divider" />
        <button type="button" onClick={() => onNavigate("feedback")}>&gt; Leave feedback</button>
        <button type="button" onClick={() => onNavigate("wall")}>&gt; Feedback wall</button>
      </nav>
    </div>
  );
}