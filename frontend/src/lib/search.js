import { PROFILE } from "../data/profile";

/** Scores every section against the query and returns the top matches. */
export function searchSections(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const tokens = q.split(/[^a-z0-9+#]+/).filter(Boolean);

  return Object.entries(PROFILE.sections)
    .map(([id, section]) => {
      const terms = [id, section.title.toLowerCase(), ...section.keywords];
      let score = 0;
      tokens.forEach((token) =>
        terms.forEach((term) => {
          if (term === token) score += 12;
          else if (term.startsWith(token)) score += 7;
          else if (term.includes(token)) score += 4;
        })
      );
      if (/who are you|tell me about yourself|introduce yourself/.test(q) && id === "about") score += 20;
      if (/where.*study|graduat|university|college/.test(q) && id === "education") score += 20;
      if (/built|developed|created|applications/.test(q) && id === "projects") score += 15;
      if (/worked|intern|training/.test(q) && id === "experience") score += 15;
      return { id, title: section.title, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}
