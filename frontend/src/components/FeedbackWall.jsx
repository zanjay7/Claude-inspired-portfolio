import { useCallback, useEffect, useState } from "react";
import { getFeedback } from "../lib/api";
import { timeAgo } from "../lib/time";
import PixelAvatar from "./PixelAvatar";

export default function FeedbackWall({ onWrite, onBack }) {
  const [state, setState] = useState({ status: "loading", items: [], error: "" });

  const load = useCallback((signal) => {
    setState((s) => ({ ...s, status: "loading" }));
    getFeedback(signal)
      .then((items) => setState({ status: "ready", items, error: "" }))
      .catch((err) => {
        if (err.name !== "AbortError") setState({ status: "error", items: [], error: err.message });
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const { status, items, error } = state;

  return (
    <section className="page feedback-wall">
      <h2 className="page-title">
        # FEEDBACK-WALL {status === "ready" && <small>{items.length} messages</small>}
      </h2>

      {status === "loading" && <p className="page-hint">Loading messages…</p>}

      {status === "error" && (
        <p className="form-error" role="alert">
          Couldn't load the wall ({error}). <button className="link-button" onClick={() => load()}>retry</button>
        </p>
      )}

      {status === "ready" && items.length === 0 && (
        <p className="page-hint">Nobody has posted yet. Be the first.</p>
      )}

      <ul className="chat-list">
        {items.map((item) => (
          <li key={item.id} className="chat-row">
            <PixelAvatar id={item.avatar} size={32} />
            <div className="chat-body">
              <div className="chat-meta">
                <strong>{item.name}</strong>
                <time dateTime={item.created_at}>{timeAgo(item.created_at)}</time>
              </div>
              <p>{item.message}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="form-actions">
        <button type="button" className="primary-button" onClick={onWrite}>Write feedback ↵</button>
        <button type="button" className="back-button" onClick={onBack}>← Back</button>
      </div>
    </section>
  );
}