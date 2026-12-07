export const legacyPages: Record<string, string> = {
  "prologue.html": "/chapters/prologue",
  "epilogue.html": "/chapters/epilogue",
  "storylines.html": "/storylines",
  "license.html": "/license",
  "ALL_POWER_Interactive.html": "/chapters",
  ...Object.fromEntries(
    Array.from({ length: 7 }, (_, i) => [
      `act-${i + 1}.html`,
      `/chapters/act-${i + 1}`,
    ]),
  ),
  ...Object.fromEntries(
    [
      "revolution",
      "medicine",
      "betrayal",
      "justice",
      "veterans",
      "bellandi",
      "black-winter",
    ].map((slug) => [`storyline-${slug}.html`, `/storylines/${slug}`]),
  ),
  ...Object.fromEntries(
    Array.from({ length: 5 }, (_, i) => [
      `route-r${i + 1}.html`,
      `/routes/r${i + 1}`,
    ]),
  ),
};

export function normalizeLegacyHash(hash: string): string | undefined {
  if (!hash || hash.startsWith("#/")) return;
  const [view, id, anchor] = hash.slice(1).split("/");
  const suffix = anchor ? `#${anchor}` : "";
  if (view === "chapter") {
    const slug =
      id === "P"
        ? "prologue"
        : id === "E"
          ? "epilogue"
          : `act-${["I", "II", "III", "IV", "V", "VI", "VII"].indexOf(id) + 1}`;
    return `/chapters/${slug}${suffix}`;
  }
  if (view === "line") return `/storylines/${id}${suffix}`;
  if (view === "route") return `/routes/${id.toLowerCase()}${suffix}`;
  if (view === "mission" || view === "character")
    return `/${view === "mission" ? "missions" : "characters"}?${view}=${encodeURIComponent(id || "")}`;
  if (view === "story") return `/document${id ? "#doc-" + id : ""}`;
  return `/${view || "chapters"}`;
}
