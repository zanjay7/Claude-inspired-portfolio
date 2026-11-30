// Reserved for your Django REST Framework integration.
// The portfolio currently uses local profile data in App.jsx.
// Add your Django API endpoint here when you enable the feedback form.

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

export async function submitFeedback(payload) {
  const response = await fetch(`${API_BASE_URL}/feedback/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Could not submit feedback.");
  }

  return response.json();
}
