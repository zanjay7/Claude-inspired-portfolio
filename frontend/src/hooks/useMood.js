import { useEffect, useState } from "react";

const KEY = "portfolio-mood";
export const MOODS = ["fire", "love", "normal"];

function read() {
  try {
    const stored = localStorage.getItem(KEY);
    return MOODS.includes(stored) ? stored : "normal";
  } catch {
    return "normal";
  }
}

/** Logo mood: "fire" | "love" | "normal". Also exposed as html[data-mood] for CSS tinting. */
export default function useMood() {
  const [mood, setMood] = useState(read);

  useEffect(() => {
    document.documentElement.dataset.mood = mood;
    try {
      localStorage.setItem(KEY, mood);
    } catch {
      /* storage unavailable; mood still applies for this visit */
    }
  }, [mood]);

  return [mood, setMood];
}
