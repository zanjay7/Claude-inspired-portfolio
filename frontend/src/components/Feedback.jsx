import { useEffect, useState } from "react";
import { getFeedback, postFeedback } from "../api";

const empty = { name: "", relation: "friend", role_or_company: "",
                message: "", rating: 5, website: "" };

export default function Feedback() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("");

  useEffect(() => { getFeedback().then(setItems).catch(() => {}); }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    try {
      const res = await postFeedback({ ...form, rating: Number(form.rating) });
      setStatus(res.detail);
      setForm(empty);
    } catch {
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="feedback">
      <h2>Feedback</h2>

      <div className="cards">
        {items.map((f) => (
          <div key={f.id} className="card">
            <p>"{f.message}"</p>
            <strong>{f.name}</strong>
            <span> {f.relation}{f.role_or_company && `, ${f.role_or_company}`}</span>
            <div>{"★".repeat(f.rating)}</div>
          </div>
        ))}
      </div>

      <div className="form">
        <input name="name" placeholder="Your name" value={form.name} onChange={change} />
        <select name="relation" value={form.relation} onChange={change}>
          <option value="friend">Friend</option>
          <option value="colleague">Colleague</option>
          <option value="mentor">Mentor</option>
          <option value="other">Other</option>
        </select>
        <input name="role_or_company" placeholder="Role / Company (optional)"
               value={form.role_or_company} onChange={change} />
        <textarea name="message" maxLength={600} placeholder="Your feedback"
                  value={form.message} onChange={change} />
        <select name="rating" value={form.rating} onChange={change}>
          {[5,4,3,2,1].map((n) => <option key={n} value={n}>{n} stars</option>)}
        </select>
        {/* honeypot: hidden from humans */}
        <input name="website" value={form.website} onChange={change}
               style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
        <button onClick={submit}>Send feedback</button>
        {status && <p>{status}</p>}
      </div>
    </section>
  );
}