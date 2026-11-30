
import { useEffect, useMemo, useRef, useState } from "react";
import "./index.css";

const PROFILE = {
  name: "Sanjay Krishnan",
  email: "YOUR_EMAIL@example.com",
  location: "Kozhikode, Kerala, India",
  github: "https://github.com/zanjay7",
  linkedin: "https://linkedin.com/in/zanjay",

  sections: {
    about: {
      title: "About Me",
      keywords: ["about", "profile", "who", "sanjay", "introduction", "yourself"],
      lines: [
        "Hey! I'm Sanjay Krishnan.",
        "",
        "Electronics and Communication Engineering graduate",
        "and Full Stack Python Developer.",
        "",
        "I enjoy building web applications, exploring new",
        "technologies and solving real-world problems.",
        "",
        "Currently focused on Python, Django and React.",
        "",
        "Location: Kozhikode, Kerala, India",
      ],
    },

    education: {
      title: "Education",
      keywords: ["education", "degree", "college", "university", "study", "btech", "ktu"],
      lines: [
        "EDUCATION",
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
        "",
        "B.Tech - Electronics & Communication Engineering",
        "University: APJ Abdul Kalam Technological University",
        "Location: Kerala, India",
        "Graduation: 2024",
      ],
    },

    skills: {
      title: "Skills & Technologies",
      keywords: ["skills", "technology", "stack", "python", "django", "react", "database", "html", "css", "javascript", "mysql"],
      lines: [
        "TECHNICAL SKILLS",
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
        "",
        "BACKEND",
        "Python · Django · Django REST Framework",
        "",
        "FRONTEND",
        "HTML · CSS · JavaScript · React · Bootstrap",
        "",
        "DATABASE",
        "MySQL · PostgreSQL · SQLite",
        "",
        "PROGRAMMING",
        "C · Embedded C · Python",
        "",
        "CONCEPTS",
        "OOP · DSA · DBMS · REST API",
        "",
        "TOOLS",
        "GitHub · Cursor AI · Emergent AI",
      ],
    },

    projects: {
      title: "Projects",
      keywords: ["projects", "project", "work", "crimeline", "skill connect", "robot", "pollmaster", "fragranzia"],
      lines: [
        "SELECTED PROJECTS",
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
        "",
        "01. SKILL CONNECT",
        "A freelancing and skill-based learning platform.",
        "Roles: User, Provider, Tutor, Admin and Verifier.",
        "Stack: Django · React · REST API",
        "",
        "02. CRIMELINE",
        "A civic complaint management portal.",
        "Includes complaint categories and admin dashboard.",
        "Stack: Python · Django · MySQL · Chart.js",
        "",
        "03. SEWER PATROL ROBOT",
        "Arduino-based sewer cleaning robot prototype.",
        "Components: Arduino UNO, L293D, HC-SR04.",
        "",
        "04. FRAGRANZIA",
        "Online fragrance shopping application.",
        "",
        "05. POLLMASTER",
        "A Django-based online polling application.",
      ],
    },

    experience: {
      title: "Experience",
      keywords: ["experience", "internship", "training", "softronics", "bsnl", "prominent"],
      lines: [
        "EXPERIENCE & TRAINING",
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
        "",
        "PYTHON FULL STACK DEVELOPER TRAINING",
        "Softronics",
        "October 2024 - Present",
        "Python, Django, REST API, databases and frontend.",
        "",
        "TELECOMMUNICATIONS INTERNSHIP",
        "BSNL",
        "May 2023 - June 2023",
        "Telecommunications and network management.",
        "",
        "TECHNICAL INTERNSHIP",
        "Prominent",
        "July 2023 - August 2023",
        "Electrical component design, testing and QC.",
      ],
    },

    contact: {
      title: "Contact",
      keywords: ["contact", "email", "github", "linkedin", "hire", "connect"],
      lines: [
        "LET'S CONNECT",
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
        "",
        "Email: YOUR_EMAIL@example.com",
        "GitHub: github.com/zanjay7",
        "LinkedIn: linkedin.com/in/zanjay",
        "",
        "I'm open to opportunities and interesting projects.",
      ],
    },

    resume: {
      title: "Resume",
      keywords: ["resume", "cv", "download"],
      lines: [
        "RESUME",
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
        "",
        "Your resume is available here:",
        "/resume.pdf",
      ],
    },
  },
};

