import { useState } from "react";
import { HELP_LINES, NOT_FOUND_LINES, PROFILE } from "./data/profile";
import { searchSections } from "./lib/search";
import useHashRoute from "./hooks/useHashRoute";
import useMood from "./hooks/useMood";
import useTheme from "./hooks/useTheme";
import Answer from "./components/Answer";
import BrandLogo from "./components/BrandLogo";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackWall from "./components/FeedbackWall";
import PromptBar from "./components/PromptBar";
import ThemeIcon from "./components/ThemeIcon";
import Welcome from "./components/Welcome";
import "./index.css";

const SPECIAL_LINES = { help: HELP_LINES, "not-found": NOT_FOUND_LINES };
const HOME_COMMANDS = ["home", "clear", "reset"];
const PAGE_COMMANDS = { feedback: "feedback", wall: "wall", "feedback wall": "wall" };

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [mood, setMood] = useMood();
  const [route, navigate] = useHashRoute();
  const [session, setSession] = useState(null); // { id, prompt } | null

  const open = (id, prompt) => {
    setSession({ id, prompt: prompt || PROFILE.sections[id]?.title || id });
    navigate("home");
  };
  const home = () => {
    setSession(null);
    navigate("home");
  };

  function handleSubmit(raw) {
    const text = raw.trim();
    const q = text.toLowerCase();
    if (!q) return;
    if (HOME_COMMANDS.includes(q)) return home();
    if (PAGE_COMMANDS[q]) return navigate(PAGE_COMMANDS[q]);
    if (q === "help") return open("help", text);
    const [best] = searchSections(q);
    open(best ? best.id : "not-found", text);
  }

  const lines = session ? SPECIAL_LINES[session.id] ?? PROFILE.sections[session.id].lines : [];

  return (
    <>
      <div className="ambient" aria-hidden="true">
        <i className="g1" />
        <i className="g2" />
        <i className="g3" />
      </div>

      <main className="app">
        <header className="topbar">
          <div className="brand">
            <BrandLogo mood={mood} size={28} />
            <span>claude</span>
            <span className="brand-muted">.terminal</span>
          </div>
          <div className="topbar-right">
            <span className="connection"><i /> CONNECTED</span>
            <button type="button" className="theme-toggle" onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
              <span className="theme-icon"><ThemeIcon theme={theme} /></span>
              <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
            </button>
          </div>
        </header>

        <section className="terminal" aria-label="Portfolio terminal">
          <div className="terminal-titlebar">
            <div className="traffic-lights" aria-hidden="true"><i /><i /><i /></div>
            <span>sanjay — claude — 85×25</span>
            <small>v1.1.1</small>
          </div>

          <div className="terminal-content">
            {route === "feedback" && <FeedbackForm onPosted={() => navigate("wall")} onBack={home} />}
            {route === "wall" && <FeedbackWall onWrite={() => navigate("feedback")} onBack={home} />}

            {route === "home" && (
              <>
                {!session && <Welcome onOpen={open} onNavigate={navigate} mood={mood} onMoodChange={setMood} />}
                <div className="conversation" aria-live="polite">
                  {session ? (
                    <Answer key={`${session.id}:${session.prompt}`} id={session.id}
                      prompt={session.prompt} lines={lines} onBack={home} />
                  ) : (
                    <div className="chat-message">
                      <span className="message-dot">●</span>
                      <span>Hi! How can I help you today?</span>
                    </div>
                  )}
                </div>
              </>
            )}

            <PromptBar onSubmit={handleSubmit} onOpen={open} onClear={home} />
          </div>

          <footer className="terminal-status">
            <span><i /> Connected</span>
            <span>PORTFOLIO SESSION</span>
            <span>KERALA, INDIA</span>
          </footer>
        </section>

        <p className="page-footer">Built with curiosity and code.</p>
      </main>
    </>
  );
}