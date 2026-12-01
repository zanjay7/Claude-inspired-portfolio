import { useState } from "react";
import { AVATAR_IDS } from "../data/avatars";
import { postFeedback } from "../lib/api";
import PixelAvatar from "./PixelAvatar";

const NAME_MAX = 30;
const MESSAGE_MAX = 280;

const FUNNY_STARTERS = [
  "I tried to break your site. The site won. Respect.",
  "10/10 would git push --force again.",
  "Your mascot has more charisma than my last three managers.",
  "It works on my machine and on yours. Suspicious.",
  "I came for the portfolio, stayed for the crab.",
  "Please add more semicolons; my eyes need the exercise.",
];

export default function FeedbackForm({ onPosted, onBack }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [avatar, setAvatar] = useState(AVATAR_IDS[0]);
  const [trap, setTrap] = useState(""); // honeypot: real visitors never fill this
  const [status, setStatus] = useState("idle"); // idle | sending | error
  const [error, setError] = useState("");

  const valid = name.trim() && message.trim();

  function surprise() {
    setMessage(FUNNY_STARTERS[Math.floor(Math.random() * FUNNY_STARTERS.length)]);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!valid || status === "sending") return;
    if (trap) return onPosted(); // bot: pretend it worked

    setStatus("sending");
    setError("");
    try {
      await postFeedback({ name: name.trim(), message: message.trim(), avatar });
      onPosted();
    } catch (err) {
      setError(err.message || "Could not post. Try again.");
      setStatus("error");
    }
  }

  return (
    <form className="page feedback-form" onSubmit={handleSubmit}>
      <h2 className="page-title">LEAVE FEEDBACK</h2>
      <p className="page-hint">Say something nice, honest or ridiculous. It lands on the wall.</p>

      <label className="field">
        <span>name</span>
        <input value={name} maxLength={NAME_MAX} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="nickname" />
      </label>

      <fieldset className="field">
        <legend>pick your pixel avatar</legend>
        <div className="avatar-picker" role="radiogroup" aria-label="Avatar">
          {AVATAR_IDS.map((id) => (
            <button key={id} type="button" role="radio" aria-checked={avatar === id} aria-label={id}
              className={avatar === id ? "avatar-option selected" : "avatar-option"} onClick={() => setAvatar(id)}>
              <PixelAvatar id={id} size={44} />
            </button>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span>message <button type="button" className="link-button" onClick={surprise}>↻ surprise me</button></span>
        <textarea rows={4} value={message} maxLength={MESSAGE_MAX} onChange={(e) => setMessage(e.target.value)} placeholder="Write something funny…" />
        <small className="counter">{message.length}/{MESSAGE_MAX}</small>
      </label>

      <input className="trap" tabIndex={-1} autoComplete="new-password" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} name={`hp_${Date.now()}`} />

      {status === "error" && <p className="form-error" role="alert">{error}</p>}

      <div className="form-actions">
        <button type="submit" className="primary-button" disabled={!valid || status === "sending"}>
          {status === "sending" ? "Posting…" : "Post feedback ↵"}
        </button>
        <button type="button" className="back-button" onClick={onBack}>← Back</button>
      </div>
    </form>
  );
}
