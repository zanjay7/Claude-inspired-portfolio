import { useCallback, useEffect, useState } from "react";

const ROUTES = ["home", "feedback", "wall"];

function read() {
  const route = window.location.hash.replace(/^#\/?/, "");
  return ROUTES.includes(route) ? route : "home";
}

/** Tiny hash router (#/feedback, #/wall) so pages are linkable without a dependency. */
export default function useHashRoute() {
  const [route, setRoute] = useState(read);

  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const navigate = useCallback((next) => {
    window.location.hash = next === "home" ? "" : `/${next}`;
  }, []);

  return [route, navigate];
}