const HELP_LINES = [
  "AVAILABLE TOPICS",
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
  "",
  "› about       - Introduction",
  "› education   - Academic background",
  "› skills      - Technical skills",
  "› projects    - Selected projects",
  "› experience  - Training and internships",
  "› contact     - Contact links",
  "› resume      - Open resume",
  "",
  "You can also type a keyword such as Python, Django or GitHub.",
  "Type home to return to the welcome screen.",
];

const NOT_FOUND_LINES = [
  "I couldn't find a matching portfolio section.",
  "",
  "Try asking about:",
  "• About Sanjay",
  "• Education",
  "• Python / Django / React",
  "• Projects",
  "• Experience",
  "• Contact",
  "",
  "Type help to see all available topics.",
];

function searchSections(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const tokens = q.split(/[^a-z0-9+#]+/).filter(Boolean);

  return Object.entries(PROFILE.sections)
    .map(([id, section]) => {
      const terms = [
        id,
        section.title.toLowerCase(),
        ...section.keywords,
      ];

      let score = 0;

      tokens.forEach((token) => {
        terms.forEach((term) => {
          if (term === token) score += 12;
          else if (term.startsWith(token)) score += 7;
          else if (term.includes(token)) score += 4;
        });
      });

      if (/who are you|tell me about yourself|introduce yourself/.test(q)) {
        if (id === "about") score += 20;
      }

      if (/where.*study|graduat|university|college/.test(q)) {
        if (id === "education") score += 20;
      }

      if (/built|developed|created|applications/.test(q)) {
        if (id === "projects") score += 15;
      }

      if (/worked|intern|training/.test(q)) {
        if (id === "experience") score += 15;
      }

      return { id, title: section.title, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

/* Claude-inspired mascot based on your reference image */

function ClaudeMascot() {
  return (
    <div className="mascot-scene">
      {/* Floating pixel clouds */}
      <div className="pixel-cloud cloud-left">
        <span />
      </div>

      <div className="pixel-cloud cloud-right">
        <span />
      </div>

      <div className="pixel-cloud cloud-top">
        <span />
      </div>

      {/* Pixel mascot */}
      <div className="pixel-mascot">
        <div className="mascot-glow" />

        <svg
          viewBox="0 0 120 110"
          className="mascot-art"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Orange pixel mascot"
          role="img"
        >
          {/* Body */}
          <g fill="#D97757">
            <rect x="30" y="12" width="60" height="8" />
            <rect x="20" y="20" width="80" height="8" />
            <rect x="12" y="28" width="96" height="48" />
            <rect x="20" y="76" width="80" height="8" />

            {/* Feet */}
            <rect x="28" y="84" width="16" height="12" />
            <rect x="76" y="84" width="16" height="12" />
          </g>

          {/* Small pixel highlights */}
          <g fill="#E99A79">
            <rect x="28" y="28" width="8" height="8" />
            <rect x="84" y="28" width="8" height="8" />
            <rect x="20" y="44" width="4" height="8" />
          </g>

          {/* Eyes */}
          <g fill="#171311">
            <rect x="35" y="40" width="8" height="12" />
            <rect x="77" y="40" width="8" height="12" />
          </g>

          {/* Tiny mouth */}
          <rect x="55" y="60" width="10" height="3" fill="#171311" />

          {/* Feet details */}
          <g fill="#B65E43">
            <rect x="32" y="96" width="8" height="4" />
            <rect x="80" y="96" width="8" height="4" />
          </g>
        </svg>

        {/* Floating pixels */}
        <span className="pixel pixel-one">✦</span>
        <span className="pixel pixel-two">✧</span>
        <span className="pixel pixel-three">▪</span>
      </div>
    </div>
  );
}


export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "dark"
  );

  const [query, setQuery] = useState("");
  const [activeSection, setActiveSection] = useState(null);
  const [activePrompt, setActivePrompt] = useState("");
  const [visibleLines, setVisibleLines] = useState(0);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(0);
  const [isThinking, setIsThinking] = useState(false);

  const inputRef = useRef(null);

  const suggestions = useMemo(
    () => searchSections(query),
    [query]
  );

  const currentSection = activeSection
    ? PROFILE.sections[activeSection]
    : null;

  const responseLines =
    activeSection === "help"
      ? HELP_LINES
      : activeSection === "not-found"
        ? NOT_FOUND_LINES
        : currentSection?.lines || [];

  /* Theme switching */
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  /* Claude-style line-by-line response animation */
  useEffect(() => {
    if (!activeSection) {
      setVisibleLines(0);
      setIsThinking(false);
      return undefined;
    }

    setVisibleLines(0);
    setIsThinking(true);

    let index = 0;
    let intervalId;

    const thinkingTimer = window.setTimeout(() => {
      setIsThinking(false);

      intervalId = window.setInterval(() => {
        index += 1;
        setVisibleLines(index);

        if (index >= responseLines.length) {
          window.clearInterval(intervalId);
        }
      }, 115);
    }, 420);

    return () => {
      window.clearTimeout(thinkingTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [activeSection, responseLines.length]);

  function openSection(id, prompt = null) {
    setActiveSection(id);
    setActivePrompt(
      prompt || PROFILE.sections[id]?.title || id
    );

    setQuery("");
    setSuggestionsOpen(false);
    setSelectedSuggestion(0);

    inputRef.current?.blur();
  }

  function submitQuery(value = query) {
    const raw = value.trim();
    const q = raw.toLowerCase();

    if (!q) return;

    if (["home", "clear", "reset"].includes(q)) {
      setActiveSection(null);
      setActivePrompt("");
      setQuery("");
      setSuggestionsOpen(false);
      return;
    }

    if (q === "help") {
      openSection("help", raw);
      return;
    }

    const matches = searchSections(q);

    if (matches.length) {
      openSection(matches[0].id, raw);
    } else {
      openSection("not-found", raw);
    }
  }

  const displayedLines = responseLines.slice(0, visibleLines);

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">✳</span>
          <span>claude</span>
          <span className="brand-muted">.terminal</span>
        </div>

        <div className="topbar-right">
          <span className="connection">
            <i /> CONNECTED
          </span>

          
<button
  className="theme-toggle"
  onClick={() =>
    setTheme(theme === "dark" ? "light" : "dark")
  }
  aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
  title="Toggle theme"
>
  <span className="theme-icon">
    {theme === "dark" ? "☀" : "☾"}
  </span>
  <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
</button>

        </div>
      </header>

      <section className="terminal">
        <div className="terminal-titlebar">
          <div className="traffic-lights">
            <i />
            <i />
            <i />
          </div>

          <span>✳ sanjay — claude-inspired portfolio — 85×25</span>
          <small>v1.1.0</small>
        </div>

        <div className="terminal-content">
          <div className="terminal-label">
            <span className="terminal-brand-icon">✳</span>
            SANJAY'S CLAUDE-INSPIRED PORTFOLIO
            <span className="version-tag">v1.0</span>
          </div>

          {!activeSection && (
            <div className="welcome-panel">
              <div className="welcome-main">
                <p className="welcome-message">
                  Welcome to my portfolio!
                </p>

                <ClaudeMascot />

                <h1>{PROFILE.name}</h1>

                <p className="welcome-role">
                  Full Stack Python Developer
                </p>

                <p className="welcome-location">
                  {PROFILE.location}
                </p>
              </div>

              <div className="welcome-sidebar">
                <h3>Tips for getting started</h3>

                <p>
                  Ask anything about my education,
                  projects, skills or experience.
                </p>

                <div className="sidebar-divider" />

                <h3>Available topics</h3>

                {Object.entries(PROFILE.sections).map(
                  ([id, section]) => (
                    <button
                      key={id}
                      onClick={() => openSection(id)}
                    >
                      &gt; {section.title}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          <div className="conversation" aria-live="polite">
            {!activeSection ? (
              <div className="chat-message">
                <span className="message-dot">●</span>
                <span>Hi! How can I help you today?</span>
              </div>
            ) : (
              <div className="answer-area" key={activeSection}>
                <div className="user-message">
                  <span className="user-prompt">&gt;</span>
                  <span>{activePrompt}</span>
                </div>

                <div className="assistant-message">
                  <div className="assistant-heading">
                    <span className="assistant-icon">✳</span>
                    <span>claude</span>

                    {isThinking && (
                      <span className="thinking">
                        Thinking...
                      </span>
                    )}
                  </div>

                  <div className="streamed-content">
                    {displayedLines.map((line, index) => (
                      <div
                        className="stream-line"
                        key={`${activeSection}-${index}`}
                      >
                        {line || "\u00A0"}
                      </div>
                    ))}

                    {visibleLines < responseLines.length && (
                      <span className="typing-cursor">▋</span>
                    )}
                  </div>

                  {activeSection === "contact" &&
                    visibleLines >= responseLines.length && (
                      <div className="contact-links">
                        <a href={`mailto:${PROFILE.email}`}>
                          Email ↗
                        </a>

                        <a
                          href={PROFILE.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          GitHub ↗
                        </a>

                        <a
                          href={PROFILE.linkedin}
                          target="_blank"
                          rel="noreferrer"
                        >
                          LinkedIn ↗
                        </a>
                      </div>
                    )}

                  {activeSection === "resume" &&
                    visibleLines >= responseLines.length && (
                      <a
                        className="resume-button"
                        href="/resume.pdf"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open resume ↗
                      </a>
                    )}
                </div>

                <button
                  className="back-button"
                  onClick={() => {
                    setActiveSection(null);
                    setActivePrompt("");
                  }}
                >
                  ← Back to welcome
                </button>
              </div>
            )}
          </div>

          <div className="prompt-area">
            {suggestionsOpen && query.trim() && (
              <div className="suggestion-menu">
                <div className="suggestion-heading">
                  SUGGESTED TOPICS
                </div>

                {suggestions.length ? (
                  suggestions.map((item, index) => (
                    <button
                      key={item.id}
                      className={
                        index === selectedSuggestion
                          ? "suggestion active"
                          : "suggestion"
                      }
                      onMouseDown={(event) =>
                        event.preventDefault()
                      }
                      onClick={() =>
                        openSection(item.id, item.title)
                      }
                    >
                      <span>
                        {index === selectedSuggestion ? "↳" : "·"}
                      </span>

                      {item.title}

                      <small>Open section</small>
                      <kbd>↵</kbd>
                    </button>
                  ))
                ) : (
                  <p className="no-results">
                    No matching topic. Press Enter to search.
                  </p>
                )}
              </div>
            )}

            <div className="prompt-line">
              <span className="prompt-symbol">&gt;</span>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  submitQuery();
                }}
              >
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setSelectedSuggestion(0);
                    setSuggestionsOpen(true);
                  }}
                  onFocus={() => setSuggestionsOpen(true)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setSuggestionsOpen(false);
                    }

                    if (
                      event.key === "ArrowDown" &&
                      suggestions.length
                    ) {
                      event.preventDefault();

                      setSelectedSuggestion(
                        (value) =>
                          (value + 1) % suggestions.length
                      );
                    }

                    if (
                      event.key === "ArrowUp" &&
                      suggestions.length
                    ) {
                      event.preventDefault();

                      setSelectedSuggestion(
                        (value) =>
                          (value - 1 + suggestions.length) %
                          suggestions.length
                      );
                    }

                    if (
                      event.key === "Enter" &&
                      suggestionsOpen &&
                      suggestions.length
                    ) {
                      event.preventDefault();
                      submitQuery();
                    }
                  }}
                  placeholder="Ask anything about Sanjay..."
                  autoComplete="off"
                  spellCheck="false"
                />

                <button type="submit" aria-label="Submit prompt">
                  ↵
                </button>
              </form>
            </div>

            <div className="prompt-footer">
              <span>↵ Enter to submit</span>
              <span>↑↓ Navigate suggestions</span>

              <button
                onClick={() => {
                  setQuery("");
                  setActiveSection(null);
                  setActivePrompt("");
                  setSuggestionsOpen(false);
                  inputRef.current?.focus();
                }}
              >
                Clear session
              </button>
            </div>
          </div>
        </div>

        <footer className="terminal-status">
          <span><i /> Connected</span>
          <span>PORTFOLIO SESSION</span>
          <span>KERALA, INDIA</span>
        </footer>
      </section>

      <p className="page-footer">
        Built with curiosity and code.
      </p>
    </main>
  );
}
