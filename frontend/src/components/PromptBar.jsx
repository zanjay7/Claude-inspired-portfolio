import { useId, useMemo, useState } from "react";
import { searchSections } from "../lib/search";

export default function PromptBar({ onSubmit, onOpen, onClear }) {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const listId = useId();

  const suggestions = useMemo(() => searchSections(query), [query]);
  const showMenu = menuOpen && query.trim().length > 0;

  const reset = () => {
    setQuery("");
    setMenuOpen(false);
    setSelected(0);
  };

  const choose = (item) => {
    onOpen(item.id, item.title);
    reset();
  };

  function handleKeyDown(event) {
    const n = suggestions.length;
    if (event.key === "Escape") setMenuOpen(false);
    if (!n) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelected((v) => (v + 1) % n);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((v) => (v - 1 + n) % n);
    } else if (event.key === "Enter" && menuOpen) {
      event.preventDefault();
      onOpen(suggestions[selected].id, query.trim());
      reset();
    }
  }

  return (
    <div className="prompt-area">
      <div className="prompt-box">
        <span className="prompt-symbol" aria-hidden="true">&gt;</span>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(query);
            reset();
          }}
        >
          <input
            role="combobox"
            aria-label="Ask anything about Sanjay"
            aria-expanded={showMenu}
            aria-controls={listId}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
              setMenuOpen(true);
            }}
            onFocus={() => setMenuOpen(true)}
            onBlur={() => setMenuOpen(false)}
            onKeyDown={handleKeyDown}
            placeholder='Try "projects" or "python"'
            autoComplete="off"
            spellCheck="false"
          />
          <button type="submit" aria-label="Submit prompt">↵</button>
        </form>
      </div>

      <div id={listId} role="listbox" className="suggestion-menu" hidden={!showMenu}>
        {suggestions.length ? (
          suggestions.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={i === selected}
              className={i === selected ? "suggestion active" : "suggestion"}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(item)}
            >
              <span>/{item.id}</span>
              <small>{item.title}</small>
            </button>
          ))
        ) : (
          <p className="no-results">No matching topic. Press Enter to search.</p>
        )}
      </div>

      <div className="prompt-footer">
        <span>? type help for topics</span>
        <span>↑↓ navigate · ↵ select</span>
        <button type="button" onClick={onClear}>Clear session</button>
      </div>
    </div>
  );
}
