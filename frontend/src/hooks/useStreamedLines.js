import { useEffect, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Shows a "thinking" phase, then reveals `lines` one at a time. */
export default function useStreamedLines(lines, { delay = 600, speed = 115 } = {}) {
  const [state, setState] = useState({ thinking: true, count: 0 });

  useEffect(() => {
    if (prefersReducedMotion()) {
      setState({ thinking: false, count: lines.length });
      return undefined;
    }

    setState({ thinking: true, count: 0 });
    let intervalId;
    const timeoutId = setTimeout(() => {
      let count = 0;
      setState({ thinking: false, count });
      intervalId = setInterval(() => {
        count += 1;
        setState({ thinking: false, count });
        if (count >= lines.length) clearInterval(intervalId);
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [lines, delay, speed]);

  return { ...state, done: !state.thinking && state.count >= lines.length };
}
